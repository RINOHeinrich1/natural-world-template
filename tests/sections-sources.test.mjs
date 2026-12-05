import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DEFAULTS,renderNaturalWorld} from '../src/ui.js';
import {manifest} from '../src/manifest.mjs';
import {sectionList,menuList,initialSections,sectionDefaults,STANDARD_SECTIONS} from '../src/sections.js';
import {normalizeSources,sourceUrl,resourceKind} from '../src/sources.js';

const h=(tag,props,...children)=>({tag,props:props||{},children:children.flat(Infinity).filter(v=>v!=null),addEventListener(){},scrollIntoView(){}});
function all(n,pred){return !n||typeof n!=='object'?[]:[...(pred(n)?[n]:[]),...(n.children||[]).flatMap(c=>all(c,pred))]}
const text=n=>all(n,()=>true).map(x=>x.props?.text||'').join(' ');
const render=(params={},messages=[])=>renderNaturalWorld({params,locale:'fr',capabilities:['messages','media'],state:{phase:'chat',status:'en_cours',messages},actions:{},resources:{media:{photos:[],liens:[]}}},h,()=>true);
const region=(n,id)=>all(n,x=>x.props['data-onir-region']===id);
const entry=(id,kind='text',extra={})=>({...sectionDefaults,id,kind,...extra});
const menu=(id,target,extra={})=>({id,label:id,kind:'section',target_id:target,...extra});

