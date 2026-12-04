import type { BrandConfig, Creation } from '../data/catalog'

function buildWhatsAppBaseUrl(phoneNumber: string, message: string): string {
  const sanitizedNumber = phoneNumber.replace(/\D/g, '')
  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`
}

export function buildCreationWhatsAppUrl(
  brand: BrandConfig,
  creation: Creation,
): string {
  const message = `¡Hola! Vi el diseño ${creation.name} (${creation.variationTag}) en la página de ${brand.name} y me gustaría cotizar algo similar.`
  return buildWhatsAppBaseUrl(brand.whatsappNumber, message)
}

export function buildGeneralWhatsAppUrl(brand: BrandConfig): string {
  const message = `¡Hola! Visitaba la página de ${brand.name} y me gustaría cotizar un pedido personalizado.`
  return buildWhatsAppBaseUrl(brand.whatsappNumber, message)
}
