import {spawnSync} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const dir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
await mkdir(path.join(dir,'release'),{recursive:true});
const {manifest}=await import('../src/manifest.mjs');
const output=path.join(dir,'release',`natural-world-source-${manifest.version}.zip`);
const cmd=spawnSync('zip',['-qr',output,'src','preview','tests','tools','docs','smoke.html','package.json','README.md','onirtech.template.json','preview-desktop.png','preview-mobile.png'],{cwd:dir,encoding:'utf8'});
if(cmd.status!==0){console.error(cmd.stderr||'zip non disponible');process.exit(1);}
console.log(`Archive source : ${output}`);
console.log('Cette archive ZIP est destinée aux développeurs, pas à l’import direct dans ONIR-CMS.');
