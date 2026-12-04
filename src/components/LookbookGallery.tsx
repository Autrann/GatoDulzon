import { AnimatePresence } from 'framer-motion'
import type { Category, Creation } from '../data/catalog'
import { CreationCard } from './CreationCard'

interface LookbookGalleryProps {
  creations: Creation[]
  activeCategoryInfo?: Category
  onSelectCreation: (creation: Creation) => void
}

export function LookbookGallery({
  creations,
  activeCategoryInfo,
  onSelectCreation,
}: LookbookGalleryProps) {
  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-heading"
      className="mx-auto w-full max-w-lg scroll-mt-20 px-4 pt-6 pb-4 sm:px-6 md:max-w-4xl md:pt-8"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2
            id="lookbook-heading"
            className="font-display text-[clamp(1.35rem,1.15rem+1vw,1.85rem)] font-extrabold text-chocolate"
          >
            {activeCategoryInfo ? activeCategoryInfo.label : 'Nuestro Lookbook'}
          </h2>
          <p className="mt-1 max-w-[54ch] text-sm text-chocolate/70">
            {activeCategoryInfo
              ? activeCategoryInfo.description
              : 'Explora nuestras creaciones artesanales y toca cualquier postre para ver sus detalles.'}
          </p>
        </div>

        <span className="text-xs font-semibold tracking-wide text-chocolate/55">
          {creations.length}{' '}
          {creations.length === 1 ? 'creación' : 'creaciones'}
        </span>
      </div>

      {creations.length > 0 ? (
        <div className="grid grid-cols-2 gap-3.5 md:grid-flow-dense md:grid-cols-3 md:gap-5">
          <AnimatePresence mode="popLayout">
            {creations.map((creation, index) => (
              <CreationCard
                key={creation.id}
                creation={creation}
                index={index}
                isPriority={index === 0}
                onSelectCreation={onSelectCreation}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="rounded-3xl border border-chocolate/12 bg-white/70 px-6 py-12 text-center">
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
