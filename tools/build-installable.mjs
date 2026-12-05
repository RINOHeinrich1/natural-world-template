import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {manifest} from '../src/manifest.mjs';
const dir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=(relative)=>readFile(path.join(dir,relative),'utf8');
const modules=['images','styles','sections','sources','blocks','conversation-sources','ui','index'];
const chunks=await Promise.all(modules.map(async name=>(await read(`src/${name}.js`))
  .replace(/^import\s+[^;]+;\s*$/gm,'')
  .replace(/^export\s+(?=const |function |class )/gm,'')));
const bundle=`(function(){'use strict';\n${chunks.join('\n')}\n})();\n`;
const integrity='sha256-'+createHash('sha256').update(Buffer.from(bundle)).digest('base64');
const outputManifest={...manifest,ui:{...manifest.ui,entry:'./dist/index.js',integrity}};
await mkdir(path.join(dir,'dist'),{recursive:true});
await mkdir(path.join(dir,'release'),{recursive:true});
await writeFile(path.join(dir,'dist/index.js'),bundle,'utf8');
await writeFile(path.join(dir,'onirtech.template.json'),JSON.stringify(outputManifest,null,2)+'\n');
await writeFile(path.join(dir,'release/release.json'),JSON.stringify({id:manifest.id,version:manifest.version,ui:{entry:'./dist/index.js',integrity}},null,2)+'\n');
console.log(`✓ Bundle : ${Buffer.byteLength(bundle)} octets ; intégrité ${integrity}`);
