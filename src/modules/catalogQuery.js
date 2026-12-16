import { products, CATEGORIES } from '../data/products.js';
import { normalizeText } from '../utils/text.js';

const searchIndex = new Map(products.map((product) => [product.id, normalizeText(product.name)]));

export function isValidCategory(categoryId) {
  return typeof categoryId === 'string' && Object.hasOwn(CATEGORIES, categoryId);
}

export function getCategoryList() {
  return Object.entries(CATEGORIES)
    .map(([id, label]) => ({ id, label, count: products.filter((p) => p.categoryId === id).length }))
    .filter((category) => category.count > 0);
}

// Busqueda por nombre (todas las palabras deben coincidir) y filtro opcional de categoria.
export function filterProducts({ query = '', categoryId = '' } = {}) {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean);
  return products.filter((product) => {
    if (categoryId && product.categoryId !== categoryId) return false;
    const haystack = searchIndex.get(product.id) ?? '';
    return terms.every((term) => haystack.includes(term));
  });
}
