import { h, icon } from '../utils/dom.js';
import { rows,count,setQuantity } from './cart.js';
import { renderIcons } from './icons.js';
import { productImageUrl } from '../utils/assets.js';
export function initCartDrawer(){
 const list=h('div',{class:'drawer-list'}), title=h('h2',{},'Tu selección'), note=h('p',{role:'status',class:'drawer-note'});
 const panel=h('dialog',{class:'premium-drawer','aria-label':'Tu selección'});
 const go=h('a',{class:'cart-add',href:'#/carrito',onClick:()=>panel.close()},'Continuar con mi pedido →');
 const close=h('button',{type:'button',class:'premium-close','aria-label':'Cerrar carrito',onClick:()=>panel.close()});
 panel.append(close,h('p',{class:'premium-kicker'},'COLECCIÓN LAVALET'),title,note,list,go,h('button',{type:'button',class:'premium-secondary',onClick:()=>panel.close()},'Seguir explorando'));
 document.body.append(panel);
 function refresh(){
 const focus=document.activeElement?.dataset.drawerFocus;
 title.textContent=`Tu selección (${count()})`; go.textContent=`Continuar · S/ ${rows().reduce((s,r)=>s+r.quantity*r.product.price,0).toFixed(2)} →`;
 list.replaceChildren(...rows().map(({product,quantity})=>{
 const control=(label,key,action,disabled=false)=>h('button',{type:'button','aria-label':label+' '+product.name,'data-drawer-focus':product.id+key,onClick:action,disabled},key==='minus'?'−':'+');
 return h('div',{class:'drawer-item'},h('img',{src:productImageUrl(product.image),alt:product.name}),h('div',{class:'drawer-item-info'},h('strong',{},product.name),h('div',{class:'premium-controls'},h('div',{class:'premium-step'},control('Reducir','minus',()=>setQuantity(product.id,quantity-1),quantity===1),h('span',{},String(quantity)),control('Aumentar','plus',()=>setQuantity(product.id,quantity+1),quantity===99)),h('button',{type:'button',class:'premium-remove','data-drawer-focus':product.id+'remove','aria-label':'Eliminar '+product.name,onClick:()=>{note.textContent=product.name+' eliminado.';setQuantity(product.id,0);}},icon('trash-2')))));}));
 renderIcons(list);if(!count())list.append(h('p',{},'Tu selección está vacía.'));
 go.hidden=!count();
 if(focus&&panel.open)([...list.querySelectorAll('[data-drawer-focus]')].find(x=>x.dataset.drawerFocus===focus&&!x.disabled)||list.querySelector('button:not(:disabled)')||close).focus();
 }
 function open(){refresh();if(!panel.open)panel.showModal();}
 document.querySelectorAll('[data-open-cart]').forEach(el=>{el.setAttribute('aria-haspopup','dialog');el.addEventListener('click',e=>{e.preventDefault();const toggle=document.querySelector('[data-nav-toggle]');if(toggle?.getAttribute('aria-expanded')==='true')toggle.click();note.textContent='';open();});});
 window.addEventListener('lavalet-cart-change',refresh);
 window.addEventListener('lavalet-cart-added',e=>{note.textContent=e.detail+' añadido a tu selección.';open();});
 window.addEventListener('hashchange',()=>{if(panel.open)panel.close();});
 refresh();
}
