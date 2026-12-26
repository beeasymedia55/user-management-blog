import type { PlatformId } from '@/lib/media/platforms'

export type Category = 'Sets' | 'Platten' | 'Technik' | 'Szene'

export type ArticleBlock = { type: 'p' | 'h2'; text: string }

export type Article = {
  slug: string
  title: string
  teaser: string
  category: Category
  author: string
  date: string
  /** Dateiname in public/img ohne Endung. */
  cover: string
  coverAlt: string
  tags: string[]
  /** Media-Eintrag, der auf der Artikelseite direkt abspielbar ist. */
  mediaId?: string
  body: ArticleBlock[]
}

export type MediaItem = {
  id: string
  url: string
  platform: PlatformId
  title: string
  author: string | null
  cover: string | null
}

export type Playlist = { id: string; name: string; trackIds: string[] }
