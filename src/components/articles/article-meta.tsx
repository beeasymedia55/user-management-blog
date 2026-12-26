import type { Article } from '@/data/types'
import { formatDate, readingMinutes } from '@/lib/articles'
import { cn } from '@/lib/utils'

export function ArticleMeta({
  article,
  className,
}: {
  article: Article
  className?: string
}) {
  return (
    <p className={cn('text-sm text-muted-foreground', className)}>
      {article.author},{' '}
      <time dateTime={article.date}>{formatDate(article.date)}</time>,{' '}
      {readingMinutes(article)} Min. Lesezeit
    </p>
  )
}
