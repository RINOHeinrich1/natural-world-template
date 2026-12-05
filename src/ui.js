import { IMAGES } from './images.js';
import { initialSections, initialMenu, sectionList, menuList, safeExternal, safeColor, fontValue } from './sections.js';
import { sourceUrl } from './sources.js';
import { renderMessageContents } from './conversation-sources.js';

const fallback = {
  appearance: { color_ink:'#31482b', color_deep:'#334f29', color_sage:'#7f9f6a', color_leaf:'#5e7945', color_cream:'#f1f0df', color_lime:'#dff69a', corner_radius:15, font_body:'original', font_heading:'humanist' },
  header: { brand_name:'WILDLIFE WATCH', brand_note:'Ensemble pour le vivant', cta_label:'Participer', menu_label:'Menu', logo:'', show_cta:true },
  hero: { eyebrow:'LA NATURE NOUS RASSEMBLE', headline:'Protéger la nature, dessiner demain.', lead:'Chaque observation, chaque idée, chaque voix peut faire la différence.', cta_label:'Partager mon expérience', image:'', ribbon_text:'Vos idées peuvent inspirer de vrais changements.', index_text:'01 / POUR LE VIVANT' },
  mission: { eyebrow:'NOTRE CONVICTION', title:'Chaque voix aide la planète à s’épanouir.', description:'À Wildlife Watch, nous croyons que la conservation avance lorsque les communautés s’impliquent, partagent et agissent ensemble.' },
  benefits: [
    { title:'Préserver les habitats', description:'Soutenir les programmes de protection des espèces et des espaces naturels.' },
    { title:'Renforcer les communautés', description:'Faire grandir les initiatives locales et les projets de conservation.' },
    { title:'Multiplier les occasions d’agir', description:'Créer des possibilités d’éducation, de mobilisation et de sensibilisation.' },
  ],
  impact_intro: { eyebrow:'NOTRE IMPACT', title:'Un impact durable, construit ensemble.', description:'De petites actions, de grandes transformations.' },
  metrics: [
    { value:'250+', label:'hectares d’habitats restaurés grâce aux projets communautaires' },
    { value:'5 000', label:'arbres plantés pour soutenir la biodiversité' },
    { value:'90 %', label:'des participants se sentent plus proches de la nature' },
  ],
  testimonials: [
    { name:'Leila, 24 ans', role:'Étudiante', image:'', quote:'Le programme m’a aidée à comprendre comment les petites actions font une vraie différence pour la faune locale.' },
    { name:'CJ, 35 ans', role:'Paysagiste', image:'', quote:'J’ai aimé participer à un projet de restauration et voir directement l’impact de nos efforts.' },
    { name:'Audra, 28 ans', role:'Enseignante', image:'', quote:'Les ateliers m’ont donné des solutions concrètes pour encourager la protection de la nature.' },
  ],
  chat: { eyebrow:'VOTRE VOIX COMPTE', title:'Partagez votre expérience.', description:'Vos idées nous aident à améliorer les programmes de conservation, de biodiversité et d’éducation.', identity_title:'Faisons connaissance', identity_text:'Quelques informations pour commencer notre échange.', chat_title:'La conversation commence ici', chat_intro:'Bonjour ! Qu’aimeriez-vous partager ou découvrir sur nos actions ?', name_label:'Votre nom', email_label:'Votre adresse e-mail', start_label:'Commencer la discussion', input_placeholder:'Écrivez votre message sur la nature…', send_label:'Envoyer', finish_label:'Terminer la conversation', identity_kicker:'ASSISTANT DISPONIBLE', chat_kicker:'CONVERSATION', name_placeholder:'Ex. Alex Martin', email_placeholder:'alex@exemple.com', consent_label:'J’accepte le traitement de mes données', privacy_label:'Consulter la politique de confidentialité', ended_text:'Cette conversation est terminée. Merci pour votre participation.', assistant_initial:'W' },
  footer: { headline:'Construisons un avenir meilleur pour la Terre et tous ses habitants.', tagline:'Votre voix soutient un avenir plus vert.', address:'123 Anywhere St. · Any City', email:'hello@reallygreatsite.com', copyright:'© Wildlife Watch — Un avenir vivant, ensemble.' },
  site_settings: { legal_heading:'Informations légales', legal_intro:'Retrouvez les documents d’information du site.', legal_back_label:'Retour au site', legal_footer_label:'Informations légales' },
  legal_pages: [
    { slug:'confidentialite', title:'Politique de confidentialité', introduction:'Document à rédiger et à faire valider avant publication.', published:false, sections:[{heading:'Traitement des données',content:'Décrivez ici les catégories de données collectées, leurs finalités, les destinataires et les durées de conservation.'}] },
    { slug:'conditions-generales', title:'Conditions générales', introduction:'Document à adapter à votre activité et à faire valider avant publication.', published:false, sections:[{heading:'Conditions du service',content:'Précisez ici les conditions d’utilisation ou de vente applicables à votre organisation.'}] },
    { slug:'mentions-legales', title:'Mentions légales', introduction:'Informations sur l’éditeur et l’hébergeur à renseigner avant publication.', published:false, sections:[{heading:'Identification de l’éditeur',content:'Indiquez ici la dénomination, la forme juridique, les coordonnées et les autres mentions requises.'}] },
    { slug:'cookies', title:'Politique relative aux cookies', introduction:'Document à compléter en fonction des outils réellement utilisés sur le site.', published:false, sections:[{heading:'Cookies et traceurs',content:'Précisez la nature des cookies, leur finalité, leur durée et les éventuels choix proposés aux visiteurs.'}] },
  ],
  section_copy: { benefits_eyebrow:'CE QUE NOUS CHANGEONS', benefits_title:'Ensemble, chaque geste compte.', testimonials_eyebrow:'DES HISTOIRES QUI INSPIRENT', testimonials_title:'Ils font vivre le changement.', gallery_eyebrow:'À DÉCOUVRIR', gallery_title:'Explorez nos ressources.', final_eyebrow:'LE FUTUR SE CONSTRUIT ENSEMBLE', final_cta:'Prendre part à la conversation ↗' },
  floating_chat: {enabled:true,label:'Discuter avec nous'},
  page_sections: initialSections, navigation: initialMenu,
  visuals: { impact_photo:'', final_photo:'', footer_photo:'' },
  sections: { show_benefits:true, show_impact:true, show_testimonials:true, show_gallery:true },
};

