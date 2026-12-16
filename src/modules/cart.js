import { getProductById } from '../data/products.js';
const key = 'lavalet-cart-v1';
let items = {};
try {
  const saved = JSON.parse(localStorage.getItem(key) || '{}');
  for (const [id, n] of Object.entries(saved || {})) {
    const p = getProductById(id);
    if (p && !p.isLine && Number.isInteger(n) && n > 0) items[id] = Math.min(n, 99);
  }
} catch {}
export const rows = () => Object.entries(items).map(([id, quantity]) => ({ product: getProductById(id), quantity }));
export const count = () => rows().reduce((sum, row) => sum + row.quantity, 0);
export function setQuantity(id, n) {
  const p = getProductById(id);
  if (!p || p.isLine || !Number.isInteger(n)) return;
  if (n <= 0) delete items[id]; else items[id] = Math.min(n, 99);
  try { localStorage.setItem(key, JSON.stringify(items)); } catch {}
  window.dispatchEvent(new Event('lavalet-cart-change'));
}
export function add(id, n = 1) { setQuantity(id, (items[id] || 0) + n); }
export function initCart() {
  const update = () => { document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = String(count())); document.querySelectorAll('[data-open-cart]').forEach(el => el.setAttribute('aria-label', `Mi pedido (${count()})`)); };
  window.addEventListener('lavalet-cart-change', update); update();
}