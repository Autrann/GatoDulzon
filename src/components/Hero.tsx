import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import type { BrandConfig } from '../data/catalog'
import { CuteSparkle } from './CuteDecorations'
import { Mascot } from './Mascot'

interface HeroProps {
  brand: BrandConfig
  onExploreClick: () => void
}

export function Hero({ brand, onExploreClick }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-lg px-4 pt-1 pb-3 sm:px-6 md:max-w-4xl md:pb-5"
    >
      <div className="relative overflow-hidden rounded-3xl border-2 border-rose/55 bg-rose/28 px-5 py-5 shadow-[0_6px_0_rgba(255,179,198,0.4)] sm:px-7 sm:py-7 md:grid md:grid-cols-[1.2fr_0.95fr] md:items-center md:gap-7 md:px-9 md:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-vanilla/40 blur-2xl"
        />

        <CuteSparkle
          variant="star"
          color="#FFE066"
          className="absolute top-3.5 right-4 size-4"
        />
        <CuteSparkle
          variant="heart"
          color="#FFB3C6"
          delay={1.1}
          className="absolute bottom-3.5 left-4 size-3.5 opacity-85"
        />

        <div className="relative z-10 flex flex-col items-start">
          <span className="inline-flex -rotate-1 items-center gap-1.5 rounded-full border border-chocolate/75 bg-vanilla px-3 py-1 text-[0.72rem] font-bold tracking-wide text-chocolate shadow-[2px_2px_0_0_#2A1610]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Repostería artesanal bajo pedido
          </span>

          <h1
            id="hero-heading"
            className="mt-3 font-display text-[clamp(1.7rem,1.2rem+2.5vw,2.75rem)] font-extrabold tracking-tight text-chocolate"
          >
            Postres hechos a mano para celebrar rico.
          </h1>

          <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-chocolate/80 sm:text-[0.95rem]">
            Diseños personalizados bajo pedido, horneados con ingredientes
            reales y detalles únicos.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={onExploreClick}
              className="group inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-chocolate px-4.5 py-2 text-sm font-bold text-butter shadow-[0_5px_14px_-6px_rgba(42,22,16,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-chocolate/92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate"
            >
              Explorar lookbook
              <ArrowDown
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <span className="text-xs font-semibold text-chocolate/65">
              {brand.orderLeadTime}
            </span>
          </div>
        </div>

        <div
          id="mascot-slot"
          data-mascot-slot="hero"
          className="relative z-10 mt-5 grid grid-cols-[auto_1fr] items-center gap-3 md:mt-0 md:flex md:flex-col-reverse md:items-center md:gap-3.5"
        >
          <div className="relative flex items-center justify-center pt-5 md:pt-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute size-24 rounded-full bg-butter/85 blur-lg sm:size-32"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.82, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Mascot
                  pose="saludo"
                  interactive
                  priority
                  sizeClassName="size-24 sm:size-32 md:size-36"
                />
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 360,
              damping: 22,
              delay: 0.24,
            }}
            className="relative rounded-2xl border border-chocolate/20 bg-white px-3.5 py-2.5 text-xs leading-snug font-semibold text-chocolate shadow-[0_4px_0_rgba(255,179,198,0.65)] sm:text-[0.8125rem] md:max-w-[17rem] md:text-center"
          >
            <span
              aria-hidden="true"
              className="absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 rotate-45 border-b border-l border-chocolate/20 bg-white md:top-auto md:-bottom-1.5 md:left-1/2 md:-translate-x-1/2 md:translate-y-0 md:border-t-0 md:border-r md:border-b md:border-l-0"
            />
            <p className="relative z-10">
              ¡Bienvenido! Navega por nuestros pastelitos hechos con amor y si
              gustas mándanos mensajito con tu idea!
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
