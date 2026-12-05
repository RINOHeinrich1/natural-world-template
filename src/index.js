import { CSS } from './styles.js';
import { renderNaturalWorld, renderMessage, renderTyping } from './ui.js';

const ELEMENT = 'onirtech-template-natural-world';

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value == null || value === false) continue;
    if (key === 'text') { el.textContent = String(value); continue; }
    if (key.startsWith('on') && typeof value === 'function') { el.addEventListener(key.slice(2), value); continue; }
    if (key === 'class') { el.className = value; continue; }
    if (key === 'disabled' || key === 'required') { el.setAttribute(key, ''); continue; }
    el.setAttribute(key, String(value));
  }
  const add = (item) => {
    if (item == null || item === false) return;
    if (Array.isArray(item)) { item.forEach(add); return; }
    el.append(item instanceof Node ? item : document.createTextNode(String(item)));
  };
  children.forEach(add);
  return el;
}

// Message-only changes update the existing chat, rather than re-creating the
// whole page and its form/media. This is intentionally local to one conversation.
function chatContextSignature(ctx) {
  const {messages,typing,...state}=ctx.state||{};
  return JSON.stringify([ctx.params,ctx.theme,ctx.locale,ctx.brand,ctx.link,ctx.capabilities,ctx.resources,ctx.consent,ctx.editor,state]);
}
function syncSourceCards(oldRoot,newRoot) {
  const oldCards=new Map(Array.from(oldRoot.children).map(node=>[node.__key,node]));
  let position=oldRoot.firstElementChild;
  for(const next of Array.from(newRoot.children)) {
    const old=oldCards.get(next.__key);
    let node=next;
    if(old&&old.__signature===next.__signature) {node=old;oldCards.delete(next.__key);}
    if(node!==position)oldRoot.insertBefore(node,position);
    position=node.nextElementSibling;
  }
  for(const node of oldCards.values())node.remove();
}
function syncChat(root,ctx) {
  const list=root.querySelector('.nw-chat-scroll');
  if(!list)return false;
  const messages=Array.isArray(ctx.state?.messages)?ctx.state.messages:[];
  const oldMessages=new Map(Array.from(list.querySelectorAll('[data-message-id]')).map(node=>[node.dataset.messageId,node]));
  // Message ids are stable in the Host contract. A defensive fallback handles
  // malformed/legacy mocks without confusing two distinct messages.
  const ids=messages.map((m,index)=>String(m.id??index));
  if(new Set(ids).size!==ids.length)return false;
  const nearBottom=list.scrollHeight-list.scrollTop-list.clientHeight<48;
  let position=list.querySelector('.nw-chat-intro')?.nextElementSibling||null;
  messages.forEach((m,index)=>{
    const id=ids[index];
    let node=oldMessages.get(id);
    if(node&&node.__messageSignature!==JSON.stringify(m)) {
      const fresh=renderMessage(h,ctx,m,index);
      if(node.className===fresh.className) {
        const base=node.querySelector('.nw-message-base'),nextBase=fresh.querySelector('.nw-message-base');
        if(base.__signature!==nextBase.__signature)base.replaceWith(nextBase);
        syncSourceCards(node.querySelector('.nw-message-sources'),fresh.querySelector('.nw-message-sources'));
        node.__messageSignature=fresh.__messageSignature;
      } else {
        if(position===node)position=node.nextElementSibling;
        node.remove();node=fresh;
      }
    }
    if(!node)node=renderMessage(h,ctx,m,index);
    node.dataset.messageIndex=String(index);
    oldMessages.delete(id);
    if(node!==position)list.insertBefore(node,position);
    position=node.nextElementSibling;
  });
  for(const node of oldMessages.values())node.remove();
  const typing=list.querySelector('.nw-chat-typing');
  if(ctx.state?.typing&&!typing)list.append(renderTyping(h,ctx));
  else if(!ctx.state?.typing&&typing)typing.remove();
  const send=root.querySelector('.nw-send-button');
  if(send)send.disabled=Boolean(ctx.state?.typing);
  if(nearBottom)list.scrollTop=list.scrollHeight;
  return true;
}

