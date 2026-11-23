import { DEFAULTS as d } from './ui.js';

const item = (key,label,type='string',extra={}) => ({ key,label,type,default:extra.default??'', ...extra });
const textItem=(key,label,maxLength=500)=>item(key,label,'text',{maxLength});
const shortItem=(key,label,maxLength=160)=>item(key,label,'string',{maxLength});
const boolItem=(key,label)=>item(key,label,'boolean',{default:false});
const colorItem=(key,label)=>item(key,label,'color',{default:'#ffffff'});
const imgItem=(key,label)=>item(key,label,'image',{default:''});
function group(key,label,def,fields) {
  return {key,label,type:'object',default:def,properties:fields.map(f=>({...f,default:def[f.key]??f.default}))};
}
function collection(key,label,def,fields,maxItems=6) {
  return {key,label,type:'array',default:def,minItems:0,maxItems,items:{type:'object',default:Object.fromEntries(fields.map(f=>[f.key,f.default])),properties:fields.map(f=>({...f,default:def[0]?.[f.key]??f.default}))}};
}

export const manifest={
  schemaVersion:1,
  kind:'template',
  id:'natural-world',
  name:'Natural World',
  description:'Une expérience nature immersive : page éditoriale, impact, témoignages et conversation ONIR-CMS intégrée.',
  version:'1.1.0',
  publisher:{id:'onirtech',name:'ONIRTECH',trustLevel:'official'},
  compatibility:{hostProtocol:'onirtech.template-host.v1'},
  ui:{mode:'web-component',entry:'./dist/index.js',element:'onirtech-template-natural-world',shadowDom:'open'},
  capabilities:['messages','media','theme'],
  network:[],
  params:[
    group('appearance','Palette et apparence',d.appearance,[
      colorItem('color_ink','Couleur des textes'),colorItem('color_deep','Vert forêt'),colorItem('color_sage','Vert sauge'),
      colorItem('color_leaf','Vert feuillage'),colorItem('color_cream','Fond crème'),colorItem('color_lime','Accent citron'),
      item('corner_radius','Arrondi des cartes','number',{default:15,min:0,max:40}),
    ]),
    group('header','Marque et navigation',d.header,[shortItem('brand_name','Nom de la marque',80),shortItem('brand_note','Signature de marque',100),shortItem('cta_label','Libellé du bouton',60)]),
    group('hero','Couverture immersive',d.hero,[shortItem('eyebrow','Surtitre',90),textItem('headline','Titre principal',240),textItem('lead','Introduction',400),shortItem('cta_label','Appel à action',80),imgItem('image','Photo de couverture (facultatif)')]),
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
    group('sections','Sections facultatives',d.sections,[boolItem('show_benefits','Afficher initiatives'),boolItem('show_impact','Afficher impact'),boolItem('show_testimonials','Afficher témoignages'),boolItem('show_gallery','Afficher galerie du chatbot')]),
  ],
  editor: {
    version: 1,
    regions: [
      { id: 'header', label: 'En-tête' },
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
    ],
    bindings: [
      { param: 'appearance', regions: ['header','hero','mission','benefits','impact','testimonials','chat','gallery','final','footer','legal'], category: 'appearance' },
      { param: 'header', regions: ['header'], category: 'content' },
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
    ],
  },
};
