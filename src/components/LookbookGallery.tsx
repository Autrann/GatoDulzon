import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import type { Category, Creation } from '../data/catalog'
import { useRoamingMascot } from '../hooks/useRoamingMascot'
import { CreationCard } from './CreationCard'
import { CuteSparkle } from './CuteDecorations'

interface LookbookGalleryProps {
  creations: Creation[]
  activeCategoryInfo?: Category
  onSelectCreation: (creation: Creation) => void
}

interface IndexedCreation {
  creation: Creation
  index: number
}

export function LookbookGallery({
  creations,
  activeCategoryInfo,
  onSelectCreation,
}: LookbookGalleryProps) {
  const { refreshAnchors } = useRoamingMascot()
  const filterKey = activeCategoryInfo?.id ?? 'all'

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      refreshAnchors()
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [filterKey, creations.length, refreshAnchors])

  const leftColumn: IndexedCreation[] = []
  const rightColumn: IndexedCreation[] = []

  creations.forEach((creation, index) => {
    if (index % 2 === 0) {
      leftColumn.push({ creation, index })
    } else {
      rightColumn.push({ creation, index })
    }
  })

  const renderColumn = (
    items: IndexedCreation[],
    dialogueAlign: 'left' | 'right',
  ) => (
    <div className="flex min-w-0 flex-1 flex-col gap-4 md:gap-5">
      <AnimatePresence mode="popLayout">
        {items.map(({ creation, index }) => {
          const isStrategicHost = index % 3 === 0

          const mascotDialogue = isStrategicHost
            ? index % 6 === 3
              ? 'Toca para ver qué lleva ✨'
              : `¡Mira este de ${creation.variationTag}! 🍰`
            : undefined

          return (
            <CreationCard
              key={creation.id}
              creation={creation}
              index={index}
              mascotAnchorId={
                isStrategicHost ? `card-${creation.id}` : undefined
              }
              mascotDialogue={mascotDialogue}
              mascotDialogueAlign={dialogueAlign}
              onSelectCreation={onSelectCreation}
            />
          )
        })}
      </AnimatePresence>
    </div>
  )

  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-heading"
      className="mx-auto w-full max-w-lg scroll-mt-20 px-4 pt-5 pb-4 sm:px-6 md:max-w-4xl md:pt-7"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-2">
            <h2
              id="lookbook-heading"
              className="font-display text-[clamp(1.35rem,1.15rem+1vw,1.85rem)] font-extrabold text-chocolate"
            >
              {activeCategoryInfo ? activeCategoryInfo.label : 'Nuestro Lookbook'}
            </h2>
            <CuteSparkle
              variant="star"
              color="#FFE066"
              delay={0.4}
              className="size-4"
            />
            <CuteSparkle
              variant="heart"
              color="#FFB3C6"
              delay={1.3}
              className="size-3.5"
            />
          </div>
          <p className="mt-1 max-w-[54ch] text-sm text-chocolate/70">
            {activeCategoryInfo
              ? activeCategoryInfo.description
              : 'Explora nuestras creaciones artesanales y toca cualquier postre para ver sus detalles.'}
          </p>
        </div>

        <span className="rounded-full border border-rose/55 bg-white px-2.5 py-1 text-xs font-bold tracking-wide text-chocolate/75">
          {creations.length}{' '}
          {creations.length === 1 ? 'creación' : 'creaciones'}
        </span>
      </div>

      {creations.length > 0 ? (
        <div className="flex items-start gap-3.5 md:gap-5">
          {renderColumn(leftColumn, 'right')}
          {renderColumn(rightColumn, 'left')}
        </div>
      ) : (
        <div className="rounded-3xl border-2 border-rose/50 bg-white px-6 py-10 text-center shadow-[0_5px_0_rgba(255,179,198,0.4)]">
          <p className="font-display text-lg font-semibold text-chocolate">
            Muy pronto sumaremos creaciones aquí.
          </p>
          <p className="mt-1 text-sm text-chocolate/70">
            Explora otra categoría para seguir descubriendo sabores.
          </p>
        </div>
      )}
    </section>
  )
}
