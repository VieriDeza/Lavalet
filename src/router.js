import { initViewAnimations } from './modules/animations.js';
import * as cart from './views/cart.js';
import * as home from './views/home.js';
import * as catalog from './views/catalog.js';
import * as product from './views/product.js';
import * as notFound from './views/notFound.js';

const DEFAULT_TITLE = 'Lavalet | Cascas, La Libertad';
const SECTIONS = new Set(['lavalet', 'productos', 'experiencia']);
const views = { home, catalog, product, cart, notFound };

let current = null;
let stopAnimations = null;
let firstRender = true;
let saveTimer = 0;

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return '';
  }
}

// Rutas: #/  #/?seccion=lavalet  #/catalogo?q=&cat=  #/producto/:id
export function parseRoute(hash = window.location.hash) {
  const raw = hash.replace(/^#/, '');
  const queryIndex = raw.indexOf('?');
  const path = queryIndex === -1 ? raw : raw.slice(0, queryIndex);
  const params = new URLSearchParams(queryIndex === -1 ? '' : raw.slice(queryIndex + 1));
  const segments = path.split('/').filter(Boolean).map(safeDecode);

  if (segments.length === 0) return { name: 'home', params };
  if (segments[0] === 'carrito' && segments.length === 1) return { name: 'cart', params };
  if (segments[0] === 'catalogo' && segments.length === 1) return { name: 'catalog', params };
  if (segments[0] === 'producto' && segments.length === 2 && segments[1]) {
    return { name: 'product', id: segments[1], params };
  }
  return { name: 'notFound', params };
}

function sectionOf(route) {
  const id = route.name === 'home' ? route.params.get('seccion') : null;
  return id && SECTIONS.has(id) ? document.getElementById(id) : null;
}

function scrollToRoute(route, { instant = false } = {}) {
  const behavior = instant ? 'instant' : 'auto'; // 'auto' respeta scroll-behavior del CSS
  const target = sectionOf(route);
  if (target) target.scrollIntoView({ block: 'start', behavior });
  else window.scrollTo({ top: 0, behavior });
}

function setActiveNav(route) {
  const key = route.name === 'home' ? (sectionOf(route) ? '' : 'home') : route.name === 'notFound' ? '' : route.name === 'cart' ? 'cart' : 'catalog';
  document.querySelectorAll('[data-nav-key]').forEach((element) => {
    if (element.dataset.navKey === key) element.setAttribute('aria-current', 'page');
    else element.removeAttribute('aria-current');
  });
}

function render() {
  window.clearTimeout(saveTimer);
  const main = document.getElementById('contenido');
  if (!main) return;

  const route = parseRoute();
  const savedY = Number.isFinite(window.history.state?.y) ? window.history.state.y : null;

  stopAnimations?.();
  stopAnimations = null;
  current?.destroy?.();
  current = null;
  main.replaceChildren();
  document.body.dataset.view = route.name === 'home' ? 'home' : 'page';

  try {
    current = views[route.name].mount(main, route);
  } catch (error) {
    console.error(error);
    main.replaceChildren();
    current = views.notFound.mount(main, {
      title: 'No se pudo cargar la p\u00E1gina',
      text: 'Ocurri\u00F3 un error inesperado. Intenta nuevamente.',
    });
  }

  document.title = current?.title ? `${current.title} | Lavalet` : DEFAULT_TITLE;
  setActiveNav(route);

  if (savedY !== null) {
    window.scrollTo({ top: savedY, behavior: 'instant' });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (sectionOf(route)) scrollToRoute(route, { instant: firstRender });
  }

  const intro = firstRender && route.name === 'home' && savedY === null && !sectionOf(route);
  stopAnimations = initViewAnimations(main, { intro });

  if (!firstRender) main.focus({ preventScroll: true });
  firstRender = false;
}

// Guarda la posicion de scroll en history.state para restaurarla con atras/adelante.
function rememberScroll() {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    try {
      window.history.replaceState({ ...(window.history.state ?? {}), y: window.scrollY }, '');
    } catch {
      /* sin efecto */
    }
  }, 150);
}

function onDocumentClick(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  if (target.closest('.skip-link')) {
    event.preventDefault();
    document.getElementById('contenido')?.focus();
    return;
  }

  const link = target.closest('a[href^="#/"]');
  if (!link) return;
  const href = link.getAttribute('href');
  // Mismo hash: no hay hashchange, asi que se resuelve el desplazamiento aqui.
  if ((window.location.hash || '#/') === href) {
    event.preventDefault();
    scrollToRoute(parseRoute(href));
  }
}

export function startRouter() {
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', render);
  window.addEventListener('popstate', () => window.clearTimeout(saveTimer));
  window.addEventListener('scroll', rememberScroll, { passive: true });
  document.addEventListener('click', onDocumentClick);
  render();
}