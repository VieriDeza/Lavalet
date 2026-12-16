import { products } from '../data/products.js';
import { createProductCard } from '../components/productCard.js';
import { filterProducts, getCategoryList, isValidCategory } from '../modules/catalogQuery.js';
import { renderIcons } from '../modules/icons.js';
import { h, icon } from '../utils/dom.js';

const TOTAL = products.length;

export function mount(root, route) {
  const requestedCategory = route.params.get('cat');
  const state = {
    query: (route.params.get('q') ?? '').slice(0, 80),
    categoryId: isValidCategory(requestedCategory) ? requestedCategory : '',
  };

  const input = h('input', {
    class: 'search__input',
    id: 'catalog-search',
    type: 'search',
    placeholder: 'Nombre del producto',
    autocomplete: 'off',
    spellcheck: 'false',
    maxlength: '80',
    value: state.query,
    onInput: () => {
      state.query = input.value;
      update();
    },
  });

  const chips = [{ id: '', label: 'Todos', count: TOTAL }, ...getCategoryList()].map((category) => ({
    id: category.id,
    el: h('button', {
      type: 'button',
      class: 'chip',
      'aria-pressed': 'false',
      onClick: () => {
        state.categoryId = category.id;
        update();
      },
    }, category.label, h('span', { class: 'chip__count', 'aria-hidden': 'true' }, String(category.count))),
  }));

  const status = h('p', { class: 'catalog__status', role: 'status', 'aria-live': 'polite' });
  const grid = h('div', { class: 'product-grid catalog__grid' });
  const empty = h('div', { class: 'catalog__empty', hidden: true },
    h('h2', {}, 'Sin resultados'),
    h('p', {}, 'No hay productos que coincidan. Prueba con otro nombre o elige otra categor\u00EDa.'),
    h('button', { type: 'button', class: 'btn btn--primary', onClick: reset }, 'Ver todos los productos')
  );

  const section = h('section', { class: 'catalog view-enter', 'aria-labelledby': 'catalog-title' },
    h('div', { class: 'container' },
      h('header', { class: 'catalog__head' },
        h('p', { class: 'eyebrow' }, 'Cat\u00E1logo'),
        h('h1', { class: 'catalog__title', id: 'catalog-title' }, 'Colecci\u00F3n Lavalet'),
        h('p', { class: 'lead' }, 'Explora los vinos, afrutados y otras creaciones de Lavalet.')
      ),
      h('div', { class: 'catalog__tools' },
        h('div', { class: 'search' },
          h('label', { class: 'search__label', for: 'catalog-search' }, 'Buscar por nombre'),
          h('div', { class: 'search__field' }, icon('search'), input)
        ),
        h('div', { class: 'chips', role: 'group', 'aria-label': 'Filtrar por categor\u00EDa' }, chips.map((chip) => chip.el))
      ),
      status,
      grid,
      empty
    )
  );

  function reset() {
    state.query = '';
    state.categoryId = '';
    input.value = '';
    update();
    input.focus();
  }

  function syncUrl() {
    const params = new URLSearchParams();
    if (state.query.trim()) params.set('q', state.query.trim());
    if (state.categoryId) params.set('cat', state.categoryId);
    const qs = params.toString();
    const hash = `#/catalogo${qs ? `?${qs}` : ''}`;
    if (window.location.hash !== hash) window.history.replaceState(window.history.state, '', hash);
  }

  function update() {
    const results = filterProducts(state);
    const filtered = state.query.trim() !== '' || state.categoryId !== '';

    grid.replaceChildren(
      ...results.map((product, index) => {
        const card = createProductCard(product);
        card.style.setProperty('--i', String(index));
        return card;
      })
    );
    renderIcons(grid);

    grid.hidden = results.length === 0;
    empty.hidden = results.length > 0;
    status.textContent = filtered
      ? `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'}`
      : `${TOTAL} productos`;
    chips.forEach((chip) => chip.el.setAttribute('aria-pressed', String(chip.id === state.categoryId)));
    syncUrl();
  }

  root.append(section);
  renderIcons(section);
  update();
  return { title: 'Cat\u00E1logo', destroy() {} };
}
