"""HTTP contracts without requiring a render; actual meshes have separate tests."""
import http.client
import json
import threading
import tempfile
from pathlib import Path
import unittest
from http.server import ThreadingHTTPServer
from unittest.mock import patch
import serve

class QuietHandler(serve.Handler):
    def log_message(self, *args): pass

class WebTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server=ThreadingHTTPServer(('127.0.0.1',0),QuietHandler)
        cls.thread=threading.Thread(target=cls.server.serve_forever,daemon=True);cls.thread.start()
    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown();cls.server.server_close();cls.thread.join()
    def request(self,method,path,body=None,headers=None):
        conn=http.client.HTTPConnection('127.0.0.1',self.server.server_port,timeout=10)
        conn.request(method,path,body=body,headers=headers or {});response=conn.getresponse()
        result=response.status,response.getheader('Content-Type'),response.read();conn.close();return result
    def test_pages_and_missing_routes(self):
        for path in ['/','/export.html','/receive.html','/favicon.svg']:
            self.assertEqual(self.request('GET',path)[0],200,path)
        for path in ['/not-a-page','/node_modules/three/package.json','/vendor/','/.private']:
            code,kind,body=self.request('GET',path);self.assertEqual(code,404);self.assertIn(b'Back to your bouquet',body)
    def test_json_errors_and_malformed_body(self):
        for path in ['/api/missing','/api/missing?x=1']:
            code,kind,body=self.request('GET',path);self.assertEqual(code,404);self.assertIn('error',json.loads(body))
        code,kind,body=self.request('POST','/api/build','{}',{'Content-Length':'bad'})
        self.assertEqual(code,400);self.assertIn('error',json.loads(body))
        with patch.object(serve,'capabilities',return_value={'print_available':True}):
            for payload in ['{oops','[]','{"rows":[]}']:
                code,kind,body=self.request('POST','/api/measure',payload)
                self.assertEqual(code,422);self.assertIn('error',json.loads(body))
        code,kind,body=self.request('POST','/api/build','{}',{'Origin':'https://other.example'})
        self.assertEqual(code,403)
    def test_checked_preview_and_calibration_route(self):
        with tempfile.TemporaryDirectory() as directory, patch.object(serve, 'CACHE', Path(directory)):
            Path(directory, '1234abcd.stl').write_bytes(b'checked STL')
            code,kind,body=self.request('GET','/api/mesh/1234abcd.stl')
            self.assertEqual((code,kind,body),(200,'model/stl',b'checked STL'))
            for path in ['/api/mesh/../profile.json','/api/mesh/1234abcd.part.stl','/api/mesh/99999999.stl']:
                self.assertEqual(self.request('GET',path)[0],404)
        with patch.object(serve,'capabilities',return_value={'print_available':True}), patch.object(serve,'build_zip',return_value=b'ZIP') as build:
            body=json.dumps({'rows':[{'geometry':{'piece':'stem'}}]})
            code,kind,data=self.request('POST','/api/calibration',body)
            self.assertEqual((code,kind,data),(200,'application/zip',b'ZIP'))
            self.assertTrue(build.call_args.args[0]['calibration_only'])
        self.assertEqual(self.request('POST','/api/calibration','{}',{'Origin':'https://other.example'})[0],403)

    def test_missing_renderer_is_actionable(self):
        with patch.object(serve.b,'openscad_exe',side_effect=serve.b.BuildError('missing')):
            status=json.loads(self.request('GET','/api/status')[2]);self.assertFalse(status['print_available'])
            code,kind,body=self.request('POST','/api/measure','{}');self.assertEqual(code,503);self.assertIn('OpenSCAD',json.loads(body)['error'])
    def test_fractional_or_invalid_quantities_rejected(self):
        for qty in [0,-1,1.5,True,1001,'3']:
            with self.assertRaises(serve.Rejected):serve.whole({'qty':qty},'qty',1,1000)
        self.assertEqual(serve.whole({'qty':3},'qty',1,1000),3)

if __name__=='__main__':unittest.main()
