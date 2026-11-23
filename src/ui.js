import { IMAGES } from './images.js';

const fallback = {
  appearance: { color_ink:'#31482b', color_deep:'#334f29', color_sage:'#7f9f6a', color_leaf:'#5e7945', color_cream:'#f1f0df', color_lime:'#dff69a', corner_radius:15 },
  header: { brand_name:'WILDLIFE WATCH', brand_note:'Ensemble pour le vivant', cta_label:'Participer' },
  hero: { eyebrow:'LA NATURE NOUS RASSEMBLE', headline:'Protéger la nature, dessiner demain.', lead:'Chaque observation, chaque idée, chaque voix peut faire la différence.', cta_label:'Partager mon expérience', image:'' },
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
  chat: { eyebrow:'VOTRE VOIX COMPTE', title:'Partagez votre expérience.', description:'Vos idées nous aident à améliorer les programmes de conservation, de biodiversité et d’éducation.', identity_title:'Faisons connaissance', identity_text:'Quelques informations pour commencer notre échange.', chat_title:'La conversation commence ici', chat_intro:'Bonjour ! Qu’aimeriez-vous partager ou découvrir sur nos actions ?', name_label:'Votre nom', email_label:'Votre adresse e-mail', start_label:'Commencer la discussion', input_placeholder:'Écrivez votre message sur la nature…', send_label:'Envoyer', finish_label:'Terminer la conversation' },
  footer: { headline:'Construisons un avenir meilleur pour la Terre et tous ses habitants.', tagline:'Votre voix soutient un avenir plus vert.', address:'123 Anywhere St. · Any City', email:'hello@reallygreatsite.com', copyright:'© Wildlife Watch — Un avenir vivant, ensemble.' },
  site_settings: { legal_heading:'Informations légales', legal_intro:'Retrouvez les documents d’information du site.', legal_back_label:'Retour au site', legal_footer_label:'Informations légales' },
  legal_pages: [
    { slug:'confidentialite', title:'Politique de confidentialité', introduction:'Document à rédiger et à faire valider avant publication.', published:false, sections:[{heading:'Traitement des données',content:'Décrivez ici les catégories de données collectées, leurs finalités, les destinataires et les durées de conservation.'}] },
    { slug:'conditions-generales', title:'Conditions générales', introduction:'Document à adapter à votre activité et à faire valider avant publication.', published:false, sections:[{heading:'Conditions du service',content:'Précisez ici les conditions d’utilisation ou de vente applicables à votre organisation.'}] },
    { slug:'mentions-legales', title:'Mentions légales', introduction:'Informations sur l’éditeur et l’hébergeur à renseigner avant publication.', published:false, sections:[{heading:'Identification de l’éditeur',content:'Indiquez ici la dénomination, la forme juridique, les coordonnées et les autres mentions requises.'}] },
    { slug:'cookies', title:'Politique relative aux cookies', introduction:'Document à compléter en fonction des outils réellement utilisés sur le site.', published:false, sections:[{heading:'Cookies et traceurs',content:'Précisez la nature des cookies, leur finalité, leur durée et les éventuels choix proposés aux visiteurs.'}] },
  ],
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
const cleanImage = (image, builtin) => typeof image === 'string' && /^https?:\/\//i.test(image) ? image : builtin;

function symbol(h, type='arrow') {
  return h('span', { class: 'nw-symbol', 'aria-hidden':'true', text:type==='arrow'?'↓':type==='quotes'?'“':'↗' });
}
function wordmark(h, brand, light=false, note='NATURE • COMMUNAUTÉ • AVENIR') {
  return h('div', { class:'nw-wordmark' + (light?' nw-wordmark-light':'') },
    h('span',{class:'nw-mark', 'aria-hidden':'true'},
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
function figure(h, img, alt, cssClass) {
  return h('img',{class:cssClass,src:img,alt,loading:'eager',decoding:'async'});
}
function renderIdentity(h,ctx,chat,legalPages=[],navigate=()=>{}) {
  const nameInput = h('input',{type:'text',name:'nom',required:'',autocomplete:'name',placeholder:'Ex. Alex Martin', 'aria-label':chat.name_label});
  const emailInput = h('input',{type:'email',name:'email',required:'',autocomplete:'email',placeholder:'alex@exemple.com', 'aria-label':chat.email_label});
  const consent = h('input',{type:'checkbox',name:'consentement'});
  return h('div',{class:'nw-conversation-content'},
    h('div',{class:'nw-panel-kicker'},h('span',{class:'nw-online-dot'}),'  ASSISTANT DISPONIBLE'),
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
      ctx.consent ? h('label',{class:'nw-consent'},consent,h('span',{},String(ctx.consent.texte||'J’accepte le traitement de mes données'))):null,
      ctx.consent && ctx.consent.lien ? h('a',{class:'nw-consent-link',href:String(ctx.consent.lien),target:'_blank',rel:'noopener noreferrer',text:'Consulter la politique de confidentialité'}) :
      legalPages.some(pg=>pg.slug==='confidentialite') ? h('button',{class:'nw-consent-link nw-local-privacy',type:'button',onclick:()=>navigate('confidentialite'),text:'Consulter la politique de confidentialité'}) : null,
      h('button',{class:'nw-action-button',type:'submit'},h('span',{text:chat.start_label}),h('span',{text:'↗','aria-hidden':'true'}))));
}
function renderMessage(h,ctx,m,index) {
  const isAssistant = m.role==='assistant';
  const att = take(Array.isArray(m.medias)?m.medias:[],5).filter(item=>item && /^https?:\/\//.test(item.url||''));
  return h('div',{class:'nw-chat-message '+(isAssistant?'nw-chat-message-assistant':'nw-chat-message-user'), 'data-message-index':String(index)},
    isAssistant?h('span',{class:'nw-chat-avatar',text:'W'}):null,
    h('div',{class:'nw-chat-bubble'},
      h('p',{text:String(m.content||'')}),
      att.length ? h('div',{class:'nw-attachments'},...att.map(item=>item.type==='photo' ?
        h('button',{class:'nw-media-button',type:'button',onclick:()=>ctx.actions.openMedia(item.url)},
           figure(h,item.url,item.libelle||'Photographie associée','nw-response-img')) :
        h('button',{class:'nw-media-link',type:'button',onclick:()=>ctx.actions.openMedia(item.url),text:item.libelle||'Ouvrir la ressource'}))) :null));
}
function renderChat(h,ctx,chat) {
  const state = ctx.state||{};
  const ended = state.status==='finalisee';
  const messages=Array.isArray(state.messages)?state.messages:[];
  const input=h('textarea',{rows:'2',maxlength:'4000',placeholder:chat.input_placeholder,'aria-label':'Votre message',disabled:ended?'':null});
  function submit(e){
    if(e) e.preventDefault();
    const text=input.value.trim();
    if(!text || text.length>4000 || ended || state.typing) return;
    ctx.actions.sendMessage(text);
    input.value='';
  }
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();submit();}});
  return h('div',{class:'nw-chat-live'},
    h('div',{class:'nw-chat-head'},
      h('div',{},h('div',{class:'nw-panel-kicker'},h('span',{class:'nw-online-dot'}),'  CONVERSATION'),h('h3',{text:chat.chat_title})),
      !ended?h('button',{class:'nw-close-chat',type:'button',onclick:()=>ctx.actions.finish(),text:chat.finish_label}):null),
    h('div',{class:'nw-chat-scroll','aria-live':'polite'},
      h('div',{class:'nw-chat-message nw-chat-message-assistant'},
        h('span',{class:'nw-chat-avatar',text:'W'}),
        h('div',{class:'nw-chat-bubble'},h('p',{text:chat.chat_intro}))),
      ...messages.map((m,index)=>renderMessage(h,ctx,m,index)),
      state.typing?h('div',{class:'nw-chat-message nw-chat-message-assistant'},h('span',{class:'nw-chat-avatar',text:'W'}),h('div',{class:'nw-chat-bubble'},h('span',{class:'nw-typing',text:'●  ●  ●'}))):null,
      ended?h('p',{class:'nw-chat-ended',text:'Cette conversation est terminée. Merci pour votre participation.'}):null),
    !ended?h('form',{class:'nw-chat-compose',onsubmit:submit},
      input,h('button',{class:'nw-send-button',type:'submit',disabled:state.typing?'':null,'aria-label':chat.send_label,text:'↗'})):null);
}
function resourcesGallery(h,ctx) {
  const photos=take(ctx.resources?.media?.photos,4);
  const liens=take(ctx.resources?.media?.liens,3);
  if(photos.length===0 && liens.length===0) return null;
  return h('section',{class:'nw-resource-section','data-onir-region':'gallery'},
    h('div',{class:'nw-container'},
      h('div',{class:'nw-resource-heading'},h('div',{},h('p',{class:'nw-overline',text:'À DÉCOUVRIR'}),h('h2',{text:'Explorez nos ressources.'}))),
      photos.length?h('div',{class:'nw-gallery'},...photos.map(item=>h('button',{class:'nw-gallery-item',type:'button',onclick:()=>ctx.actions.openMedia(item.url)},figure(h,item.url,item.libelle||'Ressource photo','nw-gallery-photo'),h('span',{text:item.libelle||'Voir la photo'})))):null,
      liens.length?h('div',{class:'nw-links'},...liens.map(item=>h('button',{class:'nw-link-item',type:'button',onclick:()=>ctx.actions.openMedia(item.url)},h('span',{text:item.libelle||'Voir la ressource'}),h('span',{text:'↗'})))):null));
}

function renderLegalPage(h, page, settings, header, footer, pages, navigate) {
  const sections=take(page.sections,24).filter(s=>s&&typeof s==='object');
  return h('div',{class:'nw-legal-page','data-onir-region':'legal'},
    h('header',{class:'nw-legal-header'},h('div',{class:'nw-container nw-legal-header-inner'},
      wordmark(h,header.brand_name,true,header.brand_note),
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

/**
 * UI-only renderer: no fetch, no API, no token. Host side effects exclusively via ctx.actions.
 * `h` and `hasCapability` are injected by @onirtech/template-sdk in src/index.js.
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
  const siteSettings=pick(p,'site_settings');
  const legalPages=take(pick(p,'legal_pages'),8)
    .filter(pg=>pg && pg.published===true && /^[a-z][a-z0-9-]{1,49}$/.test(String(pg.slug||'')) && String(pg.title||'').trim());
  const activeLegal=legalPages.find(pg=>pg.slug===options.legalPage)||null;
  const navigate=(slug)=>{if(typeof options.navigate==='function') options.navigate(slug);};

  // A custom element has its own Shadow DOM; use a direct reference instead of global IDs.
  const chatSection=h('section',{class:'nw-conversation-section',id:'nw-conversation','data-onir-region':'chat'},
    h('div',{class:'nw-container nw-conversation-grid'},
      h('div',{class:'nw-conversation-intro'},
        h('p',{class:'nw-overline',text:chat.eyebrow}),
        h('h2',{text:chat.title}),
        h('p',{text:chat.description}),
        h('div',{class:'nw-small-flower','aria-hidden':'true',text:'✳'})),
      h('div',{class:'nw-conversation-card'},ctx.state?.phase==='chat'?renderChat(h,ctx,chat):renderIdentity(h,ctx,chat,legalPages,navigate))));
  const goChat=()=>chatSection.scrollIntoView({behavior:'smooth',block:'start'});
  const goSection=(id)=>chatSection.getRootNode()?.querySelector(`#${id}`)?.scrollIntoView({behavior:'smooth',block:'start'});
  const color=(x,def)=>typeof x==='string'&&/^#[0-9a-fA-F]{6}$/.test(x)?x:def;
  return h('main',{class:'nw-app',style:[
    `--nw-ink:${color(a.color_ink,'#31482b')}`,
    `--nw-deep:${color(a.color_deep,'#334f29')}`,
    `--nw-sage:${color(a.color_sage,'#7f9f6a')}`,
    `--nw-leaf:${color(a.color_leaf,'#5e7945')}`,
    `--nw-cream:${color(a.color_cream,'#f1f0df')}`,
    `--nw-lime:${color(a.color_lime,'#dff69a')}`,
    `--nw-radius:${Math.max(0,Math.min(40,Number(a.corner_radius)||15))}px`,
  ].join(';')},
    activeLegal ? renderLegalPage(h,activeLegal,siteSettings,header,footer,legalPages,navigate) : h('div',{class:'nw-site-home'},
    h('header',{class:'nw-hero','data-onir-region':'hero'},
      figure(h,cleanImage(hero.image,IMAGES.hero),'Une main en contact avec un arbre couvert de mousse','nw-hero-image'),
      h('div',{class:'nw-hero-shade'}),
      h('div',{class:'nw-topbar nw-container','data-onir-region':'header'},
        wordmark(h,header.brand_name,true,header.brand_note),
        h('nav',{class:'nw-nav','aria-label':'Navigation'},
          h('button',{class:'nw-nav-link',type:'button',onclick:()=>goSection('nw-mission'),text:'Notre mission'}),
          h('button',{class:'nw-nav-link',type:'button',onclick:()=>goSection('nw-impact'),text:'Notre impact'}),
          h('button',{type:'button',onclick:goChat,text:header.cta_label}))),
      h('div',{class:'nw-hero-copy nw-container'},
        h('span',{class:'nw-hero-eyebrow',text:hero.eyebrow}),
        h('h1',{text:hero.headline}),
        h('p',{text:hero.lead})),
      h('div',{class:'nw-hero-index',text:'01 / POUR LE VIVANT'})),
    h('div',{class:'nw-green-ribbon','data-onir-region':'hero'},
      h('div',{class:'nw-container nw-ribbon-content'},h('p',{text:'Vos idées peuvent inspirer de vrais changements.'}),h('button',{type:'button',onclick:goChat},h('span',{text:hero.cta_label}),h('span',{text:'↗','aria-hidden':'true'})))),
    h('section',{class:'nw-mission-section',id:'nw-mission','data-onir-region':'mission'},
      h('div',{class:'nw-container nw-mission-head'},h('div',{},h('p',{class:'nw-overline',text:mission.eyebrow}),h('h2',{text:mission.title})),h('p',{text:mission.description}))),
    sections.show_benefits?h('section',{class:'nw-benefits','data-onir-region':'benefits'},
      h('div',{class:'nw-container nw-benefits-grid'},
        h('div',{class:'nw-benefits-heading'},h('p',{class:'nw-overline',text:'CE QUE NOUS CHANGEONS'}),h('h3',{text:'Ensemble, chaque geste compte.'})),
        ...take(benefits,3).map((b,i)=>h('article',{class:`nw-benefit nw-benefit-${i+1}`},
          symbol(h),h('h4',{text:String(val(b,'title',''))}),h('p',{text:String(val(b,'description',''))}),h('span',{class:'nw-benefit-count',text:`0${i+1}`}))))) :null,
    sections.show_impact?h('section',{class:'nw-impact-section',id:'nw-impact','data-onir-region':'impact'},
      figure(h,cleanImage(visuals.impact_photo,IMAGES.butterfly),'Un papillon noir et rouge sur des fleurs roses','nw-impact-photo'),
      h('div',{class:'nw-impact-scrim'}),
      h('div',{class:'nw-container nw-impact-grid'},
        h('div',{class:'nw-impact-copy'},h('p',{class:'nw-overline',text:impact.eyebrow}),h('h2',{text:impact.title}),h('p',{text:impact.description})),
        h('div',{class:'nw-metric-stack'},...take(metrics,4).map(m=>metricCard(h,m))))) :null,
    sections.show_testimonials?h('section',{class:'nw-testimonials-section','data-onir-region':'testimonials'},
      h('div',{class:'nw-container'},
        h('div',{class:'nw-section-top'},h('p',{class:'nw-overline',text:'DES HISTOIRES QUI INSPIRENT'}),h('h2',{text:'Ils font vivre le changement.'})),
        h('div',{class:'nw-testimonials-grid'},...take(testimonials,3).map((t,i)=>h('article',{class:'nw-testimonial'},
          figure(h,cleanImage(t.image,IMAGES[`person_${i+1}`]||IMAGES.person_1),'Portrait de participante ou participant','nw-portrait'),
          h('p',{class:'nw-quote',text:`« ${String(val(t,'quote',''))} »`}),
          h('div',{class:'nw-person'},h('strong',{text:String(val(t,'name',''))}),h('span',{text:String(val(t,'role',''))}))))))) :null,
    chatSection,
    sections.show_gallery && hasCapability(ctx,'media') ? resourcesGallery(h,ctx) : null,
    h('section',{class:'nw-final-banner','data-onir-region':'final'},
      figure(h,cleanImage(visuals.final_photo,IMAGES.volunteers),'Deux bénévoles entourées de plantes dans un jardin','nw-final-image'),
      h('div',{class:'nw-final-dark'}),
      h('div',{class:'nw-container nw-final-copy'},h('p',{class:'nw-overline',text:'LE FUTUR SE CONSTRUIT ENSEMBLE'}),h('h2',{text:footer.headline}),h('button',{type:'button',onclick:goChat,text:'Prendre part à la conversation ↗'}))),
    h('footer',{class:'nw-footer','data-onir-region':'footer'},
      h('div',{class:'nw-container nw-footer-grid'},
        h('div',{class:'nw-footer-brand'},wordmark(h,header.brand_name,true,header.brand_note),h('h3',{text:footer.tagline}),h('address',{},h('span',{text:footer.address}),h('a',{href:`mailto:${footer.email}`,text:footer.email})),
          legalPages.length ? h('nav',{class:'nw-footer-legal','aria-label':siteSettings.legal_footer_label},
            h('p',{class:'nw-footer-legal-title',text:siteSettings.legal_footer_label}),
            ...legalPages.map(pg=>h('button',{type:'button',class:'nw-footer-legal-link',onclick:()=>navigate(pg.slug),text:pg.title}))) : null,
          h('small',{text:footer.copyright})),
        figure(h,cleanImage(visuals.footer_photo,IMAGES.insects),'Petits insectes et feuilles sur un chemin forestier','nw-footer-image')))));
}
