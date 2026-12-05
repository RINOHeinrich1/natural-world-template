import { normalizeSources, sourceResourceUrls, sourceUrl, resourceKind, scalarText } from './sources.js';
import { resolveBlock, formatToolFieldValue } from './blocks.js';

function resource(h, field, raw, legacy=false) {
  const href=sourceUrl(raw,undefined,legacy);
  if(!href) return h('span',{text:'Ressource indisponible'});
  const kind=resourceKind(field,href);
  const anchor=h('a',{class:'nw-source-link',href,target:'_blank',rel:'noopener noreferrer',text:field.label||'Consulter la ressource'});
  const failed=(e)=>{ e.currentTarget.hidden=true; };
  return h('div',{class:'nw-source-resource'},
    kind==='image'?h('img',{class:'nw-source-preview',src:href,alt:field.label,loading:'lazy',onerror:failed}):
    kind==='video'||kind==='audio'?h(kind,{class:'nw-source-preview',src:href,controls:true,preload:'none',onerror:failed}):null,anchor);
}
function group(h, source, locale) {
  return h('section',{class:'nw-source-card'},h('strong',{text:source.label}),
    ...source.fields.map(field=>h('div',{class:'nw-source-field'},h('div',{class:'nw-source-label',text:field.label}),
      field.children?field.children.map(child=>group(h,child,locale)):
      ['image','file','url'].includes(field.type)?field.values.map(value=>resource(h,field,value)):
      h('div',{text:field.values.map(value=>scalarText(field,value,locale)).join(' · ')}))));
}
export function renderMessageContents(h, message, locale='fr') {
  const groups=normalizeSources(message.sources);
  const seen=sourceResourceUrls(groups);
  const blocks=Array.isArray(message.blocks)?message.blocks.map(resolveBlock).filter(Boolean):[];
  const textBlocks=blocks.filter(b=>b.type==='text'&&b.text.trim());
  const content=textBlocks.length?textBlocks.map(b=>h('p',{text:b.text})):h('p',{text:String(message.content||'')});
  const legacy=[];
  const renderedLegacyUrls=[];
  const add=(field,value)=>{
    const href=sourceUrl(value,undefined,true);
    if(!href||seen.has(href))return;
    seen.add(href); renderedLegacyUrls.push(href); legacy.push(resource(h,field,href,true));
  };
  for(const b of blocks) {
    if(b.type==='image') add({type:'image',label:b.alt||'Image'},b.url);
    if(b.type==='tool_search_result') for(const item of b.items) {
      const rows=[];
      for(const f of item.fields) {
        if(['image','file','url'].includes(f.type)) { add(f,f.value); continue; }
        rows.push(h('div',{class:'nw-source-field'},h('strong',{text:f.label}),h('div',{text:formatToolFieldValue(f)})));
      }
      if(rows.length)legacy.push(h('section',{class:'nw-source-card'},...rows));
    }
  }
  for(const m of Array.isArray(message.medias)?message.medias:[]) {
    if(m) add({type:m.type==='photo'?'image':'url',label:m.libelle||'Consulter la ressource'},m.url);
  }
  const base=h('div',{class:'nw-message-base'},content,...legacy);
  base.__signature=JSON.stringify([message.content,message.blocks,message.medias,renderedLegacyUrls]);
  // The overlap can change the historical presentation; only that part needs replacing.
  const cards=groups.map((s,index)=>{
    const node=group(h,s,locale);
    node.__key=JSON.stringify([s.modelKey,s.id,index]);
    node.__signature=JSON.stringify([locale,s]);
    return node;
  });
  const pending=message.sourceEnrichment==='pending'?h('div',{class:'nw-source-pending',role:'status',text:'Recherche de compléments…'}):null;
  if(pending){pending.__key='pending';pending.__signature='pending';}
  return [base,h('div',{class:'nw-message-sources'},...cards,pending)];
}
