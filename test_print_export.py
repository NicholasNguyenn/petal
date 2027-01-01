"""Lightweight API regressions; mesh rendering is covered separately by test_bouquet.py."""
import io
import json
import unittest
import zipfile
from unittest.mock import patch
import numpy as np
import serve

class ExportTests(unittest.TestCase):
    def setUp(self):
        self.order = {'mode': 'loose', 'rows': [{'name': 'Rose head', 'color': 'pink', 'detail': 'open', 'qty': 3, 'geometry': {'piece': 'head'}}]}
        self.mesh = patch.object(serve, 'build_piece', return_value=(b'STL', {'min': [-10, -10, 0], 'max': [10, 10, 30], 'overhang_mm2': 0, 'volume_mm3': 9000, 'grams': 4.25}, []))
        self.mesh.start(); self.addCleanup(self.mesh.stop)

    def test_fit_test_is_opt_in(self):
        # Off unless the order turns it on with an explicit true.
        for calibration in [None, {}, {'fitTest': False}, {'fitTest': 'yes'}, {'fitTest': 1}]:
            order = {**self.order, 'calibration': calibration}
            self.assertEqual([r['name'] for r in serve.kit_rows(order)], ['Rose head'], calibration)
            self.assertEqual([r['fit_test'] for r in serve.measure_order(order)['rows']], [False])
        with zipfile.ZipFile(io.BytesIO(serve.build_zip(self.order))) as archive:
            manifest = json.loads(archive.read('manifest.json'))
            self.assertEqual([r['name'] for r in manifest['rows']], ['Rose head'])
            self.assertFalse(manifest['fit_test'])
            notes = archive.read('parts-list.md').decode()
            self.assertIn('This kit has no fit coupon or test peg.', notes)
            self.assertNotIn('## Fit test first', notes)
        on = {**self.order, 'calibration': {'fitTest': True, 'rib': 0.4}}
        self.assertEqual([r['name'] for r in serve.kit_rows(on)], ['Fit coupon', 'Test peg', 'Rose head'])
        with zipfile.ZipFile(io.BytesIO(serve.build_zip(on))) as archive:
            self.assertTrue(json.loads(archive.read('manifest.json'))['fit_test'])
            notes = archive.read('parts-list.md').decode()
            self.assertIn('## Fit test first', notes)
            self.assertNotIn('This kit has no fit coupon', notes)
        # The small calibration kit is the fit test, so it always holds the coupon and peg.
        self.assertEqual([r['name'] for r in serve.kit_rows(serve.calibration_order(self.order))][:2], ['Fit coupon', 'Test peg'])

    def test_measured_plan_matches_zip(self):
        for fit, expected in [(False, [False]), (True, [True, True, False])]:
            order = {**self.order, 'calibration': {'fitTest': fit}}
            measured = serve.measure_order(order)['rows']
            self.assertEqual([r['fit_test'] for r in measured], expected)
            self.assertEqual([r['qty'] for r in measured], [1, 1, 3][-len(expected):])
            with zipfile.ZipFile(io.BytesIO(serve.build_zip(order))) as archive:
                self.assertEqual([r['file'] for r in measured], [r['file'] for r in json.loads(archive.read('manifest.json'))['rows']])
        self.assertEqual(measured[-1]['size_mm'], [20, 20, 30])
        guide = {'estimated': True, 'printer': {'width': 256}, 'plates': []}
        with zipfile.ZipFile(io.BytesIO(serve.build_zip({**self.order, 'print_plan': guide}))) as archive:
            self.assertEqual(json.loads(archive.read('print-plan.json')), guide)
            self.assertIn('parts-list.md', archive.namelist())
            notes=archive.read('parts-list.md').decode()
            self.assertIn('Arrange the assembled flowers by hand.',notes)
            self.assertNotIn('wrapping paper',notes)
            self.assertNotIn('Add dry ballast',notes)

    def test_weights_and_brief(self):
        # A solid cube keeps a 1 mm skin and 15% infill; a thin part is all skin; a vase is one line of wall on a solid floor.
        cube = np.array([[[0, 0, 0], [20, 0, 0], [0, 20, 0]]] * 12, float)  # 12 triangles of 200 mm2, as a 20 mm cube has
        self.assertAlmostEqual(serve.part_grams({'piece': 'head'}, cube, 8000), .00124 * (.15 * 8000 + .85 * 2400))
        self.assertAlmostEqual(serve.part_grams({'piece': 'leaf'}, cube, 1000), 1.24)
        vase = {'piece': 'vase', 'profile': [[10, 0], [10, 100]], 'wall': .9, 'floor': 4}
        self.assertAlmostEqual(serve.part_grams(vase, cube, 400 * np.pi + 5400), .00124 * (400 * np.pi + 2700))
        row = serve.measure_order(self.order)['rows'][0]
        self.assertEqual((row['grams'], row['volume_mm3']), (4.25, 9000))
        plan = {'estimate': {'low': 1, 'high': 2, 'cost': .255, 'perKg': 20}}
        with zipfile.ZipFile(io.BytesIO(serve.build_zip({**self.order, 'print_plan': plan, 'brief': '<!doctype html>Brief'}))) as archive:
            self.assertEqual(archive.read('print-brief.html'), b'<!doctype html>Brief')
            notes = archive.read('parts-list.md').decode()
            self.assertIn('About 13 g of PLA: pink 13 g.', notes)
            self.assertIn('Roughly 1 to 2 hours', notes)
        for bad in [{'brief': 5}, {'brief': 'x' * 100001}, {'print_plan': {'estimate': {'low': 'soon'}}}]:
            with self.assertRaises(serve.Rejected): serve.build_zip({**self.order, **bad})

    def test_old_export_still_works(self):
        with zipfile.ZipFile(io.BytesIO(serve.build_zip(self.order))) as archive:
            self.assertNotIn('print-plan.json', archive.namelist())
            self.assertEqual(len(json.loads(archive.read('manifest.json'))['rows']), 1)

    def test_joint_setting_and_neck_test(self):
        order = {**self.order, 'calibration': {'rib': 0.3}}
        self.assertTrue(all(r['geometry']['jointRib'] == 0.3 for r in serve.kit_rows(order)))
        for bad in [0, 0.05, 0.35, 0.6, True, '3']:
            with self.assertRaises(serve.Rejected): serve.kit_rows({**order, 'calibration': {'rib': bad}})
        for loose in [0.1, 0.2]:  # holes 1 and 2, for printers that print holes small
            self.assertTrue(all(r['geometry']['jointRib'] == loose for r in serve.kit_rows({**order, 'calibration': {'rib': loose}})))
        vase = {'piece': 'vase', 'profile': [[45,0],[49,8],[49,25],[18,92],[18,105]], 'wall': .8, 'floor': 4, 'flutes': 16, 'fluteDepth': .025}
        with zipfile.ZipFile(io.BytesIO(serve.build_zip({**order, 'rows': self.order['rows'] + [{'name':'Vase','color':'slate','qty':1,'geometry':vase}]}))) as archive:
            self.assertIn('Add dry ballast',archive.read('parts-list.md').decode())
        cal = serve.calibration_order({**order, 'rows': self.order['rows'] + [{'name':'Vase','color':'slate','qty':1,'geometry':vase}]})
        neck = cal['rows'][-1]['geometry']
        self.assertEqual(neck, {**vase, 'piece':'vase_neck'})
        self.assertEqual(serve.defines(neck)['part'], 'vase_neck')
        with zipfile.ZipFile(io.BytesIO(serve.build_zip(cal))) as archive:
            guide = archive.read('calibration.md').decode()
            for step in ['## 1. Print', '## 2. Test the joint', '## 3. Measure the vase neck', '## 4. Enter the results in Petal', '## 5. Confirm before the full print', 'made at hole 3.']:
                self.assertIn(step, guide)
            self.assertEqual(json.loads(archive.read('manifest.json'))['calibration']['rib'], 0.3)

    def test_bad_inputs_rejected(self):
        for rows in [[], None, [{}] * 101]:
            with self.assertRaises(serve.Rejected): serve.measure_order({'rows': rows})
        with self.assertRaises(serve.Rejected): serve.build_zip({**self.order, 'print_plan': 'invalid'})
        with self.assertRaises(serve.Rejected): serve.build_zip({**self.order, 'print_plan': {'huge': 'x' * 200001}})
        with self.assertRaises(serve.Rejected): serve.measure_order({'rows': [{**self.order['rows'][0], 'qty': 0}]})

if __name__ == '__main__': unittest.main()
