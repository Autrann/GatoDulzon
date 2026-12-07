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
  location: 'San Luis Potosí',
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
      'Pastel de chocolate relleno de mermelada de fresa y cubierto con betún de mantequilla, decorado con temática de la serie Friends.',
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
    id: 'pastel-sonic',
    slug: 'pastel-sonic',
    name: 'Pastel temático de Sonic',
    categoryId: 'pasteles',
    variationTag: 'Temático',
    shortDescription:
      'Pastel de chocolate con relleno de Oreo y queso crema, cubierto con betún de mantequilla y decoración temática de Sonic.',
    specs: [
      { label: 'Pan', value: 'Chocolate' },
      { label: 'Relleno', value: 'Oreo y queso crema' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Decoración', value: 'Temática Sonic' },
    ],
    featured: false,
    images: [
      '/assets/creations/pastel-sonic1.png',
      '/assets/creations/pastel-sonic2.png',
    ],
    imageAlt: 'Pastel de chocolate decorado con temática de Sonic',
  },
  {
    id: 'panquecitos-halloween',
    slug: 'panquecitos-halloween',
    name: 'Panquecitos de Halloween',
    categoryId: 'panquecitos',
    variationTag: 'Temporada',
    shortDescription:
      'Panquecitos de vainilla rellenos de mermelada de fresa y pumpkin spice, con cobertura de chantilly, dulces y gomitas de Halloween.',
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
    name: 'Pastel de cumpleaños de gatitos',
    categoryId: 'pasteles',
    variationTag: 'Cumpleaños',
    shortDescription:
      'Pastel de chocolate relleno de chocolates Milky Way, cubierto con betún de mantequilla de chocolate y temática de gatitos.',
    specs: [
      { label: 'Pan / Base', value: 'Chocolate' },
      { label: 'Relleno', value: 'Chocolates Milky Way' },
      { label: 'Cobertura', value: 'Betún de mantequilla de chocolate' },
      { label: 'Decoración', value: 'Temática de gatitos' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-gatos.png'],
    imageAlt: 'Pastel de chocolate de cumpleaños con temática de gatitos',
  },
  {
    id: 'gelatina-mazapan',
    slug: 'gelatina-mazapan',
    name: 'Gelatina de Mazapán',
    categoryId: 'gelatinas',
    variationTag: 'Clásico',
    shortDescription: 'Gelatina de mazapán con cobertura de chantilly.',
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
      'Gelatina temática con sabores de limón, fresa y coco, acompañada de uva natural y fresas naturales.',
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
      'Pastel de tres leches de vainilla con cobertura de chantilly de vainilla y decoración temática de Yu-Gi-Oh!.',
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
      'Pastel de tres leches de vainilla relleno de fresa y durazno, cubierto con chantilly de vainilla.',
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
      'Pastel de tres leches de vainilla con cobertura de chantilly y decoración temática de Dragon Ball.',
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
      'Panquecitos de vainilla cubiertos con betún de mantequilla en diseño floral.',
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
    name: 'Pastel de panquecitos de flores',
    categoryId: 'pasteles',
    variationTag: 'Floral',
    shortDescription:
      'Pastel armado con 18 panquecitos de vainilla, cobertura de betún de mantequilla y diseño floral.',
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
    name: 'Pastel de cumpleaños Harry Potter',
    categoryId: 'pasteles',
    variationTag: 'Temático',
    shortDescription:
      'Pastel armado con 15 panquecitos de vainilla y betún de mantequilla, decorado con temática de Harry Potter.',
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Presentación', value: '15 panquecitos temática Harry Potter' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-harry-potter.png'],
    imageAlt: 'Pastel de cumpleaños armado con 15 panquecitos temática Harry Potter',
  },
  {
    id: 'pastel-naruto',
    slug: 'pastel-naruto',
    name: 'Pastel de panquecitos de Naruto',
    categoryId: 'pasteles',
    variationTag: 'Temático',
    shortDescription:
      'Pastel armado con 15 panquecitos de vainilla, cobertura de betún de mantequilla y temática de Naruto.',
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Presentación', value: '15 panquecitos temática Naruto' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-naruto.png'],
    imageAlt: 'Pastel armado con 15 panquecitos temática Naruto',
  },
  {
    id: 'pastel-naranja',
    slug: 'pastel-naranja',
    name: 'Pastel de cumpleaños',
    categoryId: 'pasteles',
    variationTag: 'Especial',
    shortDescription:
      'Pastel de vainilla cubierto con betún de mantequilla y diseño especial en tono naranja.',
    specs: [
      { label: 'Pan / Base', value: 'Vainilla' },
      { label: 'Cobertura', value: 'Betún de mantequilla' },
      { label: 'Decoración', value: 'Diseño especial en tono naranja' },
    ],
    featured: false,
    images: ['/assets/creations/pastel-naranja.png'],
    imageAlt: 'Pastel de cumpleaños de vainilla en tono anaranjado',
  },
  {
    id: 'gelatina-cerebro',
    slug: 'gelatina-cerebro',
    name: 'Gelatina Cerebro de Halloween',
    categoryId: 'gelatinas',
    variationTag: 'Temporada',
    shortDescription:
      'Gelatina de yogurt con fresas acompañada de salsa de fresas naturales.',
    specs: [
      { label: 'Pan / Base', value: 'Gelatina de yogurt con fresas' },
      { label: 'Detalles', value: 'Salsa de fresas naturales' },
    ],
    featured: false,
    images: ['/assets/creations/gelatina-cerebro.png'],
    imageAlt: 'Gelatina temática de cerebro para Halloween con salsa de fresas',
  },
]

export function getCreationsByCategory(categoryId: CategoryId): Creation[] {
  return creations.filter((item) => item.categoryId === categoryId)
}

export function getFeaturedCreations(): Creation[] {
  return creations.filter((item) => item.featured)
}
