import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArticleMeta } from '@/components/articles/article-meta'
import { ArticleRow } from '@/components/articles/article-row'
import { NotFoundPage } from '@/components/error-pages'
import { MediaCover } from '@/components/media/media-cover'
import { PlayButton } from '@/components/media/play-button'
import { CoverImage } from '@/components/site/cover-image'
import { site } from '@/config/site'
import { useLibrary } from '@/data/library-store'
import { articles, getArticle } from '@/lib/articles'
import { platformLabels } from '@/lib/media/platforms'

export const Route = createFileRoute('/artikel/$slug')({
  loader: ({ params }) => {
    const article = getArticle(params.slug)
    if (!article) throw notFound()
    return article
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} – ${site.name}` },
          { name: 'description', content: loaderData.teaser },
          { property: 'og:title', content: loaderData.title },
          { property: 'og:description', content: loaderData.teaser },
          { property: 'og:type', content: 'article' },
        ]
      : [],
  }),
  notFoundComponent: NotFoundPage,
  component: ArticlePage,
})

function ArticlePage() {
  const article = Route.useLoaderData()
  const others = articles
    .filter((entry) => entry.slug !== article.slug)
    // Artikel derselben Kategorie zuerst, sonst nach Datum.
    .sort(
      (a, b) =>
        Number(b.category === article.category) -
        Number(a.category === article.category),
    )
    .slice(0, 2)

  return (
    <>
      <article>
        <header className="bg-deep text-deep-foreground">
          <div className="mx-auto grid max-w-content md:grid-cols-2">
            <div className="flex flex-col justify-end gap-5 px-4 py-12 sm:px-6 md:pr-12">
              <Link
                to="/artikel"
                search={{ kategorie: article.category }}
                className="self-start font-medium underline decoration-primary decoration-2 underline-offset-4"
              >
                {article.category}
              </Link>
              <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] break-words hyphens-auto">
                {article.title}
              </h1>
              <p className="max-w-prose text-lg text-deep-muted">
                {article.teaser}
              </p>
              <ArticleMeta article={article} className="text-deep-muted" />
            </div>
            <CoverImage
              name={article.cover}
              alt={article.coverAlt}
              sizes="(min-width: 768px) 50vw, 100vw"
              priority
              className="aspect-square size-full"
            />
          </div>
        </header>

        <div className="mx-auto max-w-reading px-4 py-14 sm:px-6">
          <div className="space-y-6 text-lg leading-relaxed">
            {article.body.map((block) =>
              block.type === 'h2' ? (
                <h2
                  key={block.text}
                  className="pt-4 text-2xl leading-tight font-bold"
                >
                  {block.text}
                </h2>
              ) : (
                <p key={block.text}>{block.text}</p>
              ),
            )}
          </div>
          {article.mediaId && <ArticleMedia mediaId={article.mediaId} />}
          <ul aria-label="Tags" className="mt-10 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li key={tag}>
                <Link
                  to="/artikel"
                  search={{ q: tag }}
                  className="block border border-input px-3 py-1.5 transition-colors hover:border-foreground"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <section
        aria-labelledby="more-title"
        className="border-t border-foreground/15"
      >
        <div className="mx-auto max-w-content px-4 py-14 sm:px-6">
          <h2 id="more-title" className="mb-2 font-display text-2xl">
            Weiterlesen
          </h2>
          <div className="grid gap-x-10 md:grid-cols-2">
            {others.map((entry) => (
              <ArticleRow key={entry.slug} article={entry} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/** Passender Eintrag aus der Media Wall. Fehlt er dort, entfällt der Block. */
function ArticleMedia({ mediaId }: { mediaId: string }) {
  const { media } = useLibrary()
  const item = media.find((entry) => entry.id === mediaId)
  if (!item) return null

  return (
    <aside
      aria-label="Zum Artikel hören"
      className="mt-12 flex items-stretch bg-card"
    >
      <div className="size-24 shrink-0 overflow-hidden [&_span]:hidden">
        <MediaCover item={item} />
      </div>
      <div className="min-w-0 flex-1 self-center px-4">
        <p className="text-sm text-muted-foreground">
          Zum Artikel hören, {platformLabels[item.platform]}
        </p>
        <p className="line-clamp-2 leading-snug font-bold">{item.title}</p>
      </div>
      <PlayButton item={item} className="size-auto w-16 shrink-0" />
    </aside>
  )
}
