import { DEFAULTS as d } from './ui.js';
import { LEGACY_SECTIONS, STANDARD_SECTIONS, sectionDefaults } from './sections.js';

const item = (key,label,type='string',extra={}) => ({ key,label,type,default:extra.default??'', ...extra });
const textItem=(key,label,maxLength=500)=>item(key,label,'text',{maxLength});
const shortItem=(key,label,maxLength=160)=>item(key,label,'string',{maxLength});
const boolItem=(key,label)=>item(key,label,'boolean',{default:false});
const colorItem=(key,label)=>item(key,label,'color',{default:'#ffffff'});
const selectItem=(key,label,choices,def)=>item(key,label,'select',{default:def,options:choices.map(([value,label])=>({value,label}))});
const fontOptions=[['original','Arial'],['humanist','Trebuchet MS'],['system','Système'],['serif','Georgia'],['mono','Monospace']];
const imgItem=(key,label)=>item(key,label,'image',{default:''});
function group(key,label,def,fields) {
  return {key,label,type:'object',default:def,properties:fields.map(f=>({...f,default:def[f.key]??f.default}))};
}
function collection(key,label,def,fields,maxItems=6) {
  return {key,label,type:'array',default:def,minItems:0,maxItems,items:{type:'object',default:Object.fromEntries(fields.map(f=>[f.key,f.default])),properties:fields.map(f=>({...f,default:def[0]?.[f.key]??f.default}))}};
}

