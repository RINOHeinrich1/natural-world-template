// A finite catalogue, not an arbitrary layout engine. Legacy slots keep their
// original parameter bindings so an upgrade never discards existing content.
export const LEGACY_SECTIONS = [
  ['cover','Couverture'], ['mission','Mission'], ['benefits','Initiatives'],
  ['impact','Impact'], ['testimonials','Témoignages'], ['gallery','Galerie du chatbot'], ['final','Bannière finale'],
];
export const STANDARD_SECTIONS = [
  ['hero','Couverture supplémentaire'], ['text','Présentation'], ['cards','Cartes / services'],
  ['metrics','Chiffres clés'], ['quotes','Témoignages'], ['photos','Galerie éditoriale'],
  ['banner','Bannière d’appel à action'], ['split','Texte et image'],
];
export const sectionDefaults = { id:'', kind:'text', order:100, name:'Nouvelle section', eyebrow:'', title:'Votre titre', description:'Votre texte', image:'', items:[], cta_label:'Découvrir le chat', custom_style:false, background:'#f1f0df', foreground:'#31482b', font_family:'inherit' };
export const initialSections = LEGACY_SECTIONS.map(([key,name],index)=>({...sectionDefaults,id:key,kind:`legacy_${key}`,name,order:(index+1)*10}));
export const initialMenu = [
  {id:'menu_mission',label:'Notre mission',order:10,kind:'section',target_id:'mission',url:''},
  {id:'menu_impact',label:'Notre impact',order:20,kind:'section',target_id:'impact',url:''},
];
export const fonts = { inherit:'inherit', original:'Arial, Helvetica, sans-serif', serif:'Georgia, serif', system:'system-ui, sans-serif', humanist:'Trebuchet MS, Arial, sans-serif', mono:'ui-monospace, monospace' };
export function safeColor(value, fallback) { return typeof value==='string' && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback; }
export function fontValue(value, fallback='inherit') { return Object.hasOwn(fonts,value) ? fonts[value] : fallback; }
export function safeExternal(value) {
  if(typeof value!=='string'||/[\u0000-\u001f\u007f\\]/.test(value)||!/^https?:\/\/[^/]/i.test(value)) return null;
  try { const u=new URL(value); return !u.username&&!u.password ? u.href : null; } catch { return null; }
}
export function sectionList(params, flags) {
  const entries=Array.isArray(params.page_sections)?params.page_sections:initialSections;
  const seen=new Set(), slots=new Set();
  const allowed=new Set([...LEGACY_SECTIONS.map(([k])=>`legacy_${k}`),...STANDARD_SECTIONS.map(([k])=>k)]);
  return entries.slice(0,24).filter(s=>{
    if(!s||typeof s.id!=='string'||!s.id.trim()||seen.has(s.id)||!allowed.has(s.kind)) return false;
    seen.add(s.id);
    if(s.kind.startsWith('legacy_')) {
      if(slots.has(s.kind)) return false;
      slots.add(s.kind);
      const flag={legacy_benefits:'show_benefits',legacy_impact:'show_impact',legacy_testimonials:'show_testimonials',legacy_gallery:'show_gallery'}[s.kind];
      if(flag&&flags[flag]===false) return false;
    }
    return true;
  }).sort((a,b)=>(Number.isFinite(a.order)?a.order:100)-(Number.isFinite(b.order)?b.order:100));
}
export function menuList(params, sections) {
  const ids=new Set(sections.map(s=>s.id));
  const seen=new Set();
  return (Array.isArray(params.navigation)?params.navigation:initialMenu).slice(0,16).filter(m=>{
    if(!m||typeof m.id!=='string'||!m.id.trim()||seen.has(m.id)||typeof m.label!=='string'||!m.label.trim()) return false;
    seen.add(m.id);
    return m.kind==='section'?ids.has(m.target_id):m.kind==='chat'||(m.kind==='external'&&safeExternal(m.url));
  }).sort((a,b)=>(Number.isFinite(a.order)?a.order:100)-(Number.isFinite(b.order)?b.order:100));
}
