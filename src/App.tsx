import { Sparkles } from 'lucide-react'
import { brandConfig, categories, creations } from './data/catalog'

function App() {
  return (
    <main className="min-h-svh bg-butter text-chocolate px-5 py-12 flex items-center justify-center">
      <section className="w-full max-w-md rounded-3xl border-2 border-chocolate/15 bg-white/75 p-7 shadow-editorial">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-chocolate/20 bg-vanilla px-3 py-1 text-xs font-bold tracking-wide text-chocolate">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Fase 1 · Setup Listo
        </span>

        <h1 className="mt-4 font-display text-[clamp(2rem,1.25rem+3.5vw,3rem)] font-extrabold tracking-tight text-chocolate">
          {brandConfig.name}
        </h1>

        <p className="mt-3 max-w-[60ch] text-base text-chocolate/80">
          {brandConfig.shortBio}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span
              key={category.id}
              className="rounded-full bg-rose/50 px-3 py-1 text-xs font-semibold text-chocolate"
            >
              {category.label}
            </span>
          ))}
        </div>

        <p className="mt-6 text-xs font-semibold text-chocolate/65">
          Catálogo base cargado: {creations.length} creaciones en{' '}
          {categories.length} categorías.
        </p>
      </section>
    </main>
  )
}

export default App
