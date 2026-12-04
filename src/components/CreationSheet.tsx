import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import {
  CakeSlice,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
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
  if (
    normalized === 'personajes' ||
    normalized === 'edición especial' ||
    normalized === 'floral'
  ) {
    return 'bg-rose text-chocolate'
  }
  return 'bg-vanilla text-chocolate'
}

interface CreationCarouselProps {
  creation: Creation
}

function CreationCarousel({ creation }: CreationCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [liveStatus, setLiveStatus] = useState('')
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({})

  const images = creation.images
  const hasMultiple = images.length > 1

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current
      if (!track) return

      const clamped = (index + images.length) % images.length
      setActiveSlide(clamped)
      setLiveStatus(`Foto ${clamped + 1} de ${images.length}`)

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    },
    [images.length],
  )

  const handleTrackScroll = () => {
    if (!hasMultiple || rafRef.current !== null) return

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null
      const track = trackRef.current
      if (!track || track.clientWidth === 0) return

      const nearest = Math.round(track.scrollLeft / track.clientWidth)
      const clamped = Math.max(0, Math.min(images.length - 1, nearest))
      setActiveSlide((prev) => {
        if (prev !== clamped) {
          setLiveStatus(`Foto ${clamped + 1} de ${images.length}`)
        }
        return clamped
      })
    })
  }

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  return (
    <div
      role={hasMultiple ? 'region' : undefined}
      aria-roledescription={hasMultiple ? 'carousel' : undefined}
      aria-label={hasMultiple ? `Fotos de ${creation.name}` : undefined}
      onPointerDownCapture={(event) => event.stopPropagation()}
      className="relative"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-chocolate/12 bg-chocolate/5">
        {hasMultiple && (
          <div className="pointer-events-none absolute inset-x-2.5 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              aria-label="Foto anterior"
              className="pointer-events-auto inline-flex size-9 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-chocolate/20 bg-butter/90 text-chocolate shadow-sm backdrop-blur-xs transition-colors hover:bg-vanilla focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              aria-label="Foto siguiente"
              className="pointer-events-auto inline-flex size-9 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-chocolate/20 bg-butter/90 text-chocolate shadow-sm backdrop-blur-xs transition-colors hover:bg-vanilla focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          tabIndex={hasMultiple ? 0 : undefined}
          role={hasMultiple ? 'group' : undefined}
          aria-label={hasMultiple ? 'Galería deslizable de fotos' : undefined}
          className={`no-scrollbar flex size-full touch-pan-x snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${
            hasMultiple ? '' : 'overflow-x-hidden'
          }`}
        >
          {images.map((src, idx) => (
            <div
              key={`${creation.id}-slide-${idx}`}
              role={hasMultiple ? 'group' : undefined}
              aria-roledescription={hasMultiple ? 'slide' : undefined}
              aria-label={
                hasMultiple ? `${idx + 1} de ${images.length}` : undefined
              }
              className="size-full shrink-0 basis-full snap-center"
            >
              {!failedImages[idx] ? (
                <img
                  src={src}
                  alt={
                    hasMultiple
                      ? `${creation.imageAlt} (${idx + 1} de ${images.length})`
                      : creation.imageAlt
                  }
                  draggable={false}
                  decoding="async"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [idx]: true }))
                  }
                  className="size-full select-none object-cover"
                />
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-butter via-rose/20 to-vanilla/30 text-chocolate/55">
                  <CakeSlice className="size-10" aria-hidden="true" />
                  <span className="font-display text-sm font-semibold">
                    Foto muy pronto
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <span
          className={`pointer-events-none absolute top-3 left-3 z-20 inline-block -rotate-2 rounded-full border border-chocolate/80 px-3 py-1 text-xs font-bold tracking-wide shadow-[2px_2px_0_0_#2A1610] ${getStickerTone(creation.variationTag)}`}
        >
          {creation.variationTag}
        </span>
      </div>

      {hasMultiple && (
        <>
          <p className="sr-only" role="status" aria-live="polite">
            {liveStatus}
          </p>

          <nav
            aria-label="Elegir foto"
            className="mt-2.5 flex items-center justify-center gap-1"
          >
            {images.map((src, idx) => {
              const isCurrent = idx === activeSlide
              return (
                <button
                  key={`${src}-dot-${idx}`}
                  type="button"
                  aria-label={`Ir a foto ${idx + 1} de ${images.length}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => scrollToSlide(idx)}
                  className="inline-flex min-h-6 min-w-6 cursor-pointer touch-manipulation items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-200 ${
                      isCurrent
                        ? 'w-5 bg-chocolate'
                        : 'w-2 bg-chocolate/25 hover:bg-chocolate/45'
                    }`}
                  />
                </button>
              )
            })}
          </nav>
        </>
      )}
    </div>
  )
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
              className="absolute top-3.5 right-3.5 z-30 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-chocolate/15 bg-butter/90 text-chocolate shadow-sm backdrop-blur-xs transition-colors duration-200 hover:bg-rose/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate md:top-4 md:right-4"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="overscroll-contain flex-1 overflow-y-auto px-5 pt-2 pb-6 sm:px-6 md:pt-6">
              <CreationCarousel key={creation.id} creation={creation} />

              <div className="mt-4">
                <h2
                  id="creation-sheet-title"
                  className="font-display text-[clamp(1.35rem,1.1rem+1.1vw,1.85rem)] font-extrabold text-chocolate"
                >
                  {creation.name}
                </h2>
                <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-chocolate/80 sm:text-[0.95rem]">
                  {creation.shortDescription}
                </p>
              </div>

              {creation.specs.length > 0 && (
                <div className="mt-5">
                  <h3 className="inline-flex items-center gap-1.5 font-sans text-xs font-bold tracking-wider text-chocolate/65 uppercase">
                    <Sparkles
                      className="size-3.5 text-chocolate/70"
                      aria-hidden="true"
                    />
                    Ficha de detalles
                  </h3>

                  <dl className="mt-2.5 grid grid-cols-2 gap-2.5">
                    {creation.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-2xl border border-rose/50 bg-butter p-2.5 shadow-[0_2px_0_rgba(255,179,198,0.28)]"
                      >
                        <dt className="text-[0.65rem] font-extrabold tracking-wider text-chocolate/55 uppercase">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-xs leading-snug font-semibold text-chocolate">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {creation.highlights.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-sans text-xs font-bold tracking-wider text-chocolate/65 uppercase">
                    Qué incluye
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {creation.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-full border border-chocolate/15 bg-white px-3 py-1 text-xs font-semibold text-chocolate"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 rounded-2xl border border-chocolate/10 bg-rose/18 p-4">
                <p className="text-xs font-bold tracking-wide text-chocolate">
                  ¿Para cuántas personas aprox.?{' '}
                  <span className="font-medium text-chocolate/60">
                    (opcional)
                  </span>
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
