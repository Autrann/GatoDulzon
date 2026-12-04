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

const CUSTOMIZABLE_CAKE_BASE = 'Personalizable (vainilla, chocolate o marmoleado)'
const CUSTOMIZABLE_FROSTING =
  'Personalizable (3 leches, betún, ganache o chantilly)'

export const brandConfig: BrandConfig = {
  name: 'El Gato Dulzón',
  tagline: 'Repostería artesanal con antojo editorial',
  shortBio:
    'Horneamos sobre pedido pasteles, panquecitos y gelatinas artesanales con ingredientes reales y detalles hechos a mano.',
  location: 'Ciudad de México',
  whatsappNumber: '5215500000000',
  defaultWhatsAppMessage:
    '¡Hola El Gato Dulzón! Me gustaría cotizar un postre artesanal.',
  instagramHandle: '@elgatodulzon',
  instagramUrl: 'https://instagram.com/elgatodulzon',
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
    variationTag: 'Personajes',
    shortDescription:
      'Pastel personalizado inspirado en la serie Friends, con colores vibrantes y detalles icónicos hechos a mano para fans de corazón.',
    highlights: [
      'Diseño 100% temático sobre pedido',
      'Sabor de pan y relleno a elegir',
      'Ideal para cumpleaños y reuniones',
    ],
    specs: [
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Cobertura', value: CUSTOMIZABLE_FROSTING },
      { label: 'Temática', value: 'Friends (personalizable con nombre)' },
      { label: 'Pedido', value: 'Bajo pedido con anticipación' },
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
      'Surtido festivo de panquecitos de chocolate y vainilla decorados con dulces, gomitas y detalles terroríficamente ricos.',
    highlights: [
      'Combinación de chocolate y vainilla',
      'Decorados con dulces y gomitas',
      'Perfectos para fiestas y mesas dulces',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Pan de chocolate y vainilla' },
      { label: 'Decoración', value: 'Dulces, gomitas y betún de temporada' },
      { label: 'Cobertura', value: 'Betún / Chantilly (personalizable)' },
      { label: 'Presentación', value: 'Por caja (6, 12 o más piezas)' },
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
      'Esponjoso pastel de pan de chocolate con adorable temática de gatitos, pensado para consentir a cualquier amante felino.',
    highlights: [
      'Pan casero de chocolate',
      'Decoración adorable de gatitos',
      'Personalizable en colores y dedicatoria',
    ],
    specs: [
      { label: 'Pan / Base', value: 'Pan de chocolate' },
      { label: 'Temática', value: 'Gatitos de cumpleaños' },
      { label: 'Cobertura', value: CUSTOMIZABLE_FROSTING },
      { label: 'Dedicatoria', value: 'Incluida a tu gusto' },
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
      'Suave y cremosa gelatina artesanal elaborada con base de leche y auténtico sabor a mazapán de cacahuate.',
    highlights: [
      'Textura extra cremosa de leche',
      'Auténtico sabor a mazapán',
      'Ideal para compartir en familia',
    ],
    specs: [
      { label: 'Base', value: 'Leche cremosa y mazapán' },
      { label: 'Sabor', value: 'Mazapán tradicional' },
      { label: 'Decoración', value: 'Trozos de mazapán (opcional)' },
      { label: 'Temperatura', value: 'Servir bien fría' },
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
      'Creación artesanal festiva con base combinada de leche y agua cristalina, realzada con frescos detalles de uvas.',
    highlights: [
      'Base doble de leche y agua',
      'Relleno y detalle natural de uvas',
      'Acabado temático hecho a mano',
    ],
    specs: [
      { label: 'Base', value: 'Leche y agua cristalina' },
      { label: 'Relleno / Detalle', value: 'Uvas frescas' },
      { label: 'Temática', value: 'Adelita (fiestas patrias)' },
      { label: 'Presentación', value: 'Molde familiar sobre pedido' },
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
    variationTag: 'Personajes',
    shortDescription:
      'Pastel temático de Yu-Gi-Oh! con acabados llamativos para celebrar cumpleaños con espíritu de duelista.',
    highlights: [
      'Diseño personalizado de Yu-Gi-Oh!',
      'Pan y relleno a elección',
      'Detalle de nombre y edad incluido',
    ],
    specs: [
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Cobertura', value: CUSTOMIZABLE_FROSTING },
      { label: 'Temática', value: 'Yu-Gi-Oh!' },
      { label: 'Personalización', value: 'Colores y dedicatoria a elegir' },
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
      'El favorito clásico de la casa: bizcocho suave acompañado de fruta natural de fresa y durazno con cobertura ligera.',
    highlights: [
      'Fruta natural de fresa y durazno',
      'Opción clásica en 3 leches o chantilly',
      'Fresco, equilibrado y rendidor',
    ],
    specs: [
      { label: 'Fruta', value: 'Fresa y durazno natural' },
      { label: 'Cobertura', value: 'Personalizable: 3 leches / chantilly' },
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Estilo', value: 'Clásico frutal artesanal' },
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
    variationTag: 'Personajes',
    shortDescription:
      'Pastel personalizado inspirado en el universo de Dragon Ball, listo para elevar el ki de cualquier festejo.',
    highlights: [
      'Temática personalizada de Dragon Ball',
      'Colores intensos y acabado cuidado',
      'Pan, relleno y cobertura a elegir',
    ],
    specs: [
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Cobertura', value: CUSTOMIZABLE_FROSTING },
      { label: 'Temática', value: 'Dragon Ball' },
      { label: 'Dedicatoria', value: 'Personalizable con nombre y edad' },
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
      'Delicados panquecitos artesanales duyados a mano con flores en tonos suaves, ideales para regalar o vestir una mesa.',
    highlights: [
      'Flores duyadas a mano en betún',
      'Paleta floral personalizable',
      'Miga suave recién horneada',
    ],
    specs: [
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Cobertura', value: 'Betún / Chantilly en duyado floral' },
      { label: 'Estilo', value: 'Floral artesanal' },
      { label: 'Presentación', value: 'Caja de 6, 12 o más panquecitos' },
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
      'Arreglo en forma de pastel armado con 18 panquecitos individuales decorados como un ramo floral comestible.',
    highlights: [
      'Armado con 18 panquecitos listos para servir',
      'Sin necesidad de partir con cuchillo',
      'Duyado floral en tonos a tu elección',
    ],
    specs: [
      { label: 'Presentación', value: '18 panquecitos en forma de pastel' },
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Cobertura', value: 'Betún / Chantilly (personalizable)' },
      { label: 'Estilo', value: 'Ramo floral comestible' },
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
    variationTag: 'Personajes',
    shortDescription:
      'Pastel mágico armado con 15 panquecitos individuales con temática de Harry Potter, súper práctico para repartir en la fiesta.',
    highlights: [
      '15 panquecitos listos para compartir',
      'Detalles inspirados en Harry Potter',
      'Sabor de pan y betún a elección',
    ],
    specs: [
      { label: 'Presentación', value: '15 panquecitos' },
      { label: 'Temática', value: 'Harry Potter' },
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Cobertura', value: CUSTOMIZABLE_FROSTING },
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
    variationTag: 'Personajes',
    shortDescription:
      'Divertido pastel armado con 15 panquecitos de temática Naruto, práctico de servir y lleno de color para fans del anime.',
    highlights: [
      '15 panquecitos individuales unidos',
      'Decoración temática de Naruto',
      'Ideal para fiestas infantiles y fans',
    ],
    specs: [
      { label: 'Presentación', value: '15 panquecitos' },
      { label: 'Temática', value: 'Naruto' },
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Cobertura', value: CUSTOMIZABLE_FROSTING },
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
      'Diseño limpio y moderno en tono anaranjado vibrante, perfecto para celebraciones con estética minimalista y alegre.',
    highlights: [
      'Diseño minimalista en tono naranja',
      'Acabado liso y elegante',
      'Adaptable a cualquier color o mensaje',
    ],
    specs: [
      { label: 'Estilo', value: 'Diseño minimalista en tono naranja' },
      { label: 'Pan / Base', value: CUSTOMIZABLE_CAKE_BASE },
      { label: 'Cobertura', value: CUSTOMIZABLE_FROSTING },
      { label: 'Personalización', value: 'Tono y dedicatoria a elegir' },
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
      'Llamativa gelatina con molde de cerebro y detalle brillante de mermelada roja, la estrella de cualquier mesa de Halloween.',
    highlights: [
      'Molde temático de cerebro',
      'Detalle dulce de mermelada roja',
      'Súper llamativa para fiestas de Halloween',
    ],
    specs: [
      { label: 'Detalle', value: 'Mermelada roja artesanal' },
      { label: 'Base', value: 'Gelatina cremosa (sabor a elegir)' },
      { label: 'Temática', value: 'Halloween' },
      { label: 'Presentación', value: 'Pieza completa sobre pedido' },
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
