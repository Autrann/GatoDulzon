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

export interface Creation {
  id: string
  slug: string
  name: string
  categoryId: CategoryId
  variationTag: string
  shortDescription: string
  highlights: string[]
  featured: boolean
  imageUrl: string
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
      'Texturas cremosas y cristalinas con fruta natural, flores comestibles y moldes festivos.',
    order: 3,
  },
]

export const creations: Creation[] = [
  {
    id: 'pastel-frutos-rojos-vainilla',
    slug: 'pastel-frutos-rojos-vainilla',
    name: 'Pastel de Frutos Rojos y Vainilla',
    categoryId: 'pasteles',
    variationTag: 'Temporada',
    shortDescription:
      'Bizcocho tierno de vainilla de Papantla relleno de compota artesanal de zarzamora y betún ligero de mascarpone.',
    highlights: [
      'Vainilla natural de Papantla',
      'Compota casera de frutos rojos',
      'Betún suave de queso mascarpone',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Pastel artesanal decorado con frutos rojos frescos y crema suave',
    servingsHint: '10 a 25 personas',
  },
  {
    id: 'pastel-vintage-personajes',
    slug: 'pastel-vintage-personajes',
    name: 'Pastel Lambeth de Personajes',
    categoryId: 'pasteles',
    variationTag: 'Personajes',
    shortDescription:
      'Diseño personalizado con duyado estilo vintage, colores pastel y tu personaje favorito pintado a mano en buttercream.',
    highlights: [
      'Ilustración hecha a mano en buttercream',
      'Bizcocho de chocolate semi-amargo o vainilla',
      'Paleta de colores 100% personalizable',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Pastel artesanal de capas con cobertura cremosa y decoración detallada',
    servingsHint: '12 a 30 personas',
  },
  {
    id: 'panquecito-red-velvet-queso',
    slug: 'panquecito-red-velvet-queso',
    name: 'Panquecito Red Velvet Clásico',
    categoryId: 'panquecitos',
    variationTag: 'Clásico',
    shortDescription:
      'Miga aterciopelada con toque de cacao real coronada con un espiral generoso de betún de queso crema.',
    highlights: [
      'Cacao natural y suero de mantequilla',
      'Betún cremoso de queso crema',
      'Caja de 6 o 12 piezas',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Panquecitos artesanales red velvet con betún blanco',
    servingsHint: 'Caja de 6 o 12 piezas',
  },
  {
    id: 'panquecito-limon-merengue',
    slug: 'panquecito-limon-merengue',
    name: 'Panquecito de Limón y Merengue',
    categoryId: 'panquecitos',
    variationTag: 'Temporada',
    shortDescription:
      'Esponjoso de ralladura de limón amarillo, centro líquido de lemon curd y merengue suizo flameado al momento.',
    highlights: [
      'Relleno de lemon curd casero',
      'Merengue suizo ligeramente tostado',
      'Equilibrio fresco entre dulce y cítrico',
    ],
    featured: false,
    imageUrl:
      'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Panquecitos artesanales con cobertura esponjosa de merengue',
    servingsHint: 'Caja de 6 o 12 piezas',
  },
  {
    id: 'gelatina-mosaico-tres-leches',
    slug: 'gelatina-mosaico-tres-leches',
    name: 'Gelatina Mosaico de Tres Leches',
    categoryId: 'gelatinas',
    variationTag: 'Clásico',
    shortDescription:
      'Cubos translúcidos de sabores frutales suspendidos en una base extra cremosa de tres leches y vainilla.',
    highlights: [
      'Base cremosa de tres leches artesanal',
      'Cubos frutales de colores vibrantes',
      'Ideal para reuniones familiares y mesas dulces',
    ],
    featured: false,
    imageUrl:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Postre cremoso y frutal en presentación artesanal',
    servingsHint: '10 a 16 porciones',
  },
  {
    id: 'gelatina-floral-fresa-crema',
    slug: 'gelatina-floral-fresa-crema',
    name: 'Gelatina Encapsulada de Fresa y Crema',
    categoryId: 'gelatinas',
    variationTag: 'Personajes',
    shortDescription:
      'Corona cristalina con fresas frescas y opción de temática personalizada para fiestas infantiles o celebraciones.',
    highlights: [
      'Fresas frescas encapsuladas a mano',
      'Capa base de crema de leche y yogurt',
      'Adaptable a temáticas y personajes',
    ],
    featured: false,
    imageUrl:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Postre frío con fresas frescas y capa cremosa',
    servingsHint: '12 a 18 porciones',
  },
]

export function getCreationsByCategory(categoryId: CategoryId): Creation[] {
  return creations.filter((item) => item.categoryId === categoryId)
}

export function getFeaturedCreations(): Creation[] {
  return creations.filter((item) => item.featured)
}

export function buildWhatsAppQuoteUrl(message?: string): string {
  const text = encodeURIComponent(message ?? brandConfig.defaultWhatsAppMessage)
  return `https://wa.me/${brandConfig.whatsappNumber}?text=${text}`
}
