// Resolucion de recursos compatible con GitHub Pages (subrutas) y dominio propio.
// Recibe rutas relativas a public/, por ejemplo "images/brand/logo.jpg".

const EXTERNAL_URL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

export function assetUrl(path) {
  const value = String(path ?? '').trim();
  if (value === '' || EXTERNAL_URL.test(value)) return value;
  return import.meta.env.BASE_URL + value.replace(/^(?:\.?\/)+/, '');
}

export function brandImageUrl(fileName) {
  return assetUrl(`images/brand/${fileName}`);
}

export function productImageUrl(fileName) {
  return assetUrl(`images/products/${fileName}`);
}
