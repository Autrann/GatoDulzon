import { ArrowDown, Sparkles } from 'lucide-react'
import type { BrandConfig } from '../data/catalog'

interface HeroProps {
  brand: BrandConfig
  onExploreClick: () => void
}

export function Hero({ brand, onExploreClick }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-lg px-4 pt-2 pb-6 sm:px-6 md:max-w-4xl md:pb-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-chocolate/12 bg-rose/30 px-6 py-7 shadow-editorial sm:px-8 sm:py-9 md:grid md:grid-cols-[1.35fr_0.85fr] md:items-center md:gap-8 md:px-10 md:py-11">
        {/* Decoración sutil editorial */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-44 rounded-full bg-vanilla/35 blur-2xl"
        />

        <div className="relative z-10 flex flex-col items-start">
          <span className="inline-flex -rotate-1 items-center gap-1.5 rounded-full border border-chocolate/75 bg-vanilla px-3 py-1 text-xs font-bold tracking-wide text-chocolate shadow-[2px_2px_0_0_#2A1610]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Repostería artesanal bajo pedido
          </span>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-[clamp(1.95rem,1.25rem+3.2vw,3.15rem)] font-extrabold tracking-tight text-chocolate"
          >
            Postres hechos a mano para celebrar rico.
          </h1>

          <p className="mt-3 max-w-[46ch] text-[0.95rem] leading-relaxed text-chocolate/80 sm:text-base">
            Diseños personalizados bajo pedido: elige tu estilo favorito en el
            lookbook y cotizamos cada detalle directo contigo.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreClick}
              className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-chocolate px-5 py-2.5 text-sm font-bold text-butter shadow-[0_6px_18px_-8px_rgba(42,22,16,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-chocolate/92 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate"
            >
              Explorar lookbook
              <ArrowDown
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <span className="text-xs font-semibold text-chocolate/65">
              {brand.orderLeadTime}
            </span>
          </div>
        </div>

        {/* Espacio reservado limpio para la mascota (Fase 4) */}
        <div
          id="mascot-slot"
          data-mascot-slot="hero"
          aria-label={`Espacio reservado para ${brand.mascotName}`}
          className="relative z-10 mt-6 flex min-h-36 items-center justify-center rounded-2xl border border-dashed border-chocolate/20 bg-butter/70 p-4 text-center backdrop-blur-xs md:mt-0 md:min-h-56"
        >
          <div className="flex flex-col items-center gap-1.5 text-chocolate/55">
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-rose/35 font-display text-lg font-extrabold text-chocolate/70">
              GD
            </span>
            <span className="font-display text-sm font-semibold text-chocolate/70">
              {brand.mascotName}
            </span>
            <span className="text-[0.72rem] font-medium tracking-wide">
              Ilustración en camino
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
