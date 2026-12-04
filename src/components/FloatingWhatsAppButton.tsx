import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import type { BrandConfig } from '../data/catalog'
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp'

interface FloatingWhatsAppButtonProps {
  brand: BrandConfig
}

export function FloatingWhatsAppButton({ brand }: FloatingWhatsAppButtonProps) {
  return (
    <motion.a
      href={buildGeneralWhatsAppUrl(brand)}
      target="_blank"
      rel="noopener noreferrer"
      data-mascot-slot="fab"
      aria-label={`Cotizar pedido personalizado con ${brand.name} por WhatsApp`}
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
        repeatDelay: 4.2,
        ease: 'easeInOut',
      }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.94 }}
      className="fixed right-5 bottom-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-full border border-chocolate/85 bg-whatsapp px-4 py-2.5 text-sm font-extrabold text-chocolate shadow-[0_4px_0_0_#2A1610,0_12px_26px_-8px_rgba(42,22,16,0.35)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-chocolate"
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Cotizar</span>
    </motion.a>
  )
}
