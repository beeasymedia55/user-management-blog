import { articles } from '@/data/fixtures'
import type { Article, Category } from '@/data/types'

export { articles }

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}

export function readingMinutes(article: Article) {
  const words = article.body.reduce(
    (sum, block) => sum + block.text.split(/\s+/).length,
    0,
  )
  return Math.max(1, Math.round(words / 200))
}

const dateFormat = new Intl.DateTimeFormat('de-DE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatDate(date: string) {
  return dateFormat.format(new Date(`${date}T00:00:00Z`))
}

/** Sucht in Titel, Kategorie, Autor, Tags und Text. Alle Wörter müssen passen. */
export function searchArticles(query = '', category?: Category) {
  const words = query.toLocaleLowerCase('de').split(/\s+/).filter(Boolean)
  return articles.filter((article) => {
    if (category && article.category !== category) return false
    const haystack = [
      article.title,
      article.teaser,
      article.category,
      article.author,
      ...article.tags,
      ...article.body.map((block) => block.text),
    ]
      .join(' ')
      .toLocaleLowerCase('de')
    return words.every((word) => haystack.includes(word))
  })
}
