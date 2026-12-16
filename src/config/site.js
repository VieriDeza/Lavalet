// Configuracion comercial centralizada.
// Los valores null son datos pendientes de confirmacion:
// no deben mostrarse en la interfaz publica ni inventarse.

export const siteConfig = Object.freeze({
  name: 'Lavalet',
  status: Object.freeze({
    isOfficial: false,
    label: 'Demostraci\u00F3n comercial no oficial',
  }),
  location: Object.freeze({
    locality: 'Cascas',
    region: 'La Libertad',
    country: 'Per\u00FA',
    address: 'Las Palmeras 220, Cascas', // dato facilitado para la demo
    hours: null, // pendiente
  }),
  contact: Object.freeze({
    whatsappNumber: '51997151853', // numero facilitado por el responsable de la demo
    email: null, // pendiente
  }),
  // Pegar aqui las URL oficiales (https://...). Solo se muestran las que tengan valor.
  social: Object.freeze({
    Facebook: 'https://www.facebook.com/agroindustriaslavalet/',
    Instagram: 'https://www.instagram.com/lavalet.agro/',
    TikTok: 'https://www.tiktok.com/@lavalet.agro',
  }),
  brand: Object.freeze({
    logo: 'images/brand/logo-header.png',
    banner: 'images/brand/banner.jpg',
  }),
  paths: Object.freeze({
    productImages: 'images/products/',
  }),
});
