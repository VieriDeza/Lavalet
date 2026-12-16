// Normaliza texto para busquedas: sin acentos, en minusculas y sin espacios sobrantes.
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
