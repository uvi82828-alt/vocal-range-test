declare global {
  interface Window {
    clarity?: (...args: string[]) => void;
  }
}

import { track } from './shipsite-events';

export function trackEvent(name: string, props: Record<string, string | number | boolean> = {}) {
  track(name, props);
}

/** Install the single-page selling-funnel observer. It only reports marked prompts
 * when they become visible; checkout completion is exclusively a verified server event. */
export function installShipsiteFunnel(track: typeof trackEvent) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return { events: [] as Array<{name:string;props:Record<string,string|number|boolean>;at:string}>, disconnect() {} };
  const state = { events: [] as Array<{name:string;props:Record<string,string|number|boolean>;at:string}> };
  const ref = Math.random().toString(16).slice(2, 18).padEnd(16, '0').slice(0, 16);
  const shown = new WeakSet<Element>();
  const own = (el: Element) => {
    const out: Record<string,string|number|boolean> = {};
    for (const [attr,key] of [['data-shipsite-moment','moment'],['data-shipsite-offer','offer_id'],['data-shipsite-variant','variant']] as const) {
      const value=el.getAttribute(attr); if(value && value.length<=80) out[key]=value;
    }
    return out;
  };
  const report=(el:Element) => {
    const wall=el.closest('[data-shipsite-paywall]');
    const props={...(wall ? own(wall):{}),...own(el),ref};
    state.events.push({name:'paywall_shown',props,at:new Date().toISOString()});
    try { track('paywall_shown',props); } catch { /* analytics must not interrupt free use */ }
  };
  const scan=()=>document.querySelectorAll('[data-shipsite-paywall]').forEach(el=>{
    const rect=el.getBoundingClientRect(), style=getComputedStyle(el);
    const visible=rect.width>0&&rect.height>0&&style.display!=='none'&&style.visibility!=='hidden'&&Number(style.opacity||1)>0&&!el.closest('[hidden],[aria-hidden="true"]');
    if(visible&&!shown.has(el)){shown.add(el);report(el);} else if(!visible) shown.delete(el);
  });
  let pending=false;
  const later=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;scan();});};
  const observer=new MutationObserver(later);
  observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','style','open','data-state','aria-hidden']});
  document.addEventListener('transitionend',later,true); document.addEventListener('animationend',later,true); window.addEventListener('load',later); scan();
  const click = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const checkout = target.closest('[data-shipsite-checkout]');
    if (checkout) {
      const attrs: Record<string, string | number | boolean> = { ref };
      const offer = checkout.getAttribute('data-shipsite-offer');
      const tier = checkout.getAttribute('data-product');
      if (offer) attrs.offer_id = offer;
      if (tier) attrs.tier_id = tier;
      try { track('checkout_open', attrs); } catch { /* tracking cannot block checkout */ }
    }
    const login = target.closest('[data-shipsite-google-login]');
    if (login && login instanceof HTMLAnchorElement) {
      try { track('login_request', { ref, method: 'google' }); } catch { /* tracking cannot block sign-in */ }
    }
    const cta = target.closest('[data-shipsite-cta]');
    if (!cta) return;
    const attrs = ['moment', 'offer', 'variant'] as const;
    const props: Record<string, string | number | boolean> = { ref };
    for (const key of attrs) {
      const value = cta.getAttribute(`data-shipsite-${key}`) || cta.closest('[data-shipsite-paywall]')?.getAttribute(`data-shipsite-${key}`);
      if (value) props[key === 'offer' ? 'offer_id' : key] = value;
    }
    try { track('cta_click', props); } catch { /* analytics must not interrupt free use */ }
  };
  document.addEventListener('click', click, true);
  return { ...state, disconnect() {
    observer.disconnect();
    document.removeEventListener('click', click, true);
    document.removeEventListener('transitionend', later, true);
    document.removeEventListener('animationend', later, true);
    window.removeEventListener('load', later);
  }};
}
