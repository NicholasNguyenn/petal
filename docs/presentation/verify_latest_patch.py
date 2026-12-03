"""Check the committed flower library and sender-pose contract in isolation."""
from pathlib import Path
import argparse,json,shutil,subprocess,tempfile,zipfile

def main():
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2])
 p.add_argument('--commit',default='78d9950b6ff07b5ae10640c6f6c2c7fb8f6e0ab5')
 p.add_argument('--node',default=shutil.which('node') or 'node')
 p.add_argument('--output',type=Path,default=Path(__file__).with_name('latest-patch-evidence.json'))
 a=p.parse_args()
 with tempfile.TemporaryDirectory(prefix='petal-patch-check-') as tmp:
  root=Path(tmp);z=root/'app.zip'
  subprocess.run(['git','-C',str(a.repo),'archive','--format=zip','--output='+str(z),a.commit,'app','scad'],check=True)
  with zipfile.ZipFile(z) as archive:archive.extractall(root)
  app=root/'app';results={}
  three=a.repo/'app/node_modules/three'
  if not three.exists():p.error('Install the project dependencies first: npm --prefix app ci')
  expected=json.loads((app/'package.json').read_text())['devDependencies']['three']
  assert json.loads((three/'package.json').read_text())['version']==expected,'Installed Three.js must match the committed version'
  shutil.copytree(three,app/'node_modules/three')
  for name in ['floral.test.mjs','gift.test.mjs']:
   r=subprocess.run([a.node,name],cwd=app,capture_output=True,text=True,encoding='utf-8',timeout=120)
   results[name]={'exit_code':r.returncode,'stdout':r.stdout.strip(),'stderr':r.stderr.strip()}
   assert r.returncode==0,(name,r.stderr)
  js='''
import assert from 'node:assert/strict';
import {SPECIES,start} from './model.js';
import {settle,packLayout,unpackLayout} from './settle.js';
import {encodeGift,decodeGift} from './gift-data.js';
const flowers=start('two roses, two daisies, one tulip and one lavender');
const shown=settle(flowers),remaining=flowers.slice(1),edited=settle(remaining,{previous:shown});
const legacy=settle(remaining);
const link=await encodeGift({v:1,flowers:remaining,loose:true,rounded:false,stems:packLayout(remaining,edited)});
const gift=await decodeGift(link),received=unpackLayout(gift.flowers,gift.stems);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const fixedMax=Math.max(...remaining.map(f=>distance(edited.at.get(f.id),received.at.get(f.id))));
const resettledMax=Math.max(...remaining.map(f=>distance(edited.at.get(f.id),legacy.at.get(f.id))));
assert.equal(Object.keys(SPECIES).length,8);
assert.ok(fixedMax<0.01,'link preserves every tested flower position within 0.01 mm');
assert.ok(resettledMax>0.01,'re-settling the edited flowers changes at least one position');
console.log(JSON.stringify({species:Object.keys(SPECIES),flowers:remaining.length,edit:'Remove the first rose from a six-flower mixed bouquet',legacy_resettle_max_displacement_mm:resettledMax,carried_pose_max_displacement_mm:fixedMax,tolerance_mm:0.01,link_characters:link.length}));
'''
  r=subprocess.run([a.node,'--input-type=module','-'],cwd=app,input=js,capture_output=True,text=True,encoding='utf-8',timeout=120)
  assert r.returncode==0,r.stderr
  probe=json.loads(r.stdout.strip().splitlines()[-1])
  report={'source_commit':a.commit,'method':'Tests and a single edited-bouquet case run from an isolated Git archive. The legacy comparison re-settles the same edited flowers without carrying their pose; it is not a whole historical-app benchmark. No speed claim is inferred.','checks':results,'pose_case':probe}
  a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text(json.dumps(report,indent=2),encoding='utf-8')
  print(json.dumps({'checks':{k:v['exit_code'] for k,v in results.items()},'pose_case':probe},indent=2))

if __name__=='__main__':main()
