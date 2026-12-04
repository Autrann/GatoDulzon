import { MotionConfig } from 'framer-motion'
import { useMemo, useState } from 'react'
import {
  CategoryFilterBar,
  type FilterValue,
} from './components/CategoryFilterBar'
import { CreationSheet } from './components/CreationSheet'
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { LookbookGallery } from './components/LookbookGallery'
import {
  brandConfig,
  categories,
  creations,
  type Creation,
} from './data/catalog'
import { RoamingMascotProvider } from './components/MascotAnchor'

function App() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all')
  const [selectedCreation, setSelectedCreation] = useState<Creation | null>(
    null,
  )

  const categoryCounts = useMemo<Record<FilterValue, number>>(() => {
    const counts: Record<FilterValue, number> = {
      all: creations.length,
      pasteles: 0,
      panquecitos: 0,
      gelatinas: 0,
    }

    for (const item of creations) {
      counts[item.categoryId] += 1
    }

    return counts
  }, [])

  const filteredCreations = useMemo(() => {
    if (activeCategory === 'all') {
      return creations
    }
    return creations.filter((item) => item.categoryId === activeCategory)
  }, [activeCategory])

  const activeCategoryInfo = useMemo(
    () => categories.find((cat) => cat.id === activeCategory),
    [activeCategory],
  )

  const handleExploreClick = () => {
    const galleryEl = document.getElementById('lookbook')
    galleryEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <RoamingMascotProvider>
        {/* overflow-x-clip prevents horizontal bleed without breaking descendant position:sticky */}
        <div
          id="top"
          className="flex min-h-svh flex-col overflow-x-clip text-chocolate"
        >
          <Header brand={brandConfig} />

          <main className="flex-1">
            <Hero brand={brandConfig} onExploreClick={handleExploreClick} />

            <div className="relative">
              <CategoryFilterBar
                categories={categories}
                activeCategory={activeCategory}
                onChange={setActiveCategory}
                counts={categoryCounts}
              />

              <LookbookGallery
                creations={filteredCreations}
                activeCategoryInfo={activeCategoryInfo}
                onSelectCreation={setSelectedCreation}
              />
            </div>
          </main>

          <Footer brand={brandConfig} />

          <FloatingWhatsAppButton brand={brandConfig} />

          <CreationSheet
            creation={selectedCreation}
            brand={brandConfig}
            onClose={() => setSelectedCreation(null)}
          />
        </div>
      </RoamingMascotProvider>
    </MotionConfig>
  )
}

export default App
