import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { MessageCircle, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { BrandConfig, Creation } from '../data/catalog'
import {
  buildCreationWhatsAppUrl,
  SERVING_OPTIONS,
  type ServingOption,
} from '../utils/whatsapp'
import { Mascot } from './Mascot'

interface CreationSheetProps {
  creation: Creation | null
  brand: BrandConfig
  onClose: () => void
}

const SHEET_SPRING = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 32,
  mass: 0.9,
}

function getStickerTone(tag: string): string {
  const normalized = tag.trim().toLowerCase()
  if (normalized === 'personajes' || normalized === 'edición especial') {
    return 'bg-rose text-chocolate'
  }
  return 'bg-vanilla text-chocolate'
}

export function CreationSheet({
  creation,
  brand,
  onClose,
}: CreationSheetProps) {
  const [selection, setSelection] = useState<{
    creationId: string
    servings: ServingOption
  } | null>(null)

  const selectedServings =
    creation && selection?.creationId === creation.id
      ? selection.servings
      : null

  useEffect(() => {
    if (!creation) return

    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [creation, onClose])

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.y > 110 || info.velocity.y > 500) {
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {creation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="creation-sheet-title"
          className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-chocolate/40 backdrop-blur-xs"
          />

          <motion.div
            key={creation.id}
            initial={{ y: '100%', opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.9 }}
            transition={SHEET_SPRING}
            drag="y"
            dragConstraints={{ top: 0 }}
            dragElastic={{ top: 0.06, bottom: 0.45 }}
            onDragEnd={handleDragEnd}
            className="relative z-10 flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-t-[2rem] border border-chocolate/15 bg-butter shadow-[0_-18px_50px_-14px_rgba(42,22,16,0.32)] md:max-h-[88svh] md:max-w-xl md:rounded-[2rem] md:shadow-[0_28px_70px_-20px_rgba(42,22,16,0.4)]"
          >
            <div className="flex shrink-0 items-center justify-center pt-3 pb-2 md:hidden">
              <span
                aria-hidden="true"
                className="h-1.5 w-11 rounded-full bg-chocolate/20"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalles"
              className="absolute top-3.5 right-3.5 z-20 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-chocolate/15 bg-butter/90 text-chocolate shadow-sm backdrop-blur-xs transition-colors duration-200 hover:bg-rose/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate md:top-4 md:right-4"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="overscroll-contain flex-1 overflow-y-auto px-5 pt-2 pb-6 sm:px-6 md:pt-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-chocolate/12 bg-chocolate/5">
                <img
                  src={creation.imageUrl}
                  alt={creation.imageAlt}
                  className="size-full object-cover"
                />
                <span
                  className={`absolute top-3 left-3 inline-block -rotate-2 rounded-full border border-chocolate/80 px-3 py-1 text-xs font-bold tracking-wide shadow-[2px_2px_0_0_#2A1610] ${getStickerTone(creation.variationTag)}`}
                >
                  {creation.variationTag}
                </span>
              </div>

              <div className="mt-5">
                <h2
                  id="creation-sheet-title"
                  className="font-display text-[clamp(1.4rem,1.15rem+1.1vw,1.9rem)] font-extrabold text-chocolate"
                >
                  {creation.name}
                </h2>
                <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-chocolate/80 sm:text-[0.95rem]">
                  {creation.shortDescription}
                </p>
              </div>

              <div className="mt-5">
                <h3 className="inline-flex items-center gap-1.5 font-sans text-xs font-bold tracking-wider text-chocolate/65 uppercase">
                  <Sparkles className="size-3.5 text-chocolate/70" aria-hidden="true" />
                  Qué incluye / Detalles
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {creation.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="rounded-full border border-chocolate/15 bg-butter px-3 py-1.5 text-xs font-semibold text-chocolate shadow-[0_1px_0_0_rgba(42,22,16,0.06)]"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-chocolate/10 bg-rose/18 p-4">
                <p className="text-xs font-bold tracking-wide text-chocolate">
                  ¿Para cuántas personas aprox.?{' '}
                  <span className="font-medium text-chocolate/60">(opcional)</span>
                </p>

                <div
                  role="group"
                  aria-label="Cantidad aproximada de personas"
                  className="mt-2.5 flex flex-wrap gap-2"
                >
                  {SERVING_OPTIONS.map((option) => {
                    const isSelected = selectedServings === option

                    return (
                      <motion.button
                        key={option}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelection((current) =>
                            current?.creationId === creation.id &&
                            current.servings === option
                              ? null
                              : { creationId: creation.id, servings: option },
                          )
                        }
                        className={`min-h-9 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate ${
                          isSelected
                            ? 'border-chocolate bg-vanilla text-chocolate shadow-[2px_2px_0_0_#2A1610]'
                            : 'border-chocolate/15 bg-butter text-chocolate/80 hover:border-chocolate/35 hover:bg-white'
                        }`}
                      >
                        {option}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5 border-t border-chocolate/10 bg-butter/95 px-4 py-3.5 backdrop-blur-xs sm:gap-3 sm:px-6">
              <motion.div
                aria-hidden="true"
                animate={{ x: [0, 3, 0], rotate: [0, 3, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: 'easeInOut',
                }}
                className="shrink-0"
              >
                <Mascot pose="senala" sizeClassName="size-12 sm:size-14" />
              </motion.div>

              <motion.a
                href={buildCreationWhatsAppUrl(
                  brand,
                  creation,
                  selectedServings,
                )}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-chocolate/85 bg-whatsapp px-4 py-3 text-sm font-extrabold text-chocolate shadow-[0_3px_0_0_#2A1610] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate sm:px-5 sm:text-[0.95rem]"
              >
                <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
                <span>Cotizar este diseño por WhatsApp</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