export const DEFAULTS = fallback;

const val = (obj, key, fallbackValue) => obj && obj[key] != null ? obj[key] : fallbackValue;
const pick = (params, key) => {
  const def = fallback[key];
  const received = params?.[key];
  if (Array.isArray(def)) return Array.isArray(received) ? received : def;
  return received && typeof received === 'object' && !Array.isArray(received) ? { ...def, ...received } : def;
};
const take = (array, max=6) => Array.isArray(array) ? array.slice(0,max) : [];
const cleanImage = (image, builtin) => safeExternal(image) || builtin;

function symbol(h, type='arrow') {
  return h('span', { class: 'nw-symbol', 'aria-hidden':'true', text:type==='arrow'?'↓':type==='quotes'?'“':'↗' });
}
function wordmark(h, brand, light=false, note='NATURE • COMMUNAUTÉ • AVENIR', logo='') {
  return h('div', { class:'nw-wordmark' + (light?' nw-wordmark-light':'') },
    safeExternal(logo)?h('img',{class:'nw-brand-logo',src:safeExternal(logo),alt:''}):h('span',{class:'nw-mark', 'aria-hidden':'true'},
      h('span',{class:'nw-mark-ring'}),h('span',{class:'nw-mark-tree'})),
    h('div',{class:'nw-wordmark-text'},
      h('strong',{text:brand}),
      h('small',{text:note})));
}
function metricCard(h, m) {
  return h('article',{class:'nw-metric-card'},
    h('strong',{class:'nw-metric-value',text:String(val(m,'value','—'))}),
    h('p',{class:'nw-metric-label',text:String(val(m,'label',''))}));
}
function figure(h, img, alt, cssClass, region) {
  return h('img',{class:cssClass,src:img,alt,loading:'eager',decoding:'async','data-onir-region':region});
}
function renderIdentity(h,ctx,chat,legalPages=[],navigate=()=>{}) {
  const nameInput = h('input',{type:'text',name:'nom',required:'',autocomplete:'name',placeholder:chat.name_placeholder, 'aria-label':chat.name_label});
  const emailInput = h('input',{type:'email',name:'email',required:'',autocomplete:'email',placeholder:chat.email_placeholder, 'aria-label':chat.email_label});
  const consent = h('input',{type:'checkbox',name:'consentement'});
  return h('div',{class:'nw-conversation-content'},
    h('div',{class:'nw-panel-kicker'},h('span',{class:'nw-online-dot'}),'  '+chat.identity_kicker),
    h('h3',{text:chat.identity_title}),
    h('p',{class:'nw-muted',text:chat.identity_text}),
    h('form',{class:'nw-identity-form',onsubmit:(e)=>{
      e.preventDefault();
      if(!nameInput.value.trim() || !emailInput.value.trim()) return;
      if(ctx.consent && !consent.checked) return;
      ctx.actions.submitIdentity({nom:nameInput.value.trim(),email:emailInput.value.trim(),consentement:ctx.consent?consent.checked:false});
    }},
      h('label',{class:'nw-field'},h('span',{text:chat.name_label}),nameInput),
      h('label',{class:'nw-field'},h('span',{text:chat.email_label}),emailInput),
      ctx.consent ? h('label',{class:'nw-consent'},consent,h('span',{},String(ctx.consent.texte||chat.consent_label))):null,
      ctx.consent && safeExternal(ctx.consent.lien) ? h('a',{class:'nw-consent-link',href:safeExternal(ctx.consent.lien),target:'_blank',rel:'noopener noreferrer',text:chat.privacy_label}) :
      legalPages.some(pg=>pg.slug==='confidentialite') ? h('button',{class:'nw-consent-link nw-local-privacy',type:'button',onclick:()=>navigate('confidentialite'),text:chat.privacy_label}) : null,
      h('button',{class:'nw-action-button',type:'submit'},h('span',{text:chat.start_label}),h('span',{text:'↗','aria-hidden':'true'}))));
}
export function renderMessage(h,ctx,m,index) {
  const isAssistant = m.role==='assistant';
  const element=h('div',{class:'nw-chat-message '+(isAssistant?'nw-chat-message-assistant':'nw-chat-message-user'), 'data-message-index':String(index),'data-message-id':String(m.id??index)},
    isAssistant?h('span',{class:'nw-chat-avatar',text:pick(ctx.params,'chat').assistant_initial}):null,
    h('div',{class:'nw-chat-bubble'},renderMessageContents(h,m,ctx.locale)));
  element.__messageSignature=JSON.stringify(m);
  return element;
}
export function renderTyping(h,ctx) {
  return h('div',{class:'nw-chat-message nw-chat-message-assistant nw-chat-typing'},h('span',{class:'nw-chat-avatar',text:pick(ctx.params,'chat').assistant_initial}),h('div',{class:'nw-chat-bubble'},h('span',{class:'nw-typing',text:'●  ●  ●'})));
}
function renderChat(h,ctx,chat,currentContext=()=>ctx) {
  const state = ctx.state||{};
  const ended = state.status==='finalisee';
  const messages=Array.isArray(state.messages)?state.messages:[];
  const input=h('textarea',{rows:'2',maxlength:'4000',placeholder:chat.input_placeholder,'aria-label':'Votre message',disabled:ended?'':null});
  function submit(e){
    if(e) e.preventDefault();
    const text=input.value.trim();
    const latest=currentContext()||ctx;
    if(!text || text.length>4000 || latest.state?.status==='finalisee' || latest.state?.typing || latest.state?.phase!=='chat') return;
    input.value='';
    latest.actions.sendMessage(text);
  }
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();submit();}});
  return h('div',{class:'nw-chat-live'},
    h('div',{class:'nw-chat-head'},
      h('div',{},h('div',{class:'nw-panel-kicker'},h('span',{class:'nw-online-dot'}),'  '+chat.chat_kicker),h('h3',{text:chat.chat_title})),
      !ended?h('button',{class:'nw-close-chat',type:'button',onclick:()=>currentContext().actions.finish(),text:chat.finish_label}):null),
    h('div',{class:'nw-chat-scroll','aria-live':'polite'},
      h('div',{class:'nw-chat-message nw-chat-message-assistant nw-chat-intro'},
        h('span',{class:'nw-chat-avatar',text:chat.assistant_initial}),
        h('div',{class:'nw-chat-bubble'},h('p',{text:chat.chat_intro}))),
      ...messages.map((m,index)=>renderMessage(h,ctx,m,index)),
      state.typing?renderTyping(h,ctx):null,
      ended?h('p',{class:'nw-chat-ended',text:chat.ended_text}):null),
    !ended?h('form',{class:'nw-chat-compose',onsubmit:submit},
      input,h('button',{class:'nw-send-button',type:'submit',disabled:state.typing?'':null,'aria-label':chat.send_label,text:'↗'})):null);
}
function resourcesGallery(h,ctx,copy) {
  const photos=take(ctx.resources?.media?.photos,4).filter(item=>sourceUrl(item?.url,undefined,true));
  const liens=take(ctx.resources?.media?.liens,3).filter(item=>sourceUrl(item?.url,undefined,true));
  if(photos.length===0 && liens.length===0) return null;
  return h('section',{class:'nw-resource-section','data-onir-region':'gallery'},
    h('div',{class:'nw-container'},
      h('div',{class:'nw-resource-heading'},h('div',{},h('p',{class:'nw-overline',text:copy.gallery_eyebrow}),h('h2',{text:copy.gallery_title}))),
      photos.length?h('div',{class:'nw-gallery'},...photos.map(item=>h('button',{class:'nw-gallery-item',type:'button',onclick:()=>ctx.actions.openMedia(sourceUrl(item.url,undefined,true))},figure(h,sourceUrl(item.url,undefined,true),item.libelle||'Ressource photo','nw-gallery-photo'),h('span',{text:item.libelle||'Voir la photo'})))):null,
      liens.length?h('div',{class:'nw-links'},...liens.map(item=>h('button',{class:'nw-link-item',type:'button',onclick:()=>ctx.actions.openMedia(sourceUrl(item.url,undefined,true))},h('span',{text:item.libelle||'Voir la ressource'}),h('span',{text:'↗'})))):null));
}

