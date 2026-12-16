import { getFeaturedProducts } from '../data/products.js';
import { createProductCard } from '../components/productCard.js';

export function renderFeaturedProducts(container = document.querySelector('[data-featured-products]')) {
  if (!container) return;
  const items = getFeaturedProducts();

  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Los productos destacados estar\u00E1n disponibles pr\u00F3ximamente.';
    container.replaceChildren(empty);
    return;
  }
  container.replaceChildren(...items.map(createProductCard));
}
