import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Creation } from '../data/catalog'
import { Mascot } from './Mascot'

interface CreationCardProps {
  creation: Creation
  index: number
  isPriority?: boolean
  onSelectCreation: (creation: Creation) => void
}

function getStickerTone(tag: string): string {
  const normalized = tag.trim().toLowerCase()
  if (normalized === 'personajes' || normalized === 'edición especial') {
    return 'bg-rose text-chocolate'
  }
  return 'bg-vanilla text-chocolate'
}

export function CreationCard({
  creation,
  index,
  isPriority = false,
  onSelectCreation,
}: CreationCardProps) {
  const isFeatured = creation.featured
  const stickerTone = getStickerTone(creation.variationTag)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.32,
        delay: Math.min(index * 0.05, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={
        isFeatured
          ? 'relative col-span-2 mt-7 aspect-[4/5] sm:mt-9 md:col-span-2 md:aspect-[4/3]'
          : 'relative col-span-1 aspect-square'
      }
    >
      {isFeatured && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            type: 'spring',
            stiffness: 320,
            damping: 24,
            delay: 0.1,
          }}
          className="pointer-events-none absolute -top-10 right-4 z-0 sm:-top-12 sm:right-6"
        >
          <Mascot pose="asomado" sizeClassName="size-16 sm:size-20" />
        </motion.div>
      )}

      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 520, damping: 30 }}
        onClick={() => onSelectCreation(creation)}
        aria-label={`Ver detalles de ${creation.name}`}
        className="group relative z-10 flex size-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-chocolate/12 bg-chocolate/5 text-start shadow-editorial transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-chocolate"
      >
        <img
          src={creation.imageUrl}
          alt={creation.imageAlt}
          fetchPriority={isPriority ? 'high' : undefined}
          loading={isPriority ? undefined : 'lazy'}
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate/85 via-chocolate/28 to-transparent"
        />

        <div className="relative z-10 p-3 sm:p-4">
          <span
            className={`inline-block -rotate-2 rounded-full border border-chocolate/80 px-2.5 py-0.5 text-[0.7rem] font-bold tracking-wide shadow-[2px_2px_0_0_#2A1610] sm:px-3 sm:py-1 sm:text-xs ${stickerTone}`}
          >
            {creation.variationTag}
          </span>
        </div>

        <div className="relative z-10 flex flex-col gap-1.5 p-3.5 sm:p-5">
          <h3
            className={`font-display font-extrabold text-butter drop-shadow-[0_1px_10px_rgba(42,22,16,0.45)] ${
              isFeatured
                ? 'text-[clamp(1.25rem,1.05rem+1.1vw,1.75rem)] leading-[1.12]'
                : 'text-[clamp(0.95rem,0.85rem+0.5vw,1.15rem)] leading-[1.18]'
            }`}
          >
            {creation.name}
          </h3>

          <span className="inline-flex items-center gap-1 text-[0.75rem] font-semibold tracking-wide text-butter/90 sm:text-xs">
            <span>Ver detalles</span>
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </motion.button>
    </motion.article>
  )
}