function renderLegalPage(h, page, settings, header, footer, pages, navigate) {
  const sections=take(page.sections,24).filter(s=>s&&typeof s==='object');
  return h('div',{class:'nw-legal-page','data-onir-region':'legal'},
    h('header',{class:'nw-legal-header'},h('div',{class:'nw-container nw-legal-header-inner'},
      wordmark(h,header.brand_name,true,header.brand_note,header.logo),
      h('button',{class:'nw-legal-back',type:'button',onclick:()=>navigate(null),text:'← '+settings.legal_back_label}))),
    h('article',{class:'nw-legal-article nw-container'},
      h('p',{class:'nw-overline',text:settings.legal_heading}),
      h('p',{class:'nw-legal-context',text:settings.legal_intro}),
      h('h1',{text:String(page.title||'') }),
      h('p',{class:'nw-legal-introduction',text:String(page.introduction||'')}),
      h('div',{class:'nw-legal-content'},...sections.map(section=>h('section',{class:'nw-legal-block'},
        h('h2',{text:String(section.heading||'')}),
        h('p',{text:String(section.content||'')}))))),
    h('footer',{class:'nw-legal-page-footer'},h('div',{class:'nw-container'},
      h('p',{text:footer.copyright}),
      h('nav',{class:'nw-legal-siblings','aria-label':settings.legal_heading},
        ...pages.filter(p=>p.slug!==page.slug).map(p=>h('button',{type:'button',onclick:()=>navigate(p.slug),text:String(p.title)})),
        h('button',{type:'button',onclick:()=>navigate(null),text:settings.legal_back_label})))));
}

