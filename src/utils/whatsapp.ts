import type { BrandConfig, Creation } from '../data/catalog'

export type ServingOption = '10-15' | '20-30' | '40+' | 'Aún no sé'

export const SERVING_OPTIONS: readonly ServingOption[] = [
  '10-15',
  '20-30',
  '40+',
  'Aún no sé',
]

function buildWhatsAppBaseUrl(phoneNumber: string, message: string): string {
  const sanitizedNumber = phoneNumber.replace(/\D/g, '')
  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`
}

export function buildCreationWhatsAppUrl(
  brand: BrandConfig,
  creation: Creation,
  servings?: ServingOption | null,
): string {
  const servingsClause =
    servings && servings !== 'Aún no sé'
      ? ` para aprox. ${servings} personas`
      : ''

  const message = `¡Hola! Vi el diseño ${creation.name} (${creation.variationTag}) en la página de ${brand.name} y me gustaría cotizar algo similar${servingsClause}.`

  return buildWhatsAppBaseUrl(brand.whatsappNumber, message)
}

export function buildGeneralWhatsAppUrl(brand: BrandConfig): string {
  const message = `¡Hola! Visitaba la página de ${brand.name} y me gustaría cotizar un pedido personalizado.`
  return buildWhatsAppBaseUrl(brand.whatsappNumber, message)
}
