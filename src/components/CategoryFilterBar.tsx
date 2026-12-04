import { motion } from 'framer-motion'
import type { Category, CategoryId } from '../data/catalog'

export type FilterValue = 'all' | CategoryId

interface CategoryFilterBarProps {
  categories: Category[]
  activeCategory: FilterValue
  onChange: (category: FilterValue) => void
  counts: Record<FilterValue, number>
}

export function CategoryFilterBar({
  categories,
  activeCategory,
  onChange,
  counts,
}: CategoryFilterBarProps) {
  const orderedCategories = [...categories].sort((a, b) => a.order - b.order)

  const options: Array<{ id: FilterValue; label: string }> = [
    { id: 'all', label: 'Todos' },
    ...orderedCategories.map((category) => ({
      id: category.id,
      label: category.label,
    })),
  ]

  return (
    <div className="sticky top-0 z-20 border-y border-chocolate/10 bg-butter/90 backdrop-blur-md">
      <nav
        aria-label="Filtrar creaciones por categoría"
        className="mx-auto w-full max-w-lg px-4 py-3 sm:px-6 md:max-w-4xl"
      >
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-0.5">
          {options.map((option) => {
            const isActive = activeCategory === option.id

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange(option.id)}
                className={`relative inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate ${
                  isActive
                    ? 'text-butter'
                    : 'border border-chocolate/12 bg-white/75 text-chocolate/80 hover:border-chocolate/25 hover:bg-rose/25 hover:text-chocolate'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-category-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-chocolate"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
                <span
                  className={`relative z-10 text-[0.72rem] font-bold ${
                    isActive ? 'text-vanilla' : 'text-chocolate/50'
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
  )
}