function renderStandardSection(h,s,goChat) {
  const kind=s.kind;
  const style=s.custom_style?`--nw-section-bg:${safeColor(s.background,'#f1f0df')};--nw-section-fg:${safeColor(s.foreground,'#31482b')}${s.font_family&&s.font_family!=='inherit'?`;--nw-section-font:${fontValue(s.font_family)}`:''}`:'';
  const image=cleanImage(s.image,null);
  const items=take(s.items,8).filter(x=>x&&typeof x==='object');
  const heading=h('div',{class:'nw-standard-heading'},s.eyebrow?h('p',{class:'nw-overline',text:s.eyebrow}):null,h('h2',{text:s.title||''}),s.description?h('p',{class:'nw-standard-description',text:s.description}):null);
  const action=h('button',{class:'nw-action-button',type:'button',onclick:goChat,text:s.cta_label||'Découvrir le chat'});
  const img=(url,alt)=>url?h('img',{class:'nw-standard-image',src:url,alt:alt||'',loading:'lazy',decoding:'async'}):null;
  let body;
  if(kind==='hero'||kind==='banner')body=h('div',{class:'nw-standard-cover'},img(image,s.title),h('div',{class:'nw-standard-cover-copy'},heading,action));
  else if(kind==='split')body=h('div',{class:'nw-standard-split'},heading,img(image,s.title));
  else if(kind==='text')body=heading;
  else body=h('div',{},heading,h('div',{class:'nw-standard-grid'},...items.map(item=>{
    if(kind==='metrics')return metricCard(h,{value:item.value,label:item.description||item.title});
    if(kind==='quotes')return h('article',{class:'nw-standard-card'},img(cleanImage(item.image,null),item.title),h('p',{text:item.description}),h('strong',{text:item.title}),h('small',{text:item.role}));
    if(kind==='photos')return h('article',{class:'nw-standard-card'},img(cleanImage(item.image,null),item.title),h('strong',{text:item.title}),h('p',{text:item.description}));
    return h('article',{class:'nw-standard-card'},img(cleanImage(item.image,null),item.title),h('h3',{text:item.title}),h('p',{text:item.description}));
  })));
  return h('section',{class:`nw-standard-section nw-standard-${kind}`,style},h('div',{class:'nw-container'},body));
}

