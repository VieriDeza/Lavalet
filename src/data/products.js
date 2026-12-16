// Datos de productos. Fuente: CATALOG.md.
// Las categorias son una propuesta de organizacion, no una clasificacion oficial.
// Los campos en null son datos pendientes: no deben mostrarse ni inventarse.
// "Macerados Lavalet" puede ser una linea de productos; confirmar variantes antes de pedidos.

export const CATEGORIES = Object.freeze({
  classics: 'Cl\u00E1sicos',
  special: 'Selecci\u00F3n especial',
  fruity: 'Afrutados',
  distilled: 'Destilados',
  macerated: 'Macerados',
});

function defineProduct({ id, name, categoryId, image, featured = false, isLine = false }) {
  return Object.freeze({
    id,
    slug: image.replace(/\.[^.]+$/, ''),
    name,
    categoryId,
    category: CATEGORIES[categoryId],
    image,
    featured,
    isLine,
    // Pendientes de confirmacion por Lavalet
    price: {"001": 13, "002": 15, "003": 15, "004": 28, "005": 28, "006": 33, "007": 17, "008": 17, "009": 17, "010": 17, "011": 17, "012": 17, "013": 32, "014": 23}[id],
    boxPrice: {"001": 150, "002": 175, "003": 175, "004": 325, "005": 325, "006": 384, "007": 198, "008": 198, "009": 198, "010": 198, "011": 198, "012": 198, "013": 372, "014": 268}[id],
    presentation: null,
    volume: null,
    availability: null,
    description: {"001": "Clásico disponible en versiones seco, semiseco y dulce según catálogo.", "002": "Clásico blanco con opciones semiseco y dulce.", "003": "Rosé clásico con opciones semiseco y dulce.", "004": "Parte de la línea premium de Lavalet.", "005": "Vino de la línea premium, presentado con etiqueta oscura y detalles dorados.", "006": "Vino azul de la selección especial.", "007": "Afrutado de carambola.", "008": "Afrutado de eucalipto.", "009": "Afrutado de fresa.", "010": "Afrutado de higo.", "011": "Afrutado de maracuyá.", "012": "Afrutado de piña.", "013": "Puro de uva, presentado en el catálogo como opción para cócteles.", "014": "Colección de macerados con distintos sabores; consulta las variantes."}[id],
    variety: null,
    flavorProfile: null,
    abv: null,
    pairing: null,
  });
}

export const products = Object.freeze([
  { id: '001', name: 'Vino tinto', categoryId: 'classics', image: 'vino-tinto.jpg' },
  { id: '002', name: 'Vino blanco', categoryId: 'classics', image: 'vino-blanco.jpg' },
  { id: '003', name: 'Vino ros\u00E9', categoryId: 'classics', image: 'vino-rose.jpg' },
  { id: '004', name: 'Cepa de Oro', categoryId: 'special', image: 'cepa-de-oro.jpg', featured: true },
  { id: '005', name: 'Pura Sangre', categoryId: 'special', image: 'pura-sangre.jpg', featured: true },
  { id: '006', name: 'Terra Azul', categoryId: 'special', image: 'terra-azul.jpg', featured: true },
  { id: '007', name: 'Afrutado de carambola', categoryId: 'fruity', image: 'afrutado-carambola.jpg' },
  { id: '008', name: 'Afrutado de eucalipto', categoryId: 'fruity', image: 'afrutado-eucalipto.jpg' },
  { id: '009', name: 'Afrutado de fresa', categoryId: 'fruity', image: 'afrutado-fresa.jpg' },
  { id: '010', name: 'Afrutado de higo', categoryId: 'fruity', image: 'afrutado-higo.jpg', featured: true },
  { id: '011', name: 'Afrutado de maracuy\u00E1', categoryId: 'fruity', image: 'afrutado-maracuya.jpg' },
  { id: '012', name: 'Afrutado de pi\u00F1a', categoryId: 'fruity', image: 'afrutado-pina.jpg' },
  { id: '013', name: 'Puro de uva', categoryId: 'distilled', image: 'puro-de-uva.jpg' },
  { id: '014', name: 'Macerados Lavalet', categoryId: 'macerated', image: 'macerados-lavalet.jpg', isLine: true },
].map(defineProduct));

export const getFeaturedProducts = () => products.filter((product) => product.featured);

export const getProductById = (id) => products.find((product) => product.id === id) ?? null;
