"""Reintroduce the documented tall-vase cutoff bug in an isolated Git archive."""
from pathlib import Path
import argparse
import json
import shutil
import subprocess
import tempfile
import zipfile

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2])
    p.add_argument('--node',default=shutil.which('node') or 'node')
    p.add_argument('--commit',default='37dc9d092aba85e556675b30bcdd2b3df15b2633')
    p.add_argument('--output',type=Path,default=Path(__file__).with_name('vase-bug-evidence.json'))
    args=p.parse_args()
    with tempfile.TemporaryDirectory(prefix='petal-vase-regression-') as temp:
        root=Path(temp);archive=root/'app.zip'
        subprocess.run(['git','-C',str(args.repo),'archive','--format=zip','--output='+str(archive),args.commit,'app'],check=True)
        with zipfile.ZipFile(archive) as z:z.extractall(root)
        app=root/'app';settle=app/'settle.js';source=settle.read_text(encoding='utf-8')
        current='const lip = vase.profile.at(-1)[1];'
        assert source.count(current)==1,'Expected exactly one per-vase contact cutoff'
        js='''
import assert from 'node:assert/strict';
import {vaseContact,innerRadius} from SETTLE;
import {VASE} from MODEL;
import {roundedPresets} from PRESETS;
const tall=roundedPresets['12'].vase;
const [r]=tall.profile.find(([,z])=>z>=140);
const upper={shapes:[{a:[r-2,0,150],b:[r+3,0,150],r:1}]};
const lowerRadius=innerRadius(70,VASE);
const lower={shapes:[{a:[lowerRadius-2,0,70],b:[lowerRadius+3,0,70],r:1}]};
const hit=vaseContact(upper,tall);
console.log(JSON.stringify({default_rim_mm:VASE.profile.at(-1)[1],actual_rim_mm:tall.profile.at(-1)[1],probe_height_mm:150,lower_control_contact:!!vaseContact(lower,VASE),upper_wall_contact:!!hit,contact_depth_mm:hit?.depth||0,profile:tall.profile,probe:upper.shapes[0]}));
assert.ok(vaseContact(lower,VASE),'control: contact below default rim');
assert.ok(hit,'regression: contact above 105 mm on a tall vase');
'''
        for token,name in [('SETTLE','settle.js'),('MODEL','model.js'),('PRESETS','dome-presets.js')]:
            js=js.replace(token,json.dumps((app/name).as_uri()))
        results={}
        for name,code in [('fixed',source),('old_condition',source.replace(current,'const lip = VASE.profile.at(-1)[1];'))]:
            settle.write_text(code,encoding='utf-8')
            run=subprocess.run([args.node,'--input-type=module','-'],input=js,text=True,capture_output=True,encoding='utf-8',timeout=30)
            result=json.loads(run.stdout.splitlines()[0])
            result.update(regression_exit_code=run.returncode)
            if run.stderr:result['error']=next((line for line in run.stderr.splitlines() if line.startswith('AssertionError')), 'Regression failed; see the assertion in the reproduction script.')
            results[name]=result
        assert results['fixed']['regression_exit_code']==0
        assert results['old_condition']['regression_exit_code']!=0
        assert results['old_condition']['lower_control_contact']
        assert not results['old_condition']['upper_wall_contact']
        report={'source_commit':args.commit,'method':'Same committed regression probe. Reintroduced only the logged global-height cutoff in an isolated archive; the working tree was not changed.','fix':'Read the supplied vase profile height instead of the global default height.','results':results}
        args.output.parent.mkdir(parents=True,exist_ok=True)
        args.output.write_text(json.dumps(report,indent=2),encoding='utf-8')
        print(json.dumps({k:{'lower_control_contact':v['lower_control_contact'],'upper_wall_contact':v['upper_wall_contact'],'regression_exit_code':v['regression_exit_code'],'rim_mm':v['actual_rim_mm']} for k,v in results.items()},indent=2))

if __name__=='__main__':main()
