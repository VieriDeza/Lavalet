import { h } from '../utils/dom.js';
import { whatsappUrl } from '../utils/whatsapp.js';
import { add, rows } from '../modules/cart.js';
export function cartActions(product, detail = false) {
  if (product.isLine) return detail
    ? h('a', {class:'cart-add', href:whatsappUrl(`Hola, quisiera consultar por las variantes de ${product.name}.`), target:'_blank', rel:'noopener noreferrer'}, 'Consultar variantes por WhatsApp')
    : h('p', {class:'cart-note'}, 'Consulta las variantes de esta colección con Lavalet.');
  const quantity = h('input', {type:'number', min:1, max:99, value:1, 'aria-label':'Cantidad de botellas'});
  const status = h('span', {role:'status', class:'cart-note'});
  const button = h('button', {type:'button', class:'cart-add', onClick:()=>{
    const n = detail ? Number(quantity.value) : 1;
    const previous = rows().find(r=>r.product.id===product.id)?.quantity || 0;
    if (!Number.isInteger(n)||n<1||previous+n>99) {status.textContent='Máximo 99 botellas por producto.'; return;}
    add(product.id,n); status.textContent='Añadido a tu selección.';
    window.dispatchEvent(new CustomEvent('lavalet-cart-added',{detail:product.name}));
  }}, detail?'Añadir a mi selección →':'Añadir +');
  return h('div',{class:'cart-actions'}, detail?h('p',{class:'cart-note'},'Precio referencial; disponibilidad por confirmar.'):null, detail?h('div',{class:'quantity-group'},h('span',{},'Cantidad de botellas'),h('div',{class:'quantity-control'},h('button',{type:'button','aria-label':'Reducir cantidad',onClick:()=>quantity.value=Math.max(1,Number(quantity.value)||1)-((Number(quantity.value)||1)>1?1:0)},'−'),quantity,h('button',{type:'button','aria-label':'Aumentar cantidad',onClick:()=>quantity.value=Math.min(99,(Number(quantity.value)||1)+1)},'+'))):null,button,status);
}