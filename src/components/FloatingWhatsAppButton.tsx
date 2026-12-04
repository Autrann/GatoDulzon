import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import type { BrandConfig } from '../data/catalog'
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp'
import { Mascot } from './Mascot'

interface FloatingWhatsAppButtonProps {
  brand: BrandConfig
}

const PEEK_SCROLL_THRESHOLD = 0.35

export function FloatingWhatsAppButton({ brand }: FloatingWhatsAppButtonProps) {
  const { scrollYProgress } = useScroll()
  const [showMascot, setShowMascot] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const shouldShow = latest > PEEK_SCROLL_THRESHOLD
    if (shouldShow !== showMascot) {
      setShowMascot(shouldShow)
    }
  })

  return (
    <div
      data-mascot-slot="fab"
      className="fixed right-5 bottom-5 z-30 flex flex-col items-end"
    >
      <AnimatePresence>
        {showMascot && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 18, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="pointer-events-none relative z-20 -mb-2.5 mr-1.5"
          >
            <Mascot pose="asomado" sizeClassName="h-12 w-auto" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={buildGeneralWhatsAppUrl(brand)}
        target="_blank"
        rel="noopener noreferrer"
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
        className="relative z-10 inline-flex min-h-12 items-center gap-2 rounded-full border border-chocolate/85 bg-whatsapp px-4 py-2.5 text-sm font-extrabold text-chocolate shadow-[0_4px_0_0_#2A1610,0_12px_26px_-8px_rgba(42,22,16,0.35)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-chocolate"
      >
        <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Cotizar</span>
      </motion.a>
    </div>
  )
}
