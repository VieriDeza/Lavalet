import { initCustomerTools } from './modules/customerTools.js';
import { initCartDrawer } from './modules/cartDrawer.js';
import './styles/main.css';
import { siteConfig } from './config/site.js';
import { h } from './utils/dom.js';
import { initCart } from './modules/cart.js';
import { hydrateSiteInfo } from './modules/siteInfo.js';
import { renderIcons } from './modules/icons.js';
import { initHeader } from './modules/header.js';
import { startRouter } from './router.js';

initCustomerTools();
initCart();
initCartDrawer();
hydrateSiteInfo();

const social = document.querySelector('[data-social]');
for (const [label, url] of Object.entries(siteConfig.social)) {
  if (!social || !url?.startsWith('https://')) continue;
  const link=h('a',{href:url,target:'_blank',rel:'noopener noreferrer','aria-label':label});
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','20');svg.setAttribute('height','20');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('fill','currentColor');path.setAttribute('d',({Facebook:'M14 21v-8h3l.5-3H14V8c0-1 .4-2 2-2h2V3h-3c-3 0-5 2-5 5v2H7v3h3v8z',Instagram:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7m5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6m5-3a1 1 0 1 1 0 2 1 1 0 0 1 0-2',TikTok:'M14 2h3c0 3 2 5 5 5v3c-2 0-4-1-5-2v8a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3z'})[label]);svg.append(path);link.append(svg,document.createTextNode(label));social.append(h('li',{},link));
  social.hidden = false;
}
renderIcons(); // iconos estaticos de header y footer
initHeader();

document.querySelector('[data-to-top]')?.addEventListener('click', () => {
  window.scrollTo({ top: 0 }); // respeta scroll-behavior (y prefers-reduced-motion) del CSS
});

startRouter();