export class NaturalWorldElement extends HTMLElement {
  #root = this.attachShadow({ mode: 'open' });
  #ctx = null;
  #renderedConversationId;
  #renderedPhase;
  #renderedSignature = null;
  #legalPage = null;
  #observer = null;
  #resizeRaf = null;
  #lastResize = 0;
  #scrollRaf = null;
  #onWindowResize = () => {
    if (this.classList.contains('nw-scroll-frame')) this.#sizeScrollFrame();
    else this.#scheduleScrollCheck();
  };

  set onirtechContext(context) { this.#ctx = context; this.#render(); }
  get onirtechContext() { return this.#ctx; }

  connectedCallback() {
    window.addEventListener('resize', this.#onWindowResize, {passive:true});
    // A true iframe has an independently sized viewport. In page/web-component mode,
    // the template must detect a clipped or non-scrollable host before opting in.
    if (window.parent !== window) this.classList.add('nw-scroll-frame');
    this.#render();
    this.#scheduleScrollCheck();
  }
  disconnectedCallback() {
    window.removeEventListener('resize', this.#onWindowResize);
    this.#observer?.disconnect();
    this.#renderedSignature=null;
    if (this.#resizeRaf != null) cancelAnimationFrame(this.#resizeRaf);
    if (this.#scrollRaf != null) cancelAnimationFrame(this.#scrollRaf);
    this.#resizeRaf = null;
    this.#scrollRaf = null;
  }
  #navigate(slug) {
    this.#legalPage = slug || null;
    this.#render();
    this.scrollTop = 0;
    this.#root.querySelector('.nw-app')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  #scheduleScrollCheck() {
    if (!this.isConnected || this.#scrollRaf != null) return;
    this.#scrollRaf = requestAnimationFrame(() => {
      this.#scrollRaf = null;
      if (this.classList.contains('nw-scroll-frame')) {
        this.#sizeScrollFrame();
      } else if (this.#needsInternalScroll()) {
        this.classList.add('nw-scroll-frame');
        this.#sizeScrollFrame();
      }
    });
  }
  #needsInternalScroll() {
    const content = this.#root.querySelector('.nw-app');
    if (!content) return false;
    const viewHeight = window.visualViewport?.height || window.innerHeight;
    const fullHeight = content.scrollHeight;
    if (fullHeight <= viewHeight + 40) return false;
    // Prefer the normal page/host scroll when it works. An overflow: auto parent
    // with scrollable contents is a valid scroll owner, unlike a clipped parent.
    let parent = this.parentElement;
    while (parent && parent !== document.body && parent !== document.documentElement) {
      const overflow = getComputedStyle(parent).overflowY;
      if ((overflow === 'auto' || overflow === 'scroll') && parent.scrollHeight > parent.clientHeight + 8) return false;
      if ((overflow === 'hidden' || overflow === 'clip') && parent.clientHeight < fullHeight - 40) return true;
      parent = parent.parentElement;
    }
    const body = document.body;
    const html = document.documentElement;
    const isLocked = node => node && ['hidden', 'clip'].includes(getComputedStyle(node).overflowY);
    if (isLocked(body) || isLocked(html)) return true;
    const page = document.scrollingElement || html;
    return page.scrollHeight <= page.clientHeight + 8;
  }
  #sizeScrollFrame() {
    const viewHeight = window.visualViewport?.height || window.innerHeight;
    const top = this.getBoundingClientRect().top;
    let available = viewHeight - Math.max(0, top);
    for (let parent = this.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
      const css = getComputedStyle(parent);
      if (css.overflowY === 'hidden' || css.overflowY === 'clip') {
        const parentBottom = parent.getBoundingClientRect().bottom;
        if (parentBottom > top) available = Math.min(available, parentBottom - Math.max(top, 0));
      }
    }
    this.style.setProperty('--nw-viewport-height', `${Math.round(Math.max(280, available))}px`);
  }
  #notifyResize() {
    if (!this.isConnected || this.#resizeRaf != null) return;
    this.#resizeRaf = requestAnimationFrame(() => {
      this.#resizeRaf = null;
      const height = Math.ceil(this.#root.querySelector('.nw-app')?.scrollHeight || 0);
      if (height && Math.abs(height - this.#lastResize) > 2 && typeof this.#ctx?.actions?.resize === 'function') {
        this.#lastResize = height;
        this.#ctx.actions.resize(height);
      }
    });
  }
  #render() {
    if (!this.#ctx) return;
    if (!this.#root.querySelector('style[data-natural-world]')) {
      const style = document.createElement('style');
      style.setAttribute('data-natural-world', '');
      style.textContent = CSS;
      this.#root.append(style);
    }
    const old = this.#root.querySelector('.nw-app');
    const signature=chatContextSignature(this.#ctx);
    const sameConversation=this.#renderedConversationId===this.#ctx.state?.activeConversationId;
    if(old && !this.#legalPage && sameConversation && this.#ctx.state?.phase==='chat' && this.#renderedSignature===signature && syncChat(old,this.#ctx)) {
      this.#renderedConversationId=this.#ctx.state?.activeConversationId;
      this.#renderedPhase=this.#ctx.state?.phase;
      this.#notifyResize();
      return;
    }
    const samePhase=this.#renderedPhase===this.#ctx.state?.phase;
    const draft=sameConversation&&samePhase?old?.querySelector('.nw-chat-compose textarea')?.value:null;
    const identity=sameConversation&&samePhase?Array.from(old?.querySelectorAll('.nw-identity-form input')||[]).map(input=>({name:input.name,value:input.value,checked:input.checked})):[];
    const scrollTop = this.scrollTop;
    const oldChat = old?.querySelector('.nw-chat-scroll');
    const chatScroll = sameConversation?(oldChat?.scrollTop || 0):0;
    const activeSlugs = Array.isArray(this.#ctx.params?.legal_pages) ? this.#ctx.params.legal_pages.filter(x=>x?.published).map(x=>x.slug) : [];
    if (this.#legalPage && !activeSlugs.includes(this.#legalPage)) this.#legalPage = null;
    const current = renderNaturalWorld(
      this.#ctx,
      h,
      (ctx, cap) => Array.isArray(ctx.capabilities) && ctx.capabilities.includes(cap),
      { legalPage: this.#legalPage, navigate: (slug) => this.#navigate(slug), currentContext:()=>this.#ctx }
    );
    if (old) old.replaceWith(current); else this.#root.append(current);
    this.#renderedConversationId=this.#ctx.state?.activeConversationId;
    this.#renderedPhase=this.#ctx.state?.phase;
    this.#renderedSignature=signature;
    const compose=current.querySelector('.nw-chat-compose textarea');
    if(compose&&draft!=null)compose.value=draft;
    for(const input of current.querySelectorAll('.nw-identity-form input')) {
      const previous=identity.find(entry=>entry.name===input.name);
      if(previous){if(input.type==='checkbox')input.checked=previous.checked;else input.value=previous.value;}
    }
    this.scrollTop = scrollTop;
    const nextChat = current.querySelector('.nw-chat-scroll');
    if (nextChat) nextChat.scrollTop = chatScroll;
    if ('ResizeObserver' in window) {
      this.#observer?.disconnect();
      this.#observer = new ResizeObserver(() => { this.#notifyResize(); this.#scheduleScrollCheck(); });
      this.#observer.observe(current);
    }
    this.#notifyResize();
    this.#scheduleScrollCheck();
  }
}

if (!customElements.get(ELEMENT)) customElements.define(ELEMENT, NaturalWorldElement);
