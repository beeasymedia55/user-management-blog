import { Link, createFileRoute } from '@tanstack/react-router'
import { ArticleMeta } from '@/components/articles/article-meta'
import { ArticleRow } from '@/components/articles/article-row'
import { MediaCard } from '@/components/media/media-card'
import { CoverImage } from '@/components/site/cover-image'
import { HeroCarousel } from '@/components/site/hero-carousel'
import { site } from '@/config/site'
import { categories } from '@/data/fixtures'
import { useLibrary } from '@/data/library-store'
import { articles } from '@/lib/articles'
import { hasWideCover } from '@/lib/media/platforms'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto grid max-w-content gap-x-14 gap-y-14 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <LatestArticles />
        <Sidebar />
      </div>
      <MediaPreview />
    </>
  )
}

function Hero() {
  return (
    <section className="overflow-hidden bg-deep text-deep-foreground">
      <div className="mx-auto grid max-w-content items-center gap-12 px-4 py-12 sm:px-6 lg:min-h-[40rem] lg:grid-cols-[minmax(0,1fr)_22rem] lg:py-16 lg:pr-28 xl:grid-cols-[minmax(0,1fr)_27rem] xl:pr-40">
        <div className="relative z-10 space-y-7">
          <h1 className="font-display text-[clamp(2.75rem,5.6vw,4.75rem)] leading-[0.98]">
            {site.hero.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="max-w-md text-lg text-deep-muted">{site.hero.text}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/media"
              className="bg-primary px-6 py-3.5 font-bold text-primary-foreground transition-colors hover:bg-deep-foreground hover:text-deep"
            >
              Zur Media Wall
            </Link>
            <Link
              to="/artikel"
              className="border border-deep-muted/50 px-6 py-3.5 font-bold transition-colors hover:bg-deep-foreground hover:text-deep"
            >
              Alle Artikel
            </Link>
          </div>
        </div>
        <HeroCarousel slides={articles.slice(0, 4)} />
      </div>
    </section>
  )
}

function LatestArticles() {
  const [lead, ...rest] = articles
  return (
    <section aria-labelledby="latest-title">
      <h2 id="latest-title" className="mb-6 font-display text-3xl">
        Neueste Artikel
      </h2>
      <article className="group relative mb-4 grid bg-card sm:grid-cols-2">
        <div className="aspect-square overflow-hidden">
          <CoverImage
            name={lead.cover}
            alt=""
            sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
            className="size-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
          />
        </div>
        <div className="flex flex-col gap-3 p-6 sm:justify-end">
          <p className="font-medium text-primary">{lead.category}</p>
          <h3 className="text-3xl leading-[1.08] font-bold">
            <Link
              to="/artikel/$slug"
              params={{ slug: lead.slug }}
              className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
            >
              {lead.title}
            </Link>
          </h3>
          <p className="text-lg">{lead.teaser}</p>
          <ArticleMeta article={lead} />
        </div>
      </article>
      <div className="divide-y divide-border">
        {rest.map((article) => (
          <ArticleRow key={article.slug} article={article} />
        ))}
      </div>
    </section>
  )
}

function Sidebar() {
  return (
    <aside
      aria-label="Kategorien und Newsletter"
      className="grid content-start gap-10 sm:grid-cols-2 lg:grid-cols-1"
    >
      <section aria-labelledby="categories-title">
        <h2 id="categories-title" className="mb-3 text-lg font-bold">
          Kategorien
        </h2>
        <ul className="divide-y divide-border border-y border-border">
          {categories.map((category) => (
            <li key={category}>
              <Link
                to="/artikel"
                search={{ kategorie: category }}
                className="flex justify-between py-3 transition-colors hover:text-primary"
              >
                {category}
                <span className="text-muted-foreground tabular-nums">
                  {
                    articles.filter((article) => article.category === category)
                      .length
                  }
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="newsletter-title" className="bg-secondary p-5">
        <h2 id="newsletter-title" className="mb-2 text-lg font-bold">
          Newsletter
        </h2>
        <p>
          Neue Artikel kommen bald auch per E-Mail. Die Anmeldung öffnet hier in
          Kürze.
        </p>
      </section>
    </aside>
  )
}

function MediaPreview() {
  const { media } = useLibrary()
  return (
    <section aria-labelledby="wall-title" className="bg-secondary py-16">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="wall-title" className="font-display text-3xl">
            Media Wall
          </h2>
          <Link
            to="/media"
            className="font-bold underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
          >
            Alle {media.length} Einträge ansehen
          </Link>
        </div>
        {media.length === 0 ? (
          <p>
            Die Wand ist leer. Auf der Media-Wall-Seite kannst du Links
            hinzufügen.
          </p>
        ) : (
          <ul
            aria-label="Media-Vorschau"
            tabIndex={0}
            className="-mx-4 flex snap-x scroll-px-4 items-start gap-4 overflow-x-auto px-4 pb-4"
          >
            {/* Gleiche Cover-Höhe: Videos sind breiter als Musik-Cover. */}
            {media.slice(0, 8).map((item) => (
              <li
                key={item.id}
                className={
                  hasWideCover(item.platform)
                    ? 'w-[21.33rem] max-w-[85vw] shrink-0 snap-start'
                    : 'w-48 shrink-0 snap-start'
                }
              >
                <MediaCard item={item} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
