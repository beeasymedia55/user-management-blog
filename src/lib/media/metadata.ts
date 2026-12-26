import {
  platformLabels,
  type DetectedMedia,
  type PlatformId,
} from './platforms'

export type MediaMetadata = {
  title: string
  author: string | null
  cover: string | null
}

type Json = Record<string, unknown>

const text = (value: unknown) =>
  typeof value === 'string' && value.trim() ? value.trim() : null
const image = (value: unknown) => {
  const url = text(value)
  return url?.startsWith('https://') ? url : null
}

async function getJson(url: string): Promise<Json> {
  const response = await fetch(url, { signal: AbortSignal.timeout(7000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return (await response.json()) as Json
}

const oEmbed: Partial<Record<PlatformId, string>> = {
  youtube: 'https://www.youtube.com/oembed?format=json&url=',
  'youtube-music': 'https://www.youtube.com/oembed?format=json&url=',
  spotify: 'https://open.spotify.com/oembed?url=',
  soundcloud: 'https://soundcloud.com/oembed?format=json&url=',
  vimeo: 'https://vimeo.com/api/oembed.json?width=1280&url=',
  tiktok: 'https://www.tiktok.com/oembed?url=',
}

async function lookUp(media: DetectedMedia): Promise<Partial<MediaMetadata>> {
  const url = new URL(media.url)

  if (media.platform === 'apple-music') {
    const [country] = url.pathname.split('/').filter(Boolean)
    const id = media.key.split(':')[1]
    if (!/^\d+$/.test(id)) return {}
    const data = await getJson(
      `https://itunes.apple.com/lookup?id=${id}&country=${encodeURIComponent(country)}`,
    )
    const entry = (data.results as Json[] | undefined)?.[0]
    if (!entry) return {}
    return {
      title: text(entry.trackName) ?? text(entry.collectionName) ?? undefined,
      author: text(entry.artistName),
      cover: image(
        text(entry.artworkUrl100)?.replace('100x100bb', '600x600bb'),
      ),
    }
  }

  if (media.platform === 'mixcloud' && media.player.kind === 'iframe') {
    const data = await getJson(`https://api.mixcloud.com${url.pathname}`)
    const pictures = data.pictures as Json | undefined
    return {
      title: text(data.name) ?? undefined,
      author: text((data.user as Json | undefined)?.name),
      cover: image(pictures?.['640wx640h']) ?? image(pictures?.large),
    }
  }

  if (media.platform === 'dailymotion' && media.player.kind === 'iframe') {
    const id = media.key.split(':')[1]
    const data = await getJson(
      `https://api.dailymotion.com/video/${encodeURIComponent(id)}?fields=title,owner.screenname,thumbnail_480_url`,
    )
    return {
      title: text(data.title) ?? undefined,
      author: text(data['owner.screenname']),
      cover: image(data.thumbnail_480_url),
    }
  }

  const endpoint = oEmbed[media.platform]
  if (!endpoint) return {}
  // Der YouTube-Endpunkt kennt music.youtube.com nicht zuverlässig.
  const target = media.key.startsWith('youtube:')
    ? `https://www.youtube.com/watch?v=${media.key.slice('youtube:'.length)}`
    : media.url
  const data = await getJson(endpoint + encodeURIComponent(target))
  const author = text(data.author_name)
  const title = text(data.title)
  return {
    // SoundCloud liefert „Titel by Künstler".
    title:
      (author && title?.endsWith(` by ${author}`)
        ? title.slice(0, -` by ${author}`.length)
        : title) ?? undefined,
    author,
    cover: image(data.thumbnail_url),
  }
}

/** Lesbarer Ersatztitel aus der Adresse, wenn die Plattform nichts liefert. */
function titleFromUrl(media: DetectedMedia) {
  const last = new URL(media.url).pathname.split('/').filter(Boolean).at(-1)
  let slug = last ?? ''
  try {
    slug = decodeURIComponent(slug)
  } catch {
    // Ungültige Prozent-Kodierung: Rohtext verwenden.
  }
  const words = slug
    .replace(/\.(html?|mp3|m4a|ogg|wav|mp4|webm)$/i, '')
    .replace(/[-_+]+/g, ' ')
    .trim()
  const readable = /[a-zäöü]{3}/i.test(words) && words.includes(' ')
  return readable || (media.platform === 'file' && words)
    ? words.charAt(0).toUpperCase() + words.slice(1)
    : `${platformLabels[media.platform]}-Link`
}

/** Holt Titel, Autor und Cover. Schlägt nie fehl, sondern nutzt Ersatzwerte. */
export async function fetchMetadata(
  media: DetectedMedia,
): Promise<MediaMetadata> {
  const found = await lookUp(media).catch((): Partial<MediaMetadata> => ({}))
  return {
    title: found.title ?? titleFromUrl(media),
    author: found.author ?? null,
    cover: found.cover ?? null,
  }
}
