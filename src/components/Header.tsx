import type { BrandConfig } from '../data/catalog'
import { InstagramIcon } from './InstagramIcon'

interface HeaderProps {
  brand: BrandConfig
}

export function Header({ brand }: HeaderProps) {
  return (
    <header className="mx-auto flex w-full max-w-lg items-center justify-between px-4 pt-5 pb-3 sm:px-6 md:max-w-4xl">
      <a
        href="#top"
        className="group inline-flex items-baseline gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chocolate"
      >
        <span className="font-display text-[clamp(1.35rem,1.15rem+0.9vw,1.75rem)] font-extrabold tracking-tight text-chocolate">
          {brand.name}
        </span>
      </a>

      <a
        href={brand.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram de ${brand.name} (${brand.instagramHandle})`}
        className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-full border border-chocolate/15 bg-white/75 px-3 py-2 text-chocolate transition-colors duration-200 hover:border-chocolate/35 hover:bg-rose/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate"
      >
        <InstagramIcon className="size-[1.125rem]" />
        <span className="hidden text-xs font-semibold tracking-wide sm:inline">
          {brand.instagramHandle}
        </span>
      </a>
    </header>
  )
}
