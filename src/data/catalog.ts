export type CategoryId = 'pasteles' | 'panquecitos' | 'gelatinas'

export interface BrandConfig {
  name: string
  tagline: string
  shortBio: string
  location: string
  whatsappNumber: string
  defaultWhatsAppMessage: string
  instagramHandle: string
  instagramUrl: string
  orderLeadTime: string
  mascotName: string
  mascotAssetPath: string
}

export interface Category {
  id: CategoryId
  slug: string
  label: string
  shortLabel: string
  description: string
  order: number
}

export interface CreationSpec {
  label: string
  value: string
}

export interface Creation {
  id: string
  slug: string
  name: string
  categoryId: CategoryId
  variationTag: string
  shortDescription: string
  highlights: string[]
  specs: CreationSpec[]
  featured: boolean
  images: string[]
  imageAlt: string
  servingsHint?: string
}

export const brandConfig: BrandConfig = {
  name: 'El Gato Dulzón',
  tagline: 'Repostería artesanal con antojo editorial',
  shortBio:
    'Horneamos sobre pedido pasteles, panquecitos y gelatinas artesanales con ingredientes reales y detalles hechos a mano.',
  location: 'Ciudad de México',
  whatsappNumber: '5215500000000',
  defaultWhatsAppMessage:
    '¡Hola El Gato Dulzón! Me gustaría cotizar un postre artesanal.',
  instagramHandle: '@el_gato_dulzon',
  instagramUrl: 'https://www.instagram.com/el_gato_dulzon/',
  orderLeadTime: 'Pedidos con 48 horas de anticipación',
  mascotName: 'Dulzón',
  mascotAssetPath: '/assets/mascot/',
}

export const categories: Category[] = [
  {
    id: 'pasteles',
    slug: 'pasteles',
    label: 'Pasteles',
    shortLabel: 'Pasteles',
    description:
      'Capas esponjosas, rellenos caseros y acabados personalizados para celebrar sin prisa.',
    order: 1,
  },
  {
    id: 'panquecitos',
    slug: 'panquecitos',
    label: 'Panquecitos',
    shortLabel: 'Panquecitos',
    description:
      'Miga húmeda de mantequilla, betunes sedosos y toppings crocantes en porción individual.',
    order: 2,
  },
  {
    id: 'gelatinas',
    slug: 'gelatinas',
    label: 'Gelatinas',
    shortLabel: 'Gelatinas',
    description:
      'Texturas cremosas y cristalinas con fruta natural, detalles artesanales y moldes festivos.',
    order: 3,
  },
]

