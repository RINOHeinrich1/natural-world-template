import { CSS } from './styles.js';
import { renderNaturalWorld } from './ui.js';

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

export class NaturalWorldElement extends HTMLElement {
  #root = this.attachShadow({ mode: 'open' });
  #ctx = null;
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
    const scrollTop = this.scrollTop;
    const oldChat = old?.querySelector('.nw-chat-scroll');
    const chatScroll = oldChat?.scrollTop || 0;
    const activeSlugs = Array.isArray(this.#ctx.params?.legal_pages) ? this.#ctx.params.legal_pages.filter(x=>x?.published).map(x=>x.slug) : [];
    if (this.#legalPage && !activeSlugs.includes(this.#legalPage)) this.#legalPage = null;
    const current = renderNaturalWorld(
      this.#ctx,
      h,
      (ctx, cap) => Array.isArray(ctx.capabilities) && ctx.capabilities.includes(cap),
      { legalPage: this.#legalPage, navigate: (slug) => this.#navigate(slug) }
    );
    if (old) old.replaceWith(current); else this.#root.append(current);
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
