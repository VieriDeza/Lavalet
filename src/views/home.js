import { assetUrl } from '../utils/assets.js';
import { renderFeaturedProducts } from '../modules/featuredProducts.js';
import { whatsappUrl } from '../utils/whatsapp.js';
import { renderIcons } from '../modules/icons.js';

export function mount(root) {
  const template = document.getElementById('tpl-home');
  if (!(template instanceof HTMLTemplateElement)) throw new Error('No se encontr\u00F3 la plantilla de inicio.');

  root.append(template.content.cloneNode(true));
  root.querySelectorAll('[data-asset]').forEach((element) => {
    element.src = assetUrl(element.dataset.asset);
  });
  root.querySelectorAll('[data-poster]').forEach(el => { el.poster = assetUrl(el.dataset.poster); });
  const pauseOthers = event => { if (event.target instanceof HTMLVideoElement) root.querySelectorAll('video').forEach(v => { if (v !== event.target) v.pause(); }); };
  root.addEventListener('play', pauseOthers, true);
  root.querySelectorAll('[data-whatsapp]').forEach(el => { el.href = whatsappUrl(el.dataset.whatsapp); });
  renderFeaturedProducts(root.querySelector('[data-featured-products]'));
  renderIcons(root);
  return { title: null, destroy() { root.removeEventListener('play', pauseOthers, true); root.querySelectorAll('video').forEach(v => v.pause()); } };
}