export const creations: Creation[] = [
  {
    id: 'pastel-friends',
    slug: 'pastel-friends',
    name: 'Pastel Temático Friends',
    categoryId: 'pasteles',
    variationTag: 'Temático',
    shortDescription:
      'Esponjoso pan de chocolate relleno de mermelada de fresa y cubierto con suave betún de mantequilla, decorado con temática de la serie Friends.',
    highlights: [
      'Pan de chocolate',
      'Relleno de mermelada de fresa',
      'Betún de mantequilla con temática Friends',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Chocolate' },
      { label: 'Relleno', value: 'Mermelada de fresa' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Decoración', value: 'Temática serie Friends' },
    ],
    featured: true,
    images: ['/assets/creations/pastel-friends.png'],
    imageAlt: 'Pastel artesanal temático de Friends decorado a mano',
  },
  {
    id: 'panquecitos-halloween',
    slug: 'panquecitos-halloween',
    name: 'Panquecitos de Halloween',
    categoryId: 'panquecitos',
    variationTag: 'Temporada',
    shortDescription:
      'Panquecitos de vainilla rellenos de mermelada de fresa y pumpkin spice, coronados con chantilly, dulces y gomitas de Halloween.',
    highlights: [
      'Pan de vainilla',
      'Relleno de mermelada de fresa y pumpkin spice',
      'Chantilly con dulces y gomitas de Halloween',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Relleno', value: 'Mermelada de fresa y pumpkin spice' },
      { label: 'Cobertura', value: 'Chantilly' },
      { label: 'Decoración', value: 'Dulces y gomitas de Halloween' },
    ],
    featured: false,
    images: [
      '/assets/creations/panquecitos-halloween-1.jpeg',
      '/assets/creations/panquecitos-halloween-2.jpeg',
      '/assets/creations/panquecitos-halloween-3.jpeg',
    ],
    imageAlt: 'Panquecitos artesanales de Halloween decorados con dulces y gomitas',
  },
  {
    id: 'pastel-gatos',
    slug: 'pastel-gatos',
    name: 'Pastel de Chocolate Gatos',
    categoryId: 'pasteles',
    variationTag: 'Cumpleaños',
    shortDescription:
      'Intenso pan de chocolate relleno de chocolates Milky Way y cubierto en betún de mantequilla de chocolate con adorable temática de gatitos.',
    highlights: [
      'Pan de chocolate',
      'Relleno de chocolates Milky Way',
      'Betún de mantequilla de chocolate',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Chocolate' },
      { label: 'Relleno', value: 'Chocolates Milky Way' },
      { label: 'Cobertura', value: 'Betún de mantequilla de chocolate' },
      { label: 'Decoración', value: 'Temática de gatitos' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-gatos.png'],
    imageAlt: 'Pastel artesanal de chocolate con temática de gatitos',
  },
  {
    id: 'gelatina-mazapan',
    slug: 'gelatina-mazapan',
    name: 'Gelatina de Mazapán',
    categoryId: 'gelatinas',
    variationTag: 'Clásico',
    shortDescription:
      'Cremosa gelatina artesanal de mazapán coronada con una cobertura ligera de chantilly, suave y llena de sabor tradicional.',
    highlights: [
      'Gelatina cremosa de mazapán',
      'Cobertura suave de chantilly',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Gelatina de mazapán' },
      { label: 'Cobertura', value: 'Chantilly' },
    ],
    featured: false,
    images: ['/assets/creations/gelatina-mazapan.png'],
    imageAlt: 'Gelatina artesanal cremosa de leche sabor mazapán',
  },
  {
    id: 'gelatina-adelita',
    slug: 'gelatina-adelita',
    name: 'Gelatina Temática Adelita',
    categoryId: 'gelatinas',
    variationTag: 'Temporada',
    shortDescription:
      'Refrescante gelatina temática que combina sabores de limón, fresa y coco con detalles de uva natural y fresas naturales.',
    highlights: [
      'Sabores de limón, fresa y coco',
      'Uva natural y fresas naturales',
    ],
    specs: [
      { label: 'Sabores', value: 'Limón, fresa y coco' },
      { label: 'Fruta', value: 'Uva natural y fresas naturales' },
    ],
    featured: true,
    images: ['/assets/creations/gelatina-adelita.png'],
    imageAlt: 'Gelatina artesanal temática Adelita con base de leche, agua y uvas',
  },
  {
    id: 'pastel-yugioh',
    slug: 'pastel-yugioh',
    name: 'Pastel de Yu-Gi-Oh!',
    categoryId: 'pasteles',
    variationTag: 'Temático',
    shortDescription:
      'Húmedo pan de tres leches de vainilla envuelto en chantilly de vainilla y decorado con temática de Yu-Gi-Oh!.',
    highlights: [
      'Tres leches de vainilla',
      'Chantilly de vainilla',
      'Decoración temática Yu-Gi-Oh!',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Tres leches de vainilla' },
      { label: 'Cobertura', value: 'Chantilly de vainilla' },
      { label: 'Decoración', value: 'Temática Yu-Gi-Oh!' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-yugioh.png'],
    imageAlt: 'Pastel artesanal temático de Yu-Gi-Oh!',
  },
  {
    id: 'pastel-fresas-durazno',
    slug: 'pastel-fresas-durazno',
    name: 'Pastel de Fresas y Durazno',
    categoryId: 'pasteles',
    variationTag: 'Clásico',
    shortDescription:
      'Clásico pastel de tres leches de vainilla relleno de fresa y durazno, cubierto con ligero chantilly de vainilla.',
    highlights: [
      'Tres leches de vainilla',
      'Relleno de fresa y durazno',
      'Cobertura de chantilly de vainilla',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Tres leches de vainilla' },
      { label: 'Relleno', value: 'Fresa y durazno' },
      { label: 'Cobertura', value: 'Chantilly de vainilla' },
    ],
    featured: true,
    images: ['/assets/creations/pastel-fresas-durazno.jpeg'],
    imageAlt: 'Pastel artesanal decorado con fresas y durazno natural',
  },
  {
    id: 'pastel-dragon-ball',
    slug: 'pastel-dragon-ball',
    name: 'Pastel de Dragon Ball',
    categoryId: 'pasteles',
    variationTag: 'Temático',
    shortDescription:
      'Suave pastel de tres leches de vainilla con cobertura de chantilly y decoración temática de Dragon Ball para celebrar a lo grande.',
    highlights: [
      'Tres leches de vainilla',
      'Cobertura de chantilly',
      'Decoración temática Dragon Ball',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Tres leches de vainilla' },
      { label: 'Cobertura', value: 'Chantilly' },
      { label: 'Decoración', value: 'Temática Dragon Ball' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-dragon-ball.png'],
    imageAlt: 'Pastel artesanal personalizado de Dragon Ball',
  },
  {
    id: 'panquecitos-flores',
    slug: 'panquecitos-flores',
    name: 'Panquecitos de Flores',
    categoryId: 'panquecitos',
    variationTag: 'Floral',
    shortDescription:
      'Tiernos panquecitos de vainilla cubiertos con betún de mantequilla en un delicado diseño floral hecho a mano.',
    highlights: [
      'Pan de vainilla',
      'Betún de mantequilla',
      'Diseño floral artesanal',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Decoración', value: 'Diseño floral' },
    ],
    featured: false,
    images: [
      '/assets/creations/panquecitos-flores-1.png',
      '/assets/creations/panquecitos-flores-2.png',
    ],
    imageAlt: 'Panquecitos artesanales decorados con flores de betún',
  },
  {
    id: 'pastel-panquecitos-flores',
    slug: 'pastel-panquecitos-flores',
    name: 'Pastel de 18 Panquecitos de Flores',
    categoryId: 'pasteles',
    variationTag: 'Floral',
    shortDescription:
      'Presentación de 18 panquecitos de vainilla cubiertos en betún de mantequilla, armados como un hermoso pastel con diseño floral.',
    highlights: [
      '18 panquecitos de vainilla',
      'Betún de mantequilla',
      'Diseño floral listo para compartir',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Presentación', value: '18 panquecitos con diseño floral' },
    ],
    featured: true,
    images: ['/assets/creations/pastel-panquecitos-flores.png'],
    imageAlt: 'Pastel armado con 18 panquecitos decorados con flores',
  },
  {
    id: 'pastel-harry-potter',
    slug: 'pastel-harry-potter',
    name: 'Pastel de 15 Panquecitos Harry Potter',
    categoryId: 'pasteles',
    variationTag: 'Temático',
    shortDescription:
      'Pastel armado con 15 panquecitos de vainilla y cobertura de betún de mantequilla con mágica temática de Harry Potter.',
    highlights: [
      '15 panquecitos de vainilla',
      'Betún de mantequilla',
      'Temática Harry Potter',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Presentación', value: '15 panquecitos temática Harry Potter' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-harry-potter.png'],
    imageAlt: 'Pastel de 15 panquecitos con temática de Harry Potter',
  },
  {
    id: 'pastel-naruto',
    slug: 'pastel-naruto',
    name: 'Pastel de 15 Panquecitos Naruto',
    categoryId: 'pasteles',
    variationTag: 'Temático',
    shortDescription:
      'Divertida presentación de 15 panquecitos de vainilla con betún de mantequilla y decoración temática de Naruto, súper práctica para repartir.',
    highlights: [
      '15 panquecitos de vainilla',
      'Betún de mantequilla',
      'Temática Naruto',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Presentación', value: '15 panquecitos temática Naruto' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-naruto.png'],
    imageAlt: 'Pastel de 15 panquecitos con temática de Naruto',
  },
  {
    id: 'pastel-naranja',
    slug: 'pastel-naranja',
    name: 'Pastel Especial Anaranjado',
    categoryId: 'pasteles',
    variationTag: 'Especial',
    shortDescription:
      'Esponjoso pan de vainilla envuelto en suave betún de mantequilla con un diseño especial y alegre en tono naranja.',
    highlights: [
      'Pan de vainilla',
      'Betún de mantequilla',
      'Diseño especial en tono naranja',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Decoración', value: 'Diseño especial en tono naranja' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-naranja.png'],
    imageAlt: 'Pastel artesanal minimalista en tono anaranjado',
  },
  {
    id: 'gelatina-cerebro',
    slug: 'gelatina-cerebro',
    name: 'Gelatina Cerebro de Halloween',
    categoryId: 'gelatinas',
    variationTag: 'Temporada',
    shortDescription:
      'Llamativa gelatina de yogurt con fresas terminada con una deliciosa salsa de fresas naturales, ideal para mesas de Halloween.',
    highlights: [
      'Gelatina de yogurt con fresas',
      'Salsa de fresas naturales',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Gelatina de yogurt con fresas' },
      { label: 'Detalles', value: 'Salsa de fresas naturales' },
    ],
    featured: false,
    images: ['/assets/creations/gelatina-cerebro.png'],
    imageAlt: 'Gelatina temática de cerebro para Halloween con mermelada roja',
  },
]

export function getCreationsByCategory(categoryId: CategoryId): Creation[] {
  return creations.filter((item) => item.categoryId === categoryId)
}

export function getFeaturedCreations(): Creation[] {
  return creations.filter((item) => item.featured)
}