/**
 * UI-only renderer: no API calls or credentials. Media uses URLs provided by
 * the Host; conversation actions go through ctx.actions. h is injected by index.js.
 */
export function renderNaturalWorld(ctx,h,hasCapability,options={}) {
  const p=ctx.params||{};
  const a=pick(p,'appearance');
  const header=pick(p,'header');
  const hero=pick(p,'hero');
  const mission=pick(p,'mission');
  const benefits=pick(p,'benefits');
  const impact=pick(p,'impact_intro');
  const metrics=pick(p,'metrics');
  const testimonials=pick(p,'testimonials');
  const chat=pick(p,'chat');
  const footer=pick(p,'footer');
  const visuals=pick(p,'visuals');
  const sections=pick(p,'sections');
  const copy=pick(p,'section_copy');
  const floating=pick(p,'floating_chat');
  const siteSettings=pick(p,'site_settings');
  const legalPages=take(pick(p,'legal_pages'),8)
    .filter(pg=>pg && pg.published===true && /^[a-z][a-z0-9-]{1,49}$/.test(String(pg.slug||'')) && String(pg.title||'').trim());
  const activeLegal=legalPages.find(pg=>pg.slug===options.legalPage)||null;
  const navigate=(slug)=>{if(typeof options.navigate==='function') options.navigate(slug);};

  // A custom element has its own Shadow DOM; use a direct reference instead of global IDs.
  const chatSection=h('section',{class:'nw-conversation-section',id:'nw-conversation','data-onir-region':'chat'},
    h('div',{class:'nw-container nw-conversation-grid'},
      h('div',{class:'nw-conversation-intro'},
        h('p',{class:'nw-overline',text:chat.eyebrow,'data-onir-region':'chat_eyebrow'}),
        h('h2',{text:chat.title,'data-onir-region':'chat_title'}),
        h('p',{text:chat.description,'data-onir-region':'chat_description'}),
        h('div',{class:'nw-small-flower','aria-hidden':'true',text:'✳'})),
      h('div',{class:'nw-conversation-card'},ctx.state?.phase==='chat'?renderChat(h,ctx,chat,options.currentContext||(()=>ctx)):renderIdentity(h,ctx,chat,legalPages,navigate))));
  const goChat=()=>chatSection.scrollIntoView({behavior:'smooth',block:'start'});
  const targets=new Map();
  const goSection=(id)=>targets.get(id)?.scrollIntoView({behavior:'smooth',block:'start'});
  const color=(x,def)=>typeof x==='string'&&/^#[0-9a-fA-F]{6}$/.test(x)?x:def;
  const plan=sectionList(p,sections).filter(s=>s.kind!=='legacy_gallery'||(hasCapability(ctx,'media')&&[...take(ctx.resources?.media?.photos,4),...take(ctx.resources?.media?.liens,3)].some(item=>sourceUrl(item?.url,undefined,true))));
  const overlayHeader=plan[0]?.kind==='legacy_cover';
  const menu=menuList(p,plan);
  const nav=h('nav',{class:'nw-nav',id:'nw-menu','aria-label':'Navigation','data-onir-region':'navigation'},
    ...menu.map(m=>m.kind==='external'?h('a',{class:'nw-nav-link','data-onir-region':`menu:${m.id}`,href:safeExternal(m.url),target:'_blank',rel:'noopener noreferrer',text:m.label,onclick:()=>closeMenu()}):
      h('button',{class:'nw-nav-link','data-onir-region':`menu:${m.id}`,type:'button',text:m.label,onclick:()=>{closeMenu();m.kind==='chat'?goChat():goSection(m.target_id);}})),
    header.show_cta?h('button',{type:'button',onclick:()=>{closeMenu();goChat();},text:header.cta_label}):null);
  const toggle=h('button',{class:'nw-menu-toggle',type:'button','aria-controls':'nw-menu','aria-expanded':'false','aria-label':header.menu_label,text:'☰'});
  function closeMenu(focus=false){nav.classList.remove('nw-menu-open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';if(focus)toggle.focus();}
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('nw-menu-open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
  const headerBar=h('div',{class:'nw-topbar nw-container','data-onir-region':'header',onkeydown:e=>{if(e.key==='Escape')closeMenu(true);}},wordmark(h,header.brand_name,true,header.brand_note,header.logo),menu.length||header.show_cta?toggle:null,nav);
  const legacy={
    legacy_cover:()=>h('div',{class:'nw-cover-slot'},h('header',{class:'nw-hero','data-onir-region':'hero'},
      figure(h,cleanImage(hero.image,IMAGES.hero),'Une main en contact avec un arbre couvert de mousse','nw-hero-image','hero_image'),
      h('div',{class:'nw-hero-shade'}),
      overlayHeader?headerBar:null,
      h('div',{class:'nw-hero-copy nw-container'},
        h('span',{class:'nw-hero-eyebrow',text:hero.eyebrow,'data-onir-region':'hero_eyebrow'}),
        h('h1',{text:hero.headline,'data-onir-region':'hero_title'}),
        h('p',{text:hero.lead,'data-onir-region':'hero_lead'})),
      h('div',{class:'nw-hero-index',text:hero.index_text})),
    h('div',{class:'nw-green-ribbon','data-onir-region':'hero'},
      h('div',{class:'nw-container nw-ribbon-content'},h('p',{text:hero.ribbon_text,'data-onir-region':'hero_ribbon'}),h('button',{type:'button',onclick:goChat},h('span',{text:hero.cta_label,'data-onir-region':'hero_cta'}),h('span',{text:'↗','aria-hidden':'true'}))))),
    legacy_mission:()=>h('section',{class:'nw-mission-section',id:'nw-mission','data-onir-region':'mission'},
      h('div',{class:'nw-container nw-mission-head'},h('div',{},h('p',{class:'nw-overline',text:mission.eyebrow,'data-onir-region':'mission_eyebrow'}),h('h2',{text:mission.title,'data-onir-region':'mission_title'})),h('p',{text:mission.description,'data-onir-region':'mission_description'}))),
    legacy_benefits:()=>h('section',{class:'nw-benefits','data-onir-region':'benefits'},
      h('div',{class:'nw-container nw-benefits-grid'},
        h('div',{class:'nw-benefits-heading'},h('p',{class:'nw-overline',text:copy.benefits_eyebrow}),h('h3',{text:copy.benefits_title})),
        ...take(benefits,3).map((b,i)=>h('article',{class:`nw-benefit nw-benefit-${i+1}`},
          symbol(h),h('h4',{text:String(val(b,'title',''))}),h('p',{text:String(val(b,'description',''))}),h('span',{class:'nw-benefit-count',text:`0${i+1}`}))))),
    legacy_impact:()=>h('section',{class:'nw-impact-section',id:'nw-impact','data-onir-region':'impact'},
      figure(h,cleanImage(visuals.impact_photo,IMAGES.butterfly),'Un papillon noir et rouge sur des fleurs roses','nw-impact-photo','impact_image'),
      h('div',{class:'nw-impact-scrim'}),
      h('div',{class:'nw-container nw-impact-grid'},
        h('div',{class:'nw-impact-copy'},h('p',{class:'nw-overline',text:impact.eyebrow,'data-onir-region':'impact_eyebrow'}),h('h2',{text:impact.title,'data-onir-region':'impact_title'}),h('p',{text:impact.description,'data-onir-region':'impact_description'})),
        h('div',{class:'nw-metric-stack'},...take(metrics,4).map(m=>metricCard(h,m))))),
    legacy_testimonials:()=>h('section',{class:'nw-testimonials-section','data-onir-region':'testimonials'},
      h('div',{class:'nw-container'},
        h('div',{class:'nw-section-top'},h('p',{class:'nw-overline',text:copy.testimonials_eyebrow}),h('h2',{text:copy.testimonials_title})),
        h('div',{class:'nw-testimonials-grid'},...take(testimonials,3).map((t,i)=>h('article',{class:'nw-testimonial'},
          figure(h,cleanImage(t.image,IMAGES[`person_${i+1}`]||IMAGES.person_1),'Portrait de participante ou participant','nw-portrait'),
          h('p',{class:'nw-quote',text:`« ${String(val(t,'quote',''))} »`}),
          h('div',{class:'nw-person'},h('strong',{text:String(val(t,'name',''))}),h('span',{text:String(val(t,'role',''))}))))))),
    legacy_gallery:()=>hasCapability(ctx,'media') ? resourcesGallery(h,ctx,copy) : null,
    legacy_final:()=>h('section',{class:'nw-final-banner','data-onir-region':'final'},
      figure(h,cleanImage(visuals.final_photo,IMAGES.volunteers),'Deux bénévoles entourées de plantes dans un jardin','nw-final-image','final_image'),
      h('div',{class:'nw-final-dark'}),
      h('div',{class:'nw-container nw-final-copy'},h('p',{class:'nw-overline',text:copy.final_eyebrow}),h('h2',{text:footer.headline,'data-onir-region':'final_title'}),h('button',{type:'button',onclick:goChat,text:copy.final_cta}))),
  };
  const content=[];
  let chatInserted=false;
  for(const section of plan) {
    if(!chatInserted&&['legacy_gallery','legacy_final'].includes(section.kind)){content.push(chatSection);chatInserted=true;}
    const child=legacy[section.kind]?legacy[section.kind]():renderStandardSection(h,section,goChat);
    if(!child)continue;
    const wrap=h('div',{class:'nw-section-slot','data-onir-region':`section:${section.id}`},child);
    targets.set(section.id,wrap);content.push(wrap);
  }
  if(!chatInserted)content.push(chatSection);
  const footerNode=h('footer',{class:'nw-footer','data-onir-region':'footer'},
      h('div',{class:'nw-container nw-footer-grid'},
        h('div',{class:'nw-footer-brand'},wordmark(h,header.brand_name,true,header.brand_note,header.logo),h('h3',{text:footer.tagline,'data-onir-region':'footer_tagline'}),h('address',{},h('span',{text:footer.address}),h('a',{href:`mailto:${footer.email}`,text:footer.email})),
          legalPages.length ? h('nav',{class:'nw-footer-legal','aria-label':siteSettings.legal_footer_label},
            h('p',{class:'nw-footer-legal-title',text:siteSettings.legal_footer_label}),
            ...legalPages.map(pg=>h('button',{type:'button',class:'nw-footer-legal-link',onclick:()=>navigate(pg.slug),text:pg.title}))) : null,
          h('small',{text:footer.copyright})),
        figure(h,cleanImage(visuals.footer_photo,IMAGES.insects),'Petits insectes et feuilles sur un chemin forestier','nw-footer-image','footer_image')));
  return h('main',{class:'nw-app',style:[
    `--nw-ink:${color(a.color_ink,'#31482b')}`,
    `--nw-deep:${color(a.color_deep,'#334f29')}`,
    `--nw-sage:${color(a.color_sage,'#7f9f6a')}`,
    `--nw-leaf:${color(a.color_leaf,'#5e7945')}`,
    `--nw-cream:${color(a.color_cream,'#f1f0df')}`,
    `--nw-lime:${color(a.color_lime,'#dff69a')}`,
    `--nw-radius:${Math.max(0,Math.min(40,Number.isFinite(Number(a.corner_radius))?Number(a.corner_radius):15))}px`,
    `--nw-body-font:${fontValue(a.font_body,'Arial, Helvetica, sans-serif')}`,
    `--nw-heading-font:${fontValue(a.font_heading,'Trebuchet MS, Arial, sans-serif')}`,
  ].join(';')},
    activeLegal ? renderLegalPage(h,activeLegal,siteSettings,header,footer,legalPages,navigate) : h('div',{class:'nw-site-home','data-onir-region':'layout'},
      overlayHeader?null:h('header',{class:'nw-standalone-header'},headerBar),content,footerNode,
      floating.enabled&&hasCapability(ctx,'messages')?h('button',{type:'button',class:'nw-floating-chat','data-onir-region':'floating','aria-label':floating.label,onclick:goChat},h('span',{class:'nw-chat-icon','aria-hidden':'true'}),h('span',{text:floating.label})):null));
}
