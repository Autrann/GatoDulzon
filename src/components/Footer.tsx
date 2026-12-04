import { Clock } from 'lucide-react'
import type { BrandConfig } from '../data/catalog'
import { InstagramIcon } from './InstagramIcon'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  brand: BrandConfig
}

export function Footer({ brand }: FooterProps) {
  return (
    <footer className="mt-14 border-t border-chocolate/12 bg-rose/15">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-5 px-4 py-9 sm:px-6 md:max-w-4xl md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="font-display text-lg font-extrabold text-chocolate">
            {brand.name}
          </p>
          <p className="inline-flex items-center gap-2 text-sm text-chocolate/75">
            <Clock className="size-4 shrink-0 text-chocolate/60" aria-hidden="true" />
            <span>
              {brand.orderLeadTime} · {brand.location}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-chocolate/15 bg-butter px-4 py-2 text-sm font-semibold text-chocolate transition-colors duration-200 hover:border-chocolate/35 hover:bg-vanilla/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chocolate"
          >
            <InstagramIcon className="size-4" />
            <span>{brand.instagramHandle}</span>
          </a>
        </div>
      </div>

      <div className="border-t border-chocolate/8 px-4 py-4 text-center text-xs font-medium text-chocolate/60 sm:px-6">
        © {CURRENT_YEAR} {brand.name}. Repostería artesanal hecha con cariño.
      </div>
    </footer>
  )
}
