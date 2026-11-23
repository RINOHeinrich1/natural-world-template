import { writeFile } from 'node:fs/promises';
import { manifest } from '../src/manifest.mjs';
await writeFile(new URL('../onirtech.template.json',import.meta.url),JSON.stringify(manifest,null,2)+'\n','utf8');
console.log(`Manifest généré : ${manifest.id}@${manifest.version} (${manifest.params.length} paramètres).`);
