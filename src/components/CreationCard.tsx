import { motion } from 'framer-motion'
import { ArrowUpRight, CakeSlice, Images } from 'lucide-react'
import { useRef, useState } from 'react'
import type { Creation } from '../data/catalog'
import { MascotAnchor, type DialogueAlign } from './MascotAnchor'

interface CreationCardProps {
  creation: Creation
  index: number
  mascotAnchorId?: string
  mascotDialogue?: string
  mascotDialogueAlign?: DialogueAlign
  onSelectCreation: (creation: Creation) => void
}

function getStickerTone(tag: string): string {
  const normalized = tag.trim().toLowerCase()
  if (
    normalized === 'temático' ||
    normalized === 'edición especial' ||
    normalized === 'floral'
  ) {
    return 'bg-rose text-chocolate'
  }
  return 'bg-vanilla text-chocolate'
}

export function CreationCard({
  creation,
  index,
  mascotAnchorId,
  mascotDialogue,
  mascotDialogueAlign = 'left',
  onSelectCreation,
}: CreationCardProps) {
  const stickerTone = getStickerTone(creation.variationTag)
  const cardRef = useRef<HTMLElement | null>(null)
  const [imageFailed, setImageFailed] = useState(false)

  const coverImage = creation.images[0]
  const photoCount = creation.images.length

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index * 0.04, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative w-full overflow-visible ${mascotAnchorId ? 'mt-11 sm:mt-13' : ''}`}
    >
      {mascotAnchorId && (
        <MascotAnchor
          id={mascotAnchorId}
          pose="asomado"
          dialogue={mascotDialogue}
          dialogueAlign={mascotDialogueAlign}
          observeRef={cardRef}
          sizeClassName="h-16 w-auto sm:h-20"
          className="pointer-events-none absolute -top-14 right-3 z-30 sm:-top-[70px] sm:right-5"
        />
      )}

      <motion.button
        type="button"
        whileTap={{ scale: 0.96, rotate: -0.5 }}
        transition={{ type: 'spring', stiffness: 520, damping: 28 }}
        onClick={() => onSelectCreation(creation)}
        aria-label={`Ver detalles de ${creation.name}`}
        className="group relative z-10 flex w-full cursor-pointer flex-col rounded-3xl border-2 border-rose/60 bg-white p-2 text-start shadow-[0_5px_0_rgba(255,179,198,0.45)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-chocolate sm:p-2.5"
      >
        <div className="flex w-full flex-col rounded-[1.25rem] border border-dashed border-rose/45 p-1.5 sm:p-2">
          <div className="relative w-full overflow-hidden rounded-2xl bg-butter">
            {coverImage && !imageFailed ? (
              <img
                src={coverImage}
                alt={`${creation.name} - El Gato Dulzón San Luis Potosí`}
                loading="lazy"
                decoding="async"
                onError={() => setImageFailed(true)}
                className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex aspect-square w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-butter via-rose/20 to-vanilla/30 p-3 text-chocolate/55">
                <CakeSlice className="size-8" aria-hidden="true" />
                <span className="font-display text-xs font-semibold">
                  Foto muy pronto
                </span>
              </div>
            )}

            <motion.span
              initial={{ rotate: -8, scale: 0.85 }}
              whileInView={{ rotate: [-8, 3, -2], scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute top-2 left-2 z-20 inline-block rounded-full border border-chocolate/80 px-2.5 py-0.5 text-[0.68rem] font-bold tracking-wide shadow-[2px_2px_0_0_#2A1610] sm:top-2.5 sm:left-2.5 sm:px-3 sm:py-1 sm:text-xs ${stickerTone}`}
            >
              {creation.variationTag}
            </motion.span>

            {photoCount > 1 && (
              <span
                aria-label={`${photoCount} fotos disponibles`}
                className="absolute right-2 bottom-2 z-20 inline-flex items-center gap-1 rounded-full border border-chocolate/20 bg-butter/92 px-2 py-0.5 text-[0.68rem] font-bold text-chocolate shadow-xs backdrop-blur-xs sm:right-2.5 sm:bottom-2.5"
              >
                <Images className="size-3" aria-hidden="true" />
                <span>{photoCount}</span>
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1 px-1.5 pt-2.5 pb-1 sm:px-2 sm:pt-3">
            <h3 className="font-display text-[clamp(0.9rem,0.82rem+0.48vw,1.08rem)] leading-[1.2] font-extrabold text-chocolate">
              {creation.name}
            </h3>

            <div className="mt-0.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[0.72rem] font-bold tracking-wide text-chocolate/70 group-hover:text-chocolate sm:text-xs">
                <span>Ver detalles</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>

              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="size-3.5 shrink-0 text-rose"
              >
                <path
                  d="M8 13.5S2.8 10.2 2.8 6.2C2.8 4.4 4.1 3.2 5.7 3.2C6.8 3.2 7.6 3.8 8 4.5C8.4 3.8 9.2 3.2 10.3 3.2C11.9 3.2 13.2 4.4 13.2 6.2C13.2 10.2 8 13.5 8 13.5Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
        </div>
      </motion.button>
    </motion.article>
  )
}
