import { defineConfig } from 'vite';

// Ruta base de publicacion (variable de entorno BASE_PATH).
// - Local y dominio propio: sin definir, usa "/".
// - GitHub Pages en subruta: "/nombre-repositorio/" (lo define el workflow).
// Acepta "repo", "/repo" o "/repo/" y siempre devuelve "/repo/".
function normalizeBase(value) {
  const raw = String(value ?? '').trim();
  if (raw === '' || raw === '/') return '/';
  if (raw.includes('..') || /[^A-Za-z0-9._\-\/]/.test(raw)) {
    throw new Error(`BASE_PATH invalido: "${raw}"`);
  }
  return `/${raw.replace(/^\/+|\/+$/g, '')}/`;
}

export default defineConfig({
  base: normalizeBase(process.env.BASE_PATH),
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