// Fine static regions for the original layout; dynamic section regions use the
// V2 collection item rather than an index or a hardcoded parameter path.
const elementRegions=[
  ['hero_title','hero','Titre de couverture','hero.headline'],['hero_eyebrow','hero','Surtitre de couverture','hero.eyebrow'],['hero_lead','hero','Introduction','hero.lead'],['hero_ribbon','hero','Bandeau','hero.ribbon_text'],['hero_cta','hero','Bouton de couverture','hero.cta_label'],['hero_image','hero','Image de couverture','hero.image'],
  ['mission_title','mission','Titre de mission','mission.title'],['mission_eyebrow','mission','Surtitre de mission','mission.eyebrow'],['mission_description','mission','Texte de mission','mission.description'],
  ['impact_title','impact','Titre impact','impact_intro.title'],['impact_eyebrow','impact','Surtitre impact','impact_intro.eyebrow'],['impact_description','impact','Texte impact','impact_intro.description'],['impact_image','impact','Photo impact','visuals.impact_photo'],
  ['final_title','final','Titre final','footer.headline'],['final_image','final','Photo finale','visuals.final_photo'],['footer_tagline','footer','Signature','footer.tagline'],['footer_image','footer','Photo pied de page','visuals.footer_photo'],
  ['chat_title','chat','Titre conversation','chat.title'],['chat_eyebrow','chat','Surtitre conversation','chat.eyebrow'],['chat_description','chat','Introduction conversation','chat.description'],
];
export const manifest={
  schemaVersion:1,
  kind:'template',
  id:'natural-world',
  name:'Natural World',
  description:'Une expérience nature immersive : page éditoriale, impact, témoignages et conversation ONIR-CMS intégrée.',
  version:'1.2.0',
  publisher:{id:'onirtech',name:'ONIRTECH',trustLevel:'official'},
  compatibility:{hostProtocol:'onirtech.template-host.v1'},
  ui:{mode:'web-component',entry:'./dist/index.js',element:'onirtech-template-natural-world',shadowDom:'open'},
  capabilities:['messages','media','theme'],
  identificationModes:['contact','anonymous'],
  network:[],
  params:[
    group('appearance','Palette et apparence',d.appearance,[
      colorItem('color_ink','Couleur des textes'),colorItem('color_deep','Vert forêt'),colorItem('color_sage','Vert sauge'),
      colorItem('color_leaf','Vert feuillage'),colorItem('color_cream','Fond crème'),colorItem('color_lime','Accent citron'),
      item('corner_radius','Arrondi des cartes','number',{default:15,min:0,max:40}),
      selectItem('font_body','Police des textes',fontOptions,'original'),selectItem('font_heading','Police des titres',fontOptions,'humanist'),
    ]),
    group('header','Marque et navigation',d.header,[shortItem('brand_name','Nom de la marque',80),shortItem('brand_note','Signature de marque',100),shortItem('cta_label','Libellé du bouton',60),shortItem('menu_label','Libellé du menu mobile',60),imgItem('logo','Logo (facultatif)'),boolItem('show_cta','Afficher le bouton d’accès au chat')]),
    group('hero','Couverture immersive',d.hero,[shortItem('eyebrow','Surtitre',90),textItem('headline','Titre principal',240),textItem('lead','Introduction',400),shortItem('cta_label','Appel à action',80),imgItem('image','Photo de couverture (facultatif)'),textItem('ribbon_text','Texte du bandeau',240),shortItem('index_text','Repère de couverture',80)]),
    group('mission','Présentation de la mission',d.mission,[shortItem('eyebrow','Surtitre',90),textItem('title','Titre',200),textItem('description','Description',800)]),
    collection('benefits','Cartes des initiatives',d.benefits,[shortItem('title','Titre',100),textItem('description','Texte',360)],3),
    group('impact_intro','Introduction de l’impact',d.impact_intro,[shortItem('eyebrow','Surtitre',80),textItem('title','Titre',180),textItem('description','Description',360)]),
    collection('metrics','Chiffres clés',d.metrics,[shortItem('value','Valeur',50),textItem('label','Signification',400)],4),
    collection('testimonials','Témoignages',d.testimonials,[shortItem('name','Nom',120),shortItem('role','Fonction',100),imgItem('image','Photo du témoignage'),textItem('quote','Citation',650)],3),
    group('chat','Conversation et identification',d.chat,[
      shortItem('eyebrow','Surtitre',80),textItem('title','Titre de section',150),textItem('description','Description',350),
      shortItem('identity_title','Titre identification',90),textItem('identity_text','Sous-titre identification',180),
      shortItem('chat_title','Titre du chat',90),textItem('chat_intro','Message introductif',500),
      shortItem('name_label','Nom',70),shortItem('email_label','Adresse e-mail',70),
      shortItem('start_label','Bouton démarrer',90),shortItem('input_placeholder','Placeholder message',120),
      shortItem('send_label','Bouton envoyer',70),shortItem('finish_label','Bouton terminer',90),
      shortItem('identity_kicker','Badge identification',80),shortItem('chat_kicker','Badge conversation',80),shortItem('name_placeholder','Exemple de nom',100),shortItem('email_placeholder','Exemple d’adresse e-mail',100),textItem('consent_label','Consentement par défaut',240),shortItem('privacy_label','Libellé de confidentialité',120),textItem('ended_text','Message de fin',240),shortItem('assistant_initial','Initiales de l’assistant',5),
    ]),
    group('footer','Bannière finale et contact',d.footer,[textItem('headline','Titre',240),textItem('tagline','Signature',160),shortItem('address','Adresse',200),shortItem('email','Email',180),shortItem('copyright','Copyright',220)]),
    group('site_settings','Réglages globaux du site',d.site_settings,[
      shortItem('legal_heading','Intitulé des informations légales',100),
      textItem('legal_intro','Description des documents légaux',400),
      shortItem('legal_back_label','Libellé du retour au site',80),
      shortItem('legal_footer_label','Titre du bloc légal en pied de page',100),
    ]),
    {
      key:'legal_pages',label:'Pages légales globales',type:'array',default:d.legal_pages,
      minItems:0,maxItems:8,
      items:{type:'object',default:d.legal_pages[0],properties:[
        shortItem('slug','Identifiant de page (lettres minuscules et tirets)',50),
        shortItem('title','Titre du document',140),
        textItem('introduction','Introduction',1000),
        boolItem('published','Publier et afficher dans le pied de page'),
        {key:'sections',label:'Sections du document',type:'array',default:d.legal_pages[0].sections,
          minItems:0,maxItems:24,
          items:{type:'object',default:d.legal_pages[0].sections[0],properties:[
            shortItem('heading','Titre de section',200),
            textItem('content','Contenu de section',2000),
          ]}},
      ]},
    },
    group('visuals','Photographies des sections',d.visuals,[imgItem('impact_photo','Photo de la section impact'),imgItem('final_photo','Photo de la bannière finale'),imgItem('footer_photo','Photo du pied de page')]),
    group('section_copy','Titres et appels à action des sections d’origine',d.section_copy,Object.keys(d.section_copy).map(k=>textItem(k,({benefits_eyebrow:'Initiatives — surtitre',benefits_title:'Initiatives — titre',testimonials_eyebrow:'Témoignages — surtitre',testimonials_title:'Témoignages — titre',gallery_eyebrow:'Galerie — surtitre',gallery_title:'Galerie — titre',final_eyebrow:'Bannière — surtitre',final_cta:'Bannière — bouton'})[k],240))),
    group('floating_chat','Accès flottant au chat',d.floating_chat,[boolItem('enabled','Afficher le bouton flottant'),shortItem('label','Libellé du bouton',80)]),
    {key:'page_sections',label:'Sections de la page (ordre d’affichage)',type:'array',default:d.page_sections,minItems:0,maxItems:24,
      items:{type:'object',default:sectionDefaults,properties:[
        shortItem('id','Identifiant stable',80),
        selectItem('kind','Modèle de section',[...LEGACY_SECTIONS.map(([k,l])=>[`legacy_${k}`,`${l} — d’origine`]),...STANDARD_SECTIONS],'text'),
        item('order','Position (ordre croissant)','number',{default:100,min:0,max:1000}),shortItem('name','Nom dans l’éditeur',100),shortItem('eyebrow','Surtitre',100),textItem('title','Titre',240),textItem('description','Description',1000),imgItem('image','Image principale'),shortItem('cta_label','Libellé du bouton chat',80),
        collection('items','Cartes / chiffres / témoignages / photos',[],[shortItem('title','Titre ou nom',120),textItem('description','Description ou citation',650),imgItem('image','Image'),shortItem('value','Chiffre clé',50),shortItem('role','Fonction',100)],8),
        boolItem('custom_style','Personnaliser les couleurs et la police'),colorItem('background','Arrière-plan'),colorItem('foreground','Texte'),selectItem('font_family','Police locale',[['inherit','Héritée'],...fontOptions],'inherit'),
      ].map(f=>({...f,default:sectionDefaults[f.key]??f.default}))}},
    {key:'navigation',label:'Éléments du menu',type:'array',default:d.navigation,minItems:0,maxItems:16,
      items:{type:'object',default:{id:'',label:'Nouvelle entrée',order:100,kind:'section',target_id:'',url:''},properties:[shortItem('id','Identifiant stable',80),{...shortItem('label','Libellé',80),default:'Nouvelle entrée'},item('order','Position (ordre croissant)','number',{default:100,min:0,max:1000}),selectItem('kind','Destination',[['section','Section de la page'],['chat','Conversation'],['external','URL externe']],'section'),shortItem('target_id','Section cible',80),shortItem('url','URL externe (https://)',1000)]}},
    group('sections','Sections facultatives (compatibilité)',d.sections,[boolItem('show_benefits','Afficher initiatives'),boolItem('show_impact','Afficher impact'),boolItem('show_testimonials','Afficher témoignages'),boolItem('show_gallery','Afficher galerie du chatbot')]),
  ],
  editor: {
    version: 2,
    regions: [
      { id: 'layout', label: 'Composition de la page' },
      { id: 'header', label: 'En-tête' },
      { id: 'navigation', label: 'Menu', parent:'header' },
      { id: 'floating', label: 'Accès flottant au chat' },
      { id: 'hero', label: 'Couverture' },
      { id: 'mission', label: 'Mission' },
      { id: 'benefits', label: 'Initiatives' },
      { id: 'impact', label: 'Impact' },
      { id: 'testimonials', label: 'Témoignages' },
      { id: 'chat', label: 'Conversation' },
      { id: 'gallery', label: 'Galerie' },
      { id: 'final', label: 'Bannière finale' },
      { id: 'footer', label: 'Pied de page' },
      { id: 'legal', label: 'Pages légales' },
      ...elementRegions.map(([id,parent,label])=>({id,parent,label})),
    ],
    bindings: [
      { param: 'appearance', regions: ['header','hero','mission','benefits','impact','testimonials','chat','gallery','final','footer','legal'], category: 'appearance' },
      { param: 'header', regions: ['header','footer','legal'], category: 'content' },
      { param: 'page_sections', regions: ['layout'], category: 'content' },
      { param: 'navigation', regions: ['navigation','header'], category: 'action' },
      { param: 'floating_chat', regions: ['floating'], category: 'action' },
      ...[['benefits_eyebrow','benefits'],['benefits_title','benefits'],['testimonials_eyebrow','testimonials'],['testimonials_title','testimonials'],['gallery_eyebrow','gallery'],['gallery_title','gallery'],['final_eyebrow','final'],['final_cta','final']].map(([key,region])=>({param:`section_copy.${key}`,regions:[region],category:'content'})),
      { param: 'hero', regions: ['hero'], category: 'content' },
      { param: 'mission', regions: ['mission'], category: 'content' },
      { param: 'benefits', regions: ['benefits'], category: 'content' },
      { param: 'impact_intro', regions: ['impact'], category: 'content' },
      { param: 'metrics', regions: ['impact'], category: 'content' },
      { param: 'testimonials', regions: ['testimonials'], category: 'content' },
      { param: 'chat', regions: ['chat'], category: 'content' },
      { param: 'footer', regions: ['footer'], category: 'content' },
      { param: 'footer.headline', regions: ['final'], category: 'content' },
      { param: 'visuals.impact_photo', regions: ['impact'], category: 'content' },
      { param: 'visuals.final_photo', regions: ['final'], category: 'content' },
      { param: 'visuals.footer_photo', regions: ['footer'], category: 'content' },
      { param: 'sections.show_benefits', regions: ['benefits'], category: 'action' },
      { param: 'sections.show_impact', regions: ['impact'], category: 'action' },
      { param: 'sections.show_testimonials', regions: ['testimonials'], category: 'action' },
      { param: 'sections.show_gallery', regions: ['gallery'], category: 'action' },
      { param: 'site_settings', regions: ['legal'], category: 'content' },
      { param: 'legal_pages', regions: ['legal'], category: 'content' },
      ...elementRegions.map(([id,parent,label,param])=>({param,regions:[id],category:'content'})),
    ],
    collections:[
      {param:'page_sections',label:'Sections de la page',itemKey:'id',itemLabel:'name',itemKind:'kind',labelFallback:['title','kind','id']},
      {param:'navigation',label:'Navigation',itemKey:'id',itemLabel:'label',itemKind:'kind',labelFallback:['id']},
    ],
    dynamicRegions:[{idPattern:'section:{id}',collection:'page_sections',keyField:'id'},{idPattern:'menu:{id}',collection:'navigation',keyField:'id'}],
    references:[{from:'navigation',field:'target_id',targets:{section:'page_sections'},discriminator:'kind',targetKey:'id',optional:true,onDelete:'clear'}],
    fields:[
      ...['eyebrow','title','description','custom_style'].map(field=>({param:'page_sections',field,visibleWhen:{field:'kind',in:STANDARD_SECTIONS.map(([k])=>k)}})),
      {param:'page_sections',field:'image',visibleWhen:{field:'kind',in:['hero','banner','split']}},
      {param:'page_sections',field:'cta_label',visibleWhen:{field:'kind',in:['hero','banner']}},
      {param:'page_sections',field:'items',visibleWhen:{field:'kind',in:['cards','metrics','quotes','photos']}},
      ...['background','foreground','font_family'].map(field=>({param:'page_sections',field,visibleWhen:{field:'custom_style',equals:true}})),
      {param:'navigation',field:'target_id',visibleWhen:{field:'kind',equals:'section'}},
      {param:'navigation',field:'url',visibleWhen:{field:'kind',equals:'external'}},
    ],
    groups:[
      {param:'page_sections',id:'content',label:'Contenu',fields:['name','kind','order','eyebrow','title','description','image','items','cta_label']},
      {param:'page_sections',id:'style',label:'Apparence',fields:['custom_style','background','foreground','font_family'],collapsedByDefault:true},
      {param:'appearance',id:'colors',label:'Couleurs',fields:['color_ink','color_deep','color_sage','color_leaf','color_cream','color_lime']},
      {param:'appearance',id:'typography',label:'Typographie',fields:['font_body','font_heading','corner_radius']},
    ],
  },
};
