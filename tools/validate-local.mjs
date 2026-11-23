import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {manifest} from '../src/manifest.mjs';
const okKey=/^[a-z][a-z0-9_]{1,40}$/;
let nodes=0;
function verifyParam(param,path='param',depth=0){
  nodes++;
  assert(depth<=8,`${path}: profondeur > 8`);
  if(param.key!==undefined)assert(okKey.test(param.key),`${path}.key invalide: ${param.key}`);
  assert(Object.hasOwn(param,'default'),`${path}: default manquant`);
  if(param.type==='image')assert(param.default===''||/^https?:\/\//.test(param.default),`${path}: image par défaut invalide`);
  if(param.type==='color')assert(/^#[0-9a-fA-F]{6}$/.test(param.default),`${path}: couleur invalide`);
  if(param.type==='object'){
    assert(Array.isArray(param.properties)&&param.properties.length>0,`${path}: properties requises`);
    for(const [i,prop] of param.properties.entries()){
      assert(Object.hasOwn(param.default,prop.key),`${path}.default: clé ${prop.key} absente`);
      verifyParam(prop,`${path}.properties[${i}]`,depth+1);
    }
  }
  if(param.type==='array'){
    assert(param.items,`${path}: items requis`);
    assert(Array.isArray(param.default),`${path}: array default invalide`);
    assert(param.default.length<=(param.maxItems||999),`${path}: trop d'éléments`);
    verifyParam(param.items,`${path}.items`,depth+1);
    if(param.items.type==='object'){
      for(const [i,entry] of param.default.entries()){
        for(const field of param.items.properties)assert(Object.hasOwn(entry,field.key),`${path}.default[${i}].${field.key} absent`);
      }
    }
  }
}
assert.equal(manifest.id,'natural-world');
assert.equal(manifest.ui.element,'onirtech-template-natural-world');
assert(manifest.params.length<=64);
manifest.params.forEach((p,i)=>verifyParam(p,`params[${i}]`));
assert(nodes<=300,`nombre de nœuds: ${nodes}`);
assert(Buffer.byteLength(JSON.stringify(manifest))<=65536,'Manifeste > 64 KiB');
assert.deepEqual(manifest.network,[],'Le template ne doit faire aucune requête externe');
const js=await readFile(new URL('../src/ui.js',import.meta.url),'utf8');
assert(!/\bfetch\s*\(/.test(js),'fetch interdit');
assert(!/\bXMLHttpRequest\b/.test(js),'XMLHttpRequest interdit');
const entry=await readFile(new URL('../src/index.js',import.meta.url),'utf8');
assert(entry.includes('customElements.define('),'Enregistrement du Custom Element absent');
assert(entry.includes(manifest.ui.element),'Élément différent du manifeste');
const compiledManifest=JSON.parse(await readFile(new URL('../onirtech.template.json',import.meta.url)));
const bundle=await readFile(new URL('../dist/index.js',import.meta.url));
const {createHash}=await import('node:crypto');
assert.equal(compiledManifest.ui.integrity,'sha256-'+createHash('sha256').update(bundle).digest('base64'),'SRI du bundle incorrect');
assert.equal(compiledManifest.ui.entry,'./dist/index.js');
assert.equal(compiledManifest.version,manifest.version);
console.log(`✓ Vérification locale : ${manifest.id}@${manifest.version} — ${manifest.params.length} paramètres, ${nodes} nœuds, ${(Buffer.byteLength(JSON.stringify(manifest))/1024).toFixed(1)} Kio.`);
console.log('ℹ Validation locale complète (sans import au serveur ONIR-CMS).');
