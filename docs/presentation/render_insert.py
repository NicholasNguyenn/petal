"""Render an illustrative seven-peg layout using Petal's original insert CAD."""
from pathlib import Path
import argparse
import json
import os
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[2]
PEGS = [[0,0,0,0],[25,0,22,0],[-25,0,22,180],[12.5,21.65,22,60],[-12.5,21.65,22,120],[12.5,-21.65,22,300],[-12.5,-21.65,22,240]]

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--openscad', help='Optional OpenSCAD executable path')
    p.add_argument('--output', type=Path, default=ROOT/'docs/screenshots/54-pegged-insert-cad.png')
    args = p.parse_args()
    local = sorted((ROOT/'tools/openscad').glob('**/openscad.com')) + sorted((ROOT/'tools/openscad').glob('**/openscad.exe'))
    exe = args.openscad or os.environ.get('OPENSCAD') or shutil.which('openscad') or (str(local[0]) if local else None)
    if not exe:
        p.error('Install OpenSCAD or supply --openscad PATH')
    args.output.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([exe, '-o', str(args.output), '--imgsize=1400,1000', '--viewall', '--autocenter', '--projection=o', '--camera=0,0,0,55,0,30,260', '--colorscheme=Nature', '-D', 'part="insert"', '-D', 'PEGS='+json.dumps(PEGS), str(ROOT/'scad/parts.scad')], check=True, timeout=120)

if __name__ == '__main__':
    main()
