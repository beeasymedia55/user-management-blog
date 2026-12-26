import { Link } from '@tanstack/react-router'
import { CoverImage } from '@/components/site/cover-image'
import type { Article } from '@/data/types'
import { ArticleMeta } from './article-meta'

export function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="group relative grid grid-cols-[6.5rem_1fr] gap-4 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
      <div className="aspect-square overflow-hidden">
        <CoverImage
          name={article.cover}
          alt=""
          sizes="(min-width: 640px) 176px, 104px"
          className="size-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="min-w-0 space-y-1.5 self-center">
        <p className="font-medium text-primary">{article.category}</p>
        <h3 className="text-xl leading-tight font-bold sm:text-2xl">
          <Link
            to="/artikel/$slug"
            params={{ slug: article.slug }}
            className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {article.title}
          </Link>
        </h3>
        <p className="hidden max-w-prose sm:block">{article.teaser}</p>
        <ArticleMeta article={article} />
      </div>
    </article>
  )
}
