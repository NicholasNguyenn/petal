import { build } from 'esbuild';
import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const app=dirname(fileURLToPath(import.meta.url));
const vendor=resolve(app,'vendor');
await mkdir(vendor,{recursive:true});
await copyFile(resolve(app,'node_modules/three/build/three.module.js'),resolve(vendor,'three.module.js'));
await copyFile(resolve(app,'node_modules/three/LICENSE'),resolve(vendor,'THREE-LICENSE.txt'));
for(const name of ['loaders/STLLoader.js','controls/OrbitControls.js','environments/RoomEnvironment.js','geometries/ConvexGeometry.js','math/ConvexHull.js','utils/BufferGeometryUtils.js']) {
  const target=resolve(vendor,'addons',name);await mkdir(dirname(target),{recursive:true});await copyFile(resolve(app,'node_modules/three/examples/jsm',name),target);
}
for(const [entry,outfile] of [['receive.js','gift-runtime.js'],['gift-worker.js','gift-worker-runtime.js']]) {
  await build({absWorkingDir:app,entryPoints:[entry],bundle:true,format:'iife',platform:'browser',target:'es2022',minify:true,legalComments:'inline',outfile});
}
console.log('Built offline Three.js assets and self-contained gift runtime.');
