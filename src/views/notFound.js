import { h } from '../utils/dom.js';

export function mount(root, options = {}) {
  const {
    title = 'P\u00E1gina no encontrada',
    text = 'La direcci\u00F3n solicitada no corresponde a ninguna secci\u00F3n del sitio.',
    href = '#/',
    label = 'Volver al inicio',
  } = options;

  root.append(
    h('section', { class: 'catalog view-enter' },
      h('div', { class: 'container' },
        h('div', { class: 'catalog__head' },
          h('h1', { class: 'catalog__title' }, title),
          h('p', { class: 'lead' }, text),
          h('a', { class: 'btn btn--primary', href }, label)
        )
      )
    )
  );
  return { title, destroy() {} };
}
