"""Lightweight API regressions; mesh rendering is covered separately by test_bouquet.py."""
import io
import json
import unittest
import zipfile
from unittest.mock import patch
import serve

class ExportTests(unittest.TestCase):
    def setUp(self):
        self.order = {'mode': 'loose', 'rows': [{'name': 'Rose head', 'color': 'pink', 'detail': 'open', 'qty': 3, 'geometry': {'piece': 'head'}}]}
        self.mesh = patch.object(serve, 'build_piece', return_value=(b'STL', {'min': [-10, -10, 0], 'max': [10, 10, 30], 'overhang_mm2': 0}, []))
        self.mesh.start(); self.addCleanup(self.mesh.stop)

    def test_measured_plan_matches_zip(self):
        measured = serve.measure_order(self.order)['rows']
        self.assertEqual([r['qty'] for r in measured], [1, 1, 3])
        self.assertEqual([r['fit_test'] for r in measured], [True, True, False])
        self.assertEqual(measured[-1]['size_mm'], [20, 20, 30])
        guide = {'estimated': True, 'printer': {'width': 256}, 'plates': []}
        with zipfile.ZipFile(io.BytesIO(serve.build_zip({**self.order, 'print_plan': guide}))) as archive:
            manifest = json.loads(archive.read('manifest.json'))
            self.assertEqual([r['file'] for r in measured], [r['file'] for r in manifest['rows']])
            self.assertEqual(json.loads(archive.read('print-plan.json')), guide)
            self.assertIn('parts-list.md', archive.namelist())
            notes=archive.read('parts-list.md').decode()
            self.assertIn('Arrange the assembled flowers by hand.',notes)
            self.assertNotIn('wrapping paper',notes)
            self.assertNotIn('Add dry ballast',notes)

    def test_old_export_still_works(self):
        with zipfile.ZipFile(io.BytesIO(serve.build_zip(self.order))) as archive:
            self.assertNotIn('print-plan.json', archive.namelist())
            self.assertEqual(len(json.loads(archive.read('manifest.json'))['rows']), 3)

    def test_joint_setting_and_neck_test(self):
        order = {**self.order, 'calibration': {'rib': 0.3}}
        self.assertTrue(all(r['geometry']['jointRib'] == 0.3 for r in serve.kit_rows(order)))
        for bad in [0.2, 0.35, 0.6, True, '3']:
            with self.assertRaises(serve.Rejected): serve.kit_rows({**order, 'calibration': {'rib': bad}})
        vase = {'piece': 'vase', 'profile': [[45,0],[49,8],[49,25],[18,92],[18,105]], 'wall': .8, 'floor': 4, 'flutes': 16, 'fluteDepth': .025}
        with zipfile.ZipFile(io.BytesIO(serve.build_zip({**order, 'rows': self.order['rows'] + [{'name':'Vase','color':'slate','qty':1,'geometry':vase}]}))) as archive:
            self.assertIn('Add dry ballast',archive.read('parts-list.md').decode())
        cal = serve.calibration_order({**order, 'rows': self.order['rows'] + [{'name':'Vase','color':'slate','qty':1,'geometry':vase}]})
        neck = cal['rows'][-1]['geometry']
        self.assertEqual(neck, {**vase, 'piece':'vase_neck'})
        self.assertEqual(serve.defines(neck)['part'], 'vase_neck')
        with zipfile.ZipFile(io.BytesIO(serve.build_zip(cal))) as archive:
            self.assertIn('calibration.md', archive.namelist())
            self.assertEqual(json.loads(archive.read('manifest.json'))['calibration']['rib'], 0.3)

    def test_bad_inputs_rejected(self):
        for rows in [[], None, [{}] * 101]:
            with self.assertRaises(serve.Rejected): serve.measure_order({'rows': rows})
        with self.assertRaises(serve.Rejected): serve.build_zip({**self.order, 'print_plan': 'invalid'})
        with self.assertRaises(serve.Rejected): serve.build_zip({**self.order, 'print_plan': {'huge': 'x' * 200001}})
        with self.assertRaises(serve.Rejected): serve.measure_order({'rows': [{**self.order['rows'][0], 'qty': 0}]})

if __name__ == '__main__': unittest.main()
