import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import type { Article } from '@/data/types'
import { cn } from '@/lib/utils'
import { CoverImage } from './cover-image'
import { Disc } from './disc'

const control =
  'grid size-12 place-items-center border border-deep-muted/50 transition-colors hover:bg-deep-foreground hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-foreground'

/**
 * Artikel als Plattenhüllen. Hinter der Hülle ragt die Scheibe heraus und
 * dreht sich bei jedem Wechsel ein Stück weiter.
 */
export function HeroCarousel({ slides }: { slides: Article[] }) {
  // Zählt frei weiter, damit sich die Scheibe immer in Klickrichtung dreht.
  const [turn, setTurn] = useState(0)
  const active = ((turn % slides.length) + slides.length) % slides.length
  const slide = slides[active]

  return (
    <section
      aria-roledescription="Karussell"
      aria-label="Ausgewählte Artikel"
      className="relative w-full max-w-[27rem]"
    >
      <Disc
        className="pointer-events-none absolute top-[calc(50%-3rem)] left-full aspect-square w-[130%] lg:w-[175%] max-w-none transition-transform duration-1000 ease-out motion-reduce:transition-none"
        style={{ transform: `translate(-50%, -50%) rotate(${turn * 64}deg)` }}
      />
      <div className="relative aspect-square overflow-hidden bg-deep shadow-2xl">
        {slides.map((article, index) => (
          <CoverImage
            key={article.slug}
            name={article.cover}
            alt={index === active ? article.coverAlt : ''}
            sizes="(min-width: 480px) 432px, 90vw"
            priority={index === 0}
            className={cn(
              'absolute inset-0 size-full transition-opacity duration-500 motion-reduce:transition-none',
              index !== active && 'opacity-0',
            )}
          />
        ))}
      </div>
      <div className="relative flex min-h-24 items-start gap-4 bg-deep pt-4">
        <div aria-live="polite" className="min-w-0 flex-1">
          <p className="text-deep-muted">{slide.category}</p>
          <Link
            to="/artikel/$slug"
            params={{ slug: slide.slug }}
            className="text-xl leading-tight font-bold underline-offset-4 hover:underline"
          >
            {slide.title}
          </Link>
        </div>
        <div className="flex shrink-0">
          <button
            type="button"
            aria-label="Vorheriger Artikel"
            onClick={() => setTurn(turn - 1)}
            className={control}
          >
            <ArrowLeftIcon className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Nächster Artikel"
            onClick={() => setTurn(turn + 1)}
            className={cn(control, 'border-l-0')}
          >
            <ArrowRightIcon className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
