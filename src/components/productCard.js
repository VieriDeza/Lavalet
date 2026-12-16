import { productTools } from '../modules/customerTools.js';
import { cartActions } from './cartActions.js';
import { productImageUrl } from '../utils/assets.js';
import { h, icon } from '../utils/dom.js';

let uid = 0;

export const productHref = (product) => `#/producto/${encodeURIComponent(product.id)}`;

// Tarjeta reutilizable (inicio, catalogo, relacionados). No muestra precio ni datos pendientes.
// `renderActions(product)` permite anadir despues acciones (carrito, WhatsApp) sin tocar la tarjeta.
export function createProductCard(product, { renderActions } = {}) {
  const nameId = `product-name-${++uid}`;

  const media = h('div', { class: 'product-card__media' });
  const image = h('img', {
    class: 'product-card__image',
    src: productImageUrl(product.image),
    alt: `${product.name}, producto de Lavalet`,
    loading: 'lazy',
    decoding: 'async',
    onError: () => {
      image.remove();
      media.classList.add('is-missing');
    },
  });
  media.append(image);

  const link = h('a', { class: 'product-card__link', href: productHref(product), 'aria-labelledby': nameId },
    media,
    h('div', { class: 'product-card__body' },
      h('p', { class: 'product-card__category' }, product.category),
      h('h3', { class: 'product-card__name', id: nameId }, product.name),
      h('p', {class:'v6-price'}, `${product.isLine?'Desde ':''}S/ ${product.price.toFixed(2)}`),
      h('span', { class: 'product-card__more' }, 'Ver detalle', icon('arrow-right'))
    )
  );

  const article = h('article', { class: 'product-card', 'data-product-id': product.id }, link);
  const actions = (renderActions ?? cartActions)(product);
  if (actions) article.append(actions);
  article.append(productTools(product));
  return article;
}