test('configuration ancienne: textes, visibilité et ordre conservés',()=>{
 const v=render({hero:{headline:'Ancien titre'},mission:{title:'Ancienne mission'},sections:{show_impact:false}});
 assert(text(v).includes('Ancien titre'));assert(text(v).includes('Ancienne mission'));
 assert.equal(region(v,'impact').length,0);assert(!text(v).includes('Notre impact'));
 assert.equal(region(v,'hero_title').length,1);assert.equal(region(v,'hero_image').length,1);
});
test('collection vide: aucune section éditoriale, mais menu, chat et footer disponibles',()=>{
 const v=render({page_sections:[]});assert.equal(region(v,'hero').length,0);assert.equal(region(v,'mission').length,0);
 assert.equal(region(v,'header').length,1);assert.equal(region(v,'chat').length,1);assert.equal(region(v,'footer').length,1);assert.equal(region(v,'floating').length,1);
});
test('modèles standard: 8 variantes, répétition indépendante et ordre stable',()=>{
 const sections=STANDARD_SECTIONS.map(([kind],i)=>entry(`item_${i}`,kind,{title:`Titre ${i}`,order:100-i,items:[{title:`Carte ${i}`,description:'Description',value:'42',image:'https://example.com/a.png'}]}));
 sections.push(entry('other','text',{title:'Deuxième présentation',order:0}));
 const v=render({page_sections:sections});
 for(const s of sections){assert.equal(region(v,`section:${s.id}`).length,1);assert(text(region(v,`section:${s.id}`)[0]).includes(s.title));}
 assert.deepEqual(sectionList({page_sections:sections},{}).map(s=>s.id),['other',...sections.slice(0,-1).reverse().map(s=>s.id)]);
});
test('menu: identités stables, suppression des cibles absentes, URL sûre et accès chat',()=>{
 const sections=[entry('service')];const navigation=[menu('valid','service'),menu('deleted','missing'),menu('bad','',{kind:'external',url:'javascript:alert(1)'}),menu('external','',{kind:'external',url:'https://example.com/'}),menu('chat','',{kind:'chat'})];
 assert.deepEqual(menuList({navigation},sections).map(m=>m.id),['valid','external','chat']);
 const v=render({page_sections:sections,navigation});assert.equal(region(v,'menu:valid').length,1);assert.equal(region(v,'menu:deleted').length,0);assert.equal(region(v,'menu:external')[0].props.href,'https://example.com/');
});
test('modèles historiques: doublons, types inconnus et identifiants dupliqués ignorés',()=>{
 assert.deepEqual(sectionList({page_sections:[...initialSections,entry('cover2','legacy_cover'),entry('mission','text'),entry('bad','arbitrary_html')]},{}).map(s=>s.id),initialSections.map(s=>s.id));
});
test('V2: collection et région par instance, conditionnement des champs, références de menu',()=>{
 assert.equal(manifest.editor.version,2);assert.deepEqual(manifest.editor.dynamicRegions.map(x=>x.idPattern),['section:{id}','menu:{id}']);
 assert.equal(manifest.editor.references[0].onDelete,'clear');assert.equal(manifest.editor.references[0].targets.section,'page_sections');
 assert(manifest.editor.fields.some(f=>f.field==='items'));assert(manifest.editor.bindings.some(b=>b.param==='hero.headline'&&b.regions.includes('hero_title')));
});
test('sources récursives: faux et zéro conservés, vidéo, audio, fichier opaque, état différé',()=>{
 const url='https://cms.example/api/chat/source-resource?t=test';
 const msg={id:'m',role:'assistant',content:'Réponse',sourceEnrichment:'pending',sources:[{id:'s',modelKey:'model',label:'Résultat',fields:[{key:'active',label:'Actif',type:'boolean',value:false},{key:'count',label:'Nombre',type:'number',value:0,unit:'kg'},{key:'children',label:'Enfants',type:'tableau_de_fiches',value:[{label:'Enfant',fields:[{key:'video',label:'Film',type:'file',mime:'video/mp4',value:url},{key:'audio',label:'Son',type:'file',mime:'audio/mpeg',value:'https://example.com/a.mp3'},{key:'opaque',label:'Autre',type:'file',mime:'application/octet-stream',value:url+'&extension=glb'}]}]}]}]};
 const v=render({},[msg]);assert(text(v).includes('Non'));assert(text(v).includes('0 kg'));assert(text(v).includes('Enfant'));
 assert.equal(all(v,n=>n.tag==='video').length,1);assert.equal(all(v,n=>n.tag==='audio').length,1);assert.equal(all(v,n=>n.props.href===url+'&extension=glb').length,1);
 assert(text(v).includes('Recherche de compléments'));assert(!text(render({},[{...msg,sourceEnrichment:'completed'}])).includes('Recherche de compléments'));
});
test('rendu historique: bloc outil, image dédupliquée et repli textuel',()=>{
 const url='https://example.com/photo.png';const m={id:'m',role:'assistant',content:'Texte conservé',medias:[{type:'photo',url}],blocks:[{type:'image',url},{type:'tool_search_result',contractVersion:1,tool:'search',items:[{fields:[{key:'amount',label:'Valeur',type:'number',value:12}]}]}],sources:[{id:'s',label:'Source',fields:[{key:'image',type:'image',value:url}]}]};
 const v=render({},[m]);assert(text(v).includes('Texte conservé'));assert(text(v).includes('Valeur'));assert.equal(all(v,n=>n.tag==='img'&&n.props.src===url).length,1);
});
test('URL et capacités: rejet des protocoles actifs et des API privées',()=>{
 const base='https://cms.example';for(const u of ['javascript:alert(1)','//evil.example/a','/api/fiches/resource?key=secret','https://cms.example/api/fiches/resource?key=secret','https://user:pw@evil.example/','https://cms.example/api/chat/source-resource'])assert.equal(sourceUrl(u,base),null,u);
 assert.equal(sourceUrl('/api/chat/source-resource?t=ok',base),'https://cms.example/api/chat/source-resource?t=ok');
 assert.equal(resourceKind({type:'file',mime:'video/mp4'},base+'/api/chat/source-resource?t=ok&extension=glb'),'link');
 assert.deepEqual(normalizeSources([{fields:[{key:'x',type:'text',value:null}]}]),[]);
});
