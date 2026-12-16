// Helpers minimos para construir DOM sin innerHTML.
// Los hijos de tipo string se insertan como texto (nunca como HTML).
export function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  node.append(...children.flat().filter((child) => child !== null && child !== undefined && child !== false));
  return node;
}

// Marcador de icono Lucide; se convierte en SVG con renderIcons(root).
export function icon(name) {
  return h('i', { 'data-lucide': name });
}
