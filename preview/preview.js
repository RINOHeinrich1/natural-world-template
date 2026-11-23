import { renderNaturalWorld } from '../src/ui.js';
import { CSS } from '../src/styles.js';
import { DEFAULTS } from '../src/ui.js';

const style=document.createElement('style');style.textContent=CSS;document.head.append(style);
const root=document.getElementById('app');
const pause=(n)=>new Promise(resolve=>setTimeout(resolve,n));
let seq=0;
let legalPage=null;
const ctx={
  params:DEFAULTS,brand:{name:'Wildlife Watch',logoUrl:null},locale:'fr',capabilities:['messages','media','theme'],
  consent:{texte:'J’accepte le traitement de mes informations dans le cadre de cet échange.',lien:'https://example.org/confidentialite'},
  resources:{media:{photos:[],liens:[]},modelForm:null},
  state:{phase:'identity',messages:[],typing:false,status:'en_cours'},
  actions:{
    async submitIdentity(payload){if(!payload.nom||!payload.email)return;ctx.state.phase='chat';redraw();},
    async sendMessage(text){if(ctx.state.typing)return;ctx.state.messages.push({id:`m${++seq}`,role:'user',content:text,medias:[]});ctx.state.typing=true;redraw();await pause(450);ctx.state.typing=false;ctx.state.messages.push({id:`m${++seq}`,role:'assistant',content:'Merci pour votre message. Votre contribution compte pour la protection du vivant. Que souhaiteriez-vous approfondir ?',medias:[]});redraw();},
    async finish(){ctx.state.status='finalisee';redraw();},
    openMedia(url){if(/^https?:\/\//.test(url))window.open(url,'_blank','noopener,noreferrer');},
  },
};
function h(tag,props={},...children){
  const el=document.createElement(tag);
  Object.entries(props||{}).forEach(([key,value])=>{
    if(value==null||value===false)return;
    if(key==='text'){el.textContent=String(value);return;}
    if(key.startsWith('on')&&typeof value==='function'){el.addEventListener(key.slice(2),value);return;}
    if(key==='class'){el.className=value;return;}
    if(key==='disabled'||key==='required'){if(value!==false)el.setAttribute(key,'');return;}
    if(key==='style'){el.setAttribute('style',String(value));return;}
    el.setAttribute(key,String(value));
  });
  function append(v){if(v==null||v===false)return;if(Array.isArray(v))return v.forEach(append);el.append(v instanceof Node ? v : document.createTextNode(String(v)));}
  children.forEach(append);return el;
}
function redraw(){root.replaceChildren(renderNaturalWorld(ctx,h,(context,cap)=>context.capabilities.includes(cap),{legalPage,navigate:slug=>{legalPage=slug;redraw();window.scrollTo(0,0);}}));}
redraw();
document.getElementById('reset').addEventListener('click',()=>location.reload());
