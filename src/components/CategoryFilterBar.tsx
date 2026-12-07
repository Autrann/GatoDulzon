import { AnimatePresence, motion } from 'framer-motion'
import { CakeSlice, Cherry, Cookie, Sparkles, type LucideIcon } from 'lucide-react'
import { useRef, useState } from 'react'
import type { Category, CategoryId } from '../data/catalog'
import { MascotAnchor } from './MascotAnchor'

export type FilterValue = 'all' | CategoryId

interface CategoryFilterBarProps {
  categories: Category[]
  activeCategory: FilterValue
  onChange: (category: FilterValue) => void
  counts: Record<FilterValue, number>
}

interface SprinkleParticle {
  id: string
  x: number
  y: number
  rotate: number
  color: string
  shape: 'star' | 'pill'
}

const CATEGORY_ICONS: Record<FilterValue, LucideIcon> = {
  all: Sparkles,
  pasteles: CakeSlice,
  panquecitos: Cookie,
  gelatinas: Cherry,
}

const SPRINKLES: SprinkleParticle[] = [
  { id: 'tl', x: -16, y: -14, rotate: -28, color: '#FFE066', shape: 'star' },
  { id: 'tr', x: 16, y: -13, rotate: 24, color: '#FFB3C6', shape: 'pill' },
  { id: 'bl', x: -14, y: 12, rotate: -18, color: '#FFB3C6', shape: 'pill' },
  { id: 'br', x: 15, y: 13, rotate: 32, color: '#FFE066', shape: 'star' },
]

// Jelly spring tuned for a playful overshoot without lingering oscillation
const JELLY_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 24,
}

export function CategoryFilterBar({
  categories,
  activeCategory,
  onChange,
  counts,
}: CategoryFilterBarProps) {
  const [burstKey, setBurstKey] = useState(0)
  const dockRef = useRef<HTMLDivElement | null>(null)
  const orderedCategories = [...categories].sort((a, b) => a.order - b.order)

  const options: Array<{ id: FilterValue; label: string }> = [
    { id: 'all', label: 'Todos' },
    ...orderedCategories.map((category) => ({
      id: category.id,
      label: category.label,
    })),
  ]

  const handleSelect = (id: FilterValue) => {
    setBurstKey((prev) => prev + 1)
    onChange(id)
  }

  return (
    <div
      ref={dockRef}
      className="pointer-events-none sticky top-3 z-30 mx-auto my-2 w-full max-w-[calc(100%-1.5rem)] md:max-w-4xl"
    >
      <div className="relative mx-auto w-fit max-w-full">
        <MascotAnchor
          id="filter-dock"
          pose="asomado"
          dialogue="¡Elige tu antojo! ✨"
          dialogueAlign="left"
          observeRef={dockRef}
          sizeClassName="h-11 w-auto sm:h-12"
          className="pointer-events-none absolute -top-9 right-3 z-30 sm:-top-10 sm:right-4"
        />

        <nav
          aria-label="Filtrar creaciones por categoría"
          className="pointer-events-auto relative z-10 w-fit max-w-full rounded-full border border-chocolate/15 bg-butter/90 p-1.5 shadow-[0_14px_32px_-12px_rgba(42,22,16,0.28)] backdrop-blur-md"
        >
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full">
          {options.map((option) => {
            const isActive = activeCategory === option.id
            const Icon = CATEGORY_ICONS[option.id]

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelect(option.id)}
                className={`relative inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[0.8125rem] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate sm:px-3.5 sm:py-2 sm:text-sm ${
                  isActive
                    ? 'text-chocolate'
                    : 'text-chocolate/75 hover:bg-rose/20 hover:text-chocolate'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-category-pill"
                    transition={JELLY_SPRING}
                    className="absolute inset-0 rounded-full border border-chocolate bg-rose shadow-[0_2px_0_0_rgba(42,22,16,0.85)]"
                  />
                )}

                <AnimatePresence>
                  {isActive && burstKey > 0 && (
                    <span
                      key={`burst-${option.id}-${burstKey}`}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                    >
                      {SPRINKLES.map((particle) => (
                        <motion.svg
                          key={particle.id}
                          viewBox="0 0 12 12"
                          initial={{ opacity: 0, scale: 0.35, x: 0, y: 0, rotate: 0 }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0.4, 1.1, 0.7],
                            x: particle.x,
                            y: particle.y,
                            rotate: particle.rotate,
                          }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute size-2.5"
                        >
                          {particle.shape === 'star' ? (
                            <path
                              d="M6 0.8L7.3 4.7L11.2 6L7.3 7.3L6 11.2L4.7 7.3L0.8 6L4.7 4.7Z"
                              fill={particle.color}
                              stroke="#2A1610"
                              strokeWidth="0.9"
                            />
                          ) : (
                            <rect
                              x="2"
                              y="4.2"
                              width="8"
                              height="3.6"
                              rx="1.8"
                              fill={particle.color}
                              stroke="#2A1610"
                              strokeWidth="0.9"
                            />
                          )}
                        </motion.svg>
                      ))}
                    </span>
                  )}
                </AnimatePresence>

                <motion.span
                  key={isActive ? `icon-${option.id}-${burstKey}` : `icon-${option.id}`}
                  initial={isActive && burstKey > 0 ? { scale: 0.75, rotate: -12 } : false}
                  animate={
                    isActive && burstKey > 0
                      ? { scale: [0.75, 1.28, 0.94, 1], rotate: [-12, 10, -4, 0] }
                      : { scale: 1, rotate: 0 }
                  }
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 inline-flex shrink-0 items-center"
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                </motion.span>

                <span className="relative z-10 shrink-0">{option.label}</span>

                <span
                  className={`relative z-10 shrink-0 rounded-full px-1.5 py-0.5 text-[0.7rem] leading-none font-bold ${
                    isActive
                      ? 'bg-butter/85 text-chocolate'
                      : 'bg-chocolate/8 text-chocolate/60'
                  }`}
                >
                  {counts[option.id]}
                </span>
              </button>
            )
          })}
        </div>
        </nav>
      </div>
    </div>
  )
}
