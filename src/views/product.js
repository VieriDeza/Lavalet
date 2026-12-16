import { productTools } from '../modules/customerTools.js';
import { cartActions } from '../components/cartActions.js';
import { getProductById, products } from '../data/products.js';
import { createProductCard } from '../components/productCard.js';
import { renderIcons } from '../modules/icons.js';
import { productImageUrl } from '../utils/assets.js';
import { h, icon } from '../utils/dom.js';
import { mount as mountNotFound } from './notFound.js';

// Solo se muestran los atributos con valor confirmado (distinto de null).
const ATTRIBUTES = [
  ['price', 'Precio referencial por unidad'],
  ['boxPrice', 'Caja de 12 (referencial)'],
  ['presentation', 'Presentaci\u00F3n'],
  ['volume', 'Volumen'],
  ['availability', 'Disponibilidad'],
  ['variety', 'Variedad'],
  ['flavorProfile', 'Perfil de sabor'],
  ['abv', 'Grado alcoh\u00F3lico'],
  ['pairing', 'Maridaje'],
];

const hasValue = (value) => value !== null && value !== undefined && String(value).trim() !== '';

export function mount(root, route) {
  const product = getProductById(route.id);
  if (!product) {
    return mountNotFound(root, {
      title: 'Producto no encontrado',
      text: 'El producto solicitado no existe en el cat\u00E1logo.',
      href: '#/catalogo',
      label: 'Ver el cat\u00E1logo',
    });
  }

  const media = h('figure', { class: 'detail__media' });
  const image = h('img', {
    class: 'detail__image',
    src: productImageUrl(product.image),
    alt: `${product.name}, producto de Lavalet`,
    decoding: 'async',
    fetchpriority: 'high',
    onError: () => {
      image.remove();
      media.classList.add('is-missing');
    },
  });
  media.append(image);

  const specs = ATTRIBUTES.filter(([key]) => hasValue(product[key]));
  const specList = specs.length
    ? h('dl', { class: 'detail__specs' },
        specs.map(([key, label]) => h('div', {}, h('dt', {}, label), h('dd', {}, ['price','boxPrice'].includes(key) ? `S/ ${product[key].toFixed(2)}` : String(product[key])))))
    : null;

  const info = h('div', { class: 'detail__info' },
    h('a', { class: 'eyebrow detail__category', href: `#/catalogo?cat=${encodeURIComponent(product.categoryId)}` }, product.category),
    h('h1', { class: 'detail__title' }, product.name),
    product.isLine ? h('p', { class: 'detail__tag' }, 'L\u00EDnea de productos') : null,
    hasValue(product.description) ? h('p', { class: 'detail__description' }, String(product.description)) : null,
    specList,
    productTools(product),
    // Punto de enganche para el futuro carrito / consulta por WhatsApp.
    h('div', { class: 'detail__actions', 'data-product-actions': product.id }, cartActions(product, true))
  );

  const detail = h('section', { class: 'detail view-enter' },
    h('div', { class: 'container' },
      h('a', { class: 'detail__back', href: '#/catalogo' }, icon('arrow-left'), 'Volver al cat\u00E1logo'),
      h('div', { class: 'detail__grid' }, media, info)
    )
  );

  const others = products.filter((item) => item.id !== product.id);
  const related = [
    ...others.filter((item) => item.categoryId === product.categoryId),
    ...others.filter((item) => item.categoryId !== product.categoryId),
  ].slice(0, 4);

  const relatedSection = h('section', { class: 'section section--dark related', 'aria-labelledby': 'related-title' },
    h('div', { class: 'container' },
      h('div', { class: 'section__head' },
        h('div', {}, h('h2', { class: 'section__title', id: 'related-title' }, 'Tambi\u00E9n te puede interesar'))
      ),
      h('div', { class: 'product-grid' }, related.map((item) => createProductCard(item))),
      h('div', { class: 'section__cta' },
        h('a', { class: 'btn btn--primary', href: '#/catalogo' }, 'Explorar cat\u00E1logo completo', icon('arrow-right'))
      )
    )
  );

  root.append(detail, relatedSection);
  renderIcons(root);
  return { title: product.name, destroy() {} };
}