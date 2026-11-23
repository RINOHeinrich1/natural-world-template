import {test} from 'node:test';
import assert from 'node:assert/strict';
import {manifest} from '../src/manifest.mjs';
import {DEFAULTS,renderNaturalWorld} from '../src/ui.js';

test('Identité du template cohérente avec le Custom Element',()=>{
  assert.equal(manifest.id,'natural-world');
  assert.equal(manifest.ui.element,'onirtech-template-natural-world');
  assert(manifest.capabilities.includes('messages'));
});
test('Toutes les options configurables possèdent un défaut',()=>{
  const check=(s)=>{
    assert(Object.hasOwn(s,'default'),`default manquant: ${s.key}`);
    for(const child of s.properties||[])check(child);
    if(s.items)check(s.items);
  };
  for(const p of manifest.params)check(p);
});
test('Toutes les clés imbriquées sont en snake_case valide',()=>{
  const re=/^[a-z][a-z0-9_]{1,40}$/;
  const check=s=>{if(s.key)assert(re.test(s.key),s.key);for(const child of s.properties||[])check(child);if(s.items)check(s.items)};
  manifest.params.forEach(check);
});
test('Le rendu couvre identité et discussion',()=>{
  function h(tag,props,...children){return{tag,props:props||{},children:children.flat(Infinity).filter(v=>v!=null),addEventListener(){},scrollIntoView(){}}}
  function collectText(node){if(typeof node==='string')return node;if(!node||typeof node!=='object')return '';return String(node.props?.text||'')+node.children?.map(collectText).join('')}
  const ctx={params:DEFAULTS,capabilities:['messages','media'],state:{phase:'identity',status:'en_cours',messages:[],typing:false},resources:{media:{photos:[],liens:[]}},actions:{submitIdentity(){},sendMessage(){},finish(){},openMedia(){}}};
  const v1=renderNaturalWorld(ctx,h,(c,cap)=>c.capabilities.includes(cap));
  assert(collectText(v1).includes('Faisons connaissance'));
  ctx.state.phase='chat';ctx.state.messages=[{id:'m1',role:'assistant',content:'Bienvenue sur Natural World',medias:[]}];
  const v2=renderNaturalWorld(ctx,h,(c,cap)=>c.capabilities.includes(cap));
  assert(collectText(v2).includes('Bienvenue sur Natural World'));
});

test('Pages légales : configuration globale, publication explicite et navigation locale',()=>{
  const legal=manifest.params.find(p=>p.key==='legal_pages');
  assert.equal(legal.type,'array');
  assert.equal(legal.default.length,4);
  assert(legal.default.every(p=>p.published===false),'Aucun contenu juridique provisoire ne doit être publié par défaut');
  assert(legal.items.properties.some(p=>p.key==='sections'&&p.type==='array'));
  function h(tag,props,...children){return{tag,props:props||{},children:children.flat(Infinity).filter(v=>v!=null),addEventListener(){},scrollIntoView(){}}}
  const ctx={params:{...DEFAULTS,legal_pages:DEFAULTS.legal_pages.map(p=>({...p,published:true}))},capabilities:['messages'],state:{phase:'identity'},resources:{},actions:{submitIdentity(){}}};
  const calls=[];
  const view=renderNaturalWorld(ctx,h,()=>false,{navigate:slug=>calls.push(slug)});
  const walk=(node,action)=>{if(!node||typeof node!=='object')return;action(node);for(const c of node.children||[])walk(c,action)};
  let link=null;
  walk(view,n=>{if(n.props?.class==='nw-footer-legal-link'&&n.props?.text==='Politique de confidentialité')link=n});
  assert(link);
  link.props.onclick();
  assert.deepEqual(calls,['confidentialite']);
  const opened=renderNaturalWorld(ctx,h,()=>false,{legalPage:'confidentialite',navigate:slug=>calls.push(slug)});
  const visible=[];walk(opened,n=>{if(n.props?.text)visible.push(n.props.text)});
  assert(visible.includes('Politique de confidentialité'));
  assert(!visible.includes(DEFAULTS.hero.headline),'Une page légale remplace le contenu d’accueil');
});

test('Le style permet un défilement interne de secours dans un conteneur bloqué',async()=>{
  const {CSS}=await import('../src/styles.js');
  assert(CSS.includes(':host(.nw-scroll-frame)'));
  assert(CSS.includes('overflow-y:auto'));
  assert(!CSS.includes('contain:content'));
  const entry=await (await import('node:fs/promises')).readFile(new URL('../src/index.js',import.meta.url),'utf8');
  assert(entry.includes('new ResizeObserver'));
  assert(entry.includes('this.#ctx.actions.resize(height)'));
  assert(entry.includes('this.#needsInternalScroll()'));
  assert(entry.includes("parent.clientHeight < fullHeight"));
});
