import { Link, createFileRoute } from '@tanstack/react-router'
import { ArticleRow } from '@/components/articles/article-row'
import { site } from '@/config/site'
import { categories } from '@/data/fixtures'
import type { Category } from '@/data/types'
import { searchArticles } from '@/lib/articles'

type ArticleSearch = { q?: string; kategorie?: Category }

export const Route = createFileRoute('/artikel/')({
  validateSearch: (input: Record<string, unknown>): ArticleSearch => {
    // Der Router liest „?q=45“ als Zahl, gesucht wird trotzdem Text.
    const q =
      typeof input.q === 'string' || typeof input.q === 'number'
        ? String(input.q).trim().slice(0, 100)
        : ''
    const kategorie = categories.find((entry) => entry === input.kategorie)
    return { ...(q && { q }), ...(kategorie && { kategorie }) }
  },
  head: () => ({ meta: [{ title: `Artikel – ${site.name}` }] }),
  component: ArticleIndex,
})

const chip =
  'border border-input px-4 py-2 font-medium transition-colors hover:border-foreground data-[status=active]:border-foreground data-[status=active]:bg-foreground data-[status=active]:text-background'

function ArticleIndex() {
  const { q, kategorie } = Route.useSearch()
  const results = searchArticles(q, kategorie)

  return (
    <div className="mx-auto max-w-content space-y-8 px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl break-words sm:text-5xl">
        {q ? `Suche: ${q}` : (kategorie ?? 'Artikel')}
      </h1>
      <nav aria-label="Kategorien" className="flex flex-wrap gap-2">
        <Link
          to="/artikel"
          search={q ? { q } : {}}
          activeOptions={{ exact: true, includeSearch: true }}
          className={chip}
        >
          Alle
        </Link>
        {categories.map((category) => (
          <Link
            key={category}
            to="/artikel"
            search={{ ...(q && { q }), kategorie: category }}
            activeOptions={{ exact: true, includeSearch: true }}
            className={chip}
          >
            {category}
          </Link>
        ))}
      </nav>
      {q && (
        <p role="status">
          {results.length === 1 ? '1 Treffer' : `${results.length} Treffer`}
        </p>
      )}
      {results.length > 0 ? (
        <div className="max-w-4xl divide-y divide-border">
          {results.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p className="max-w-prose py-8 text-lg">
          Dazu gibt es noch keinen Artikel. Probiere ein kürzeres Wort oder{' '}
          <Link
            to="/artikel"
            className="font-bold underline decoration-primary decoration-2 underline-offset-4"
          >
            sieh dir alle Artikel an
          </Link>
          .
        </p>
      )}
    </div>
  )
}
