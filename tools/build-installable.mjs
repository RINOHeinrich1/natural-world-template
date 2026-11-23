import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {manifest} from '../src/manifest.mjs';
const dir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=(relative)=>readFile(path.join(dir,relative),'utf8');
const chunks=[
  (await read('src/images.js')).replace(/export\s+const\s+IMAGES\s*=/,'const IMAGES ='),
  (await read('src/styles.js')).replace(/export\s+const\s+CSS\s*=/,'const CSS ='),
  (await read('src/ui.js')).replace(/^import\s+\{\s*IMAGES\s*\}\s+from\s+['"]\.\/images\.js['"];?/m,'').replace(/export\s+const\s+DEFAULTS\s*=/,'const DEFAULTS =').replace(/export\s+function\s+renderNaturalWorld/,'function renderNaturalWorld'),
  (await read('src/index.js')).replace(/^import\s+\{\s*CSS\s*\}\s+from\s+['"]\.\/styles\.js['"];?/m,'').replace(/^import\s+\{\s*renderNaturalWorld\s*\}\s+from\s+['"]\.\/ui\.js['"];?/m,'').replace('export class NaturalWorldElement','class NaturalWorldElement'),
];
const bundle=`(function(){'use strict';\n${chunks.join('\n')}\n})();\n`;
const integrity='sha256-'+createHash('sha256').update(Buffer.from(bundle)).digest('base64');
const outputManifest={...manifest,ui:{...manifest.ui,entry:'./dist/index.js',integrity}};
await mkdir(path.join(dir,'dist'),{recursive:true});
await mkdir(path.join(dir,'release'),{recursive:true});
await writeFile(path.join(dir,'dist/index.js'),bundle,'utf8');
await writeFile(path.join(dir,'onirtech.template.json'),JSON.stringify(outputManifest,null,2)+'\n');
await writeFile(path.join(dir,'release/release.json'),JSON.stringify({id:manifest.id,version:manifest.version,ui:{entry:'./dist/index.js',integrity}},null,2)+'\n');
console.log(`✓ Bundle : ${Buffer.byteLength(bundle)} octets ; intégrité ${integrity}`);
