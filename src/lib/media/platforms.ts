/**
 * Plattform-Erkennung: macht aus einer URL eine Plattform, einen stabilen
 * Schlüssel (für die Duplikat-Prüfung) und den passenden Player.
 * Reine Funktionen ohne Netzwerk, im Browser und auf dem Server nutzbar.
 */
export const platformLabels = {
  youtube: 'YouTube',
  'youtube-music': 'YouTube Music',
  spotify: 'Spotify',
  soundcloud: 'SoundCloud',
  mixcloud: 'Mixcloud',
  '1001tracklists': '1001tracklists',
  'apple-music': 'Apple Music',
  deezer: 'Deezer',
  bandcamp: 'Bandcamp',
  audius: 'Audius',
  hearthis: 'hearthis.at',
  vimeo: 'Vimeo',
  twitch: 'Twitch',
  tiktok: 'TikTok',
  dailymotion: 'Dailymotion',
  instagram: 'Instagram',
  file: 'Datei',
} as const

export type PlatformId = keyof typeof platformLabels

export type MediaPlayer =
  | { kind: 'iframe'; src: string; ratio?: string; height?: number }
  | { kind: 'audio'; src: string }
  | { kind: 'video'; src: string }
  | { kind: 'link' }

export type DetectedMedia = {
  platform: PlatformId
  url: string
  key: string
  player: MediaPlayer
}

const link: MediaPlayer = { kind: 'link' }
const wide = '16 / 9'

function parseUrl(raw: string): URL | null {
  const text = raw.trim()
  if (!text) return null
  try {
    const url = new URL(
      /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`,
    )
    const isWeb = url.protocol === 'https:' || url.protocol === 'http:'
    return isWeb && url.hostname.includes('.') ? url : null
  } catch {
    return null
  }
}

/** @param pageHost Hostname der eigenen Seite. Twitch verlangt ihn im Embed. */
export function detectMedia(
  raw: string,
  pageHost = 'localhost',
): DetectedMedia | null {
  const url = parseUrl(raw)
  if (!url) return null

  const host = url.hostname.toLowerCase().replace(/^(www|m|mobile)\./, '')
  const is = (domain: string) => host === domain || host.endsWith(`.${domain}`)
  const parts = url.pathname.split('/').filter(Boolean)
  const cleanPath = parts.join('/')

  const result = (
    platform: PlatformId,
    player: MediaPlayer,
    id = `${host}/${cleanPath}`,
  ): DetectedMedia => ({
    platform,
    url: url.href,
    key: `${platform}:${id}`,
    player,
  })
  const frame = (
    src: string,
    size: { ratio: string } | { height: number },
  ): MediaPlayer => ({ kind: 'iframe', src, ...size })

  if (is('youtube.com') || is('youtu.be') || is('youtube-nocookie.com')) {
    const platform = host === 'music.youtube.com' ? 'youtube-music' : 'youtube'
    const video = is('youtu.be')
      ? parts[0]
      : (url.searchParams.get('v') ??
        (['shorts', 'live', 'embed'].includes(parts[0] ?? '')
          ? parts[1]
          : undefined))
    if (video && /^[\w-]{11}$/.test(video)) {
      return {
        ...result(
          platform,
          frame(
            `https://www.youtube-nocookie.com/embed/${video}?autoplay=1&playsinline=1&rel=0`,
            { ratio: wide },
          ),
        ),
        // YouTube und YouTube Music teilen sich die Video-IDs.
        key: `youtube:${video}`,
      }
    }
    const list = url.searchParams.get('list')
    if (list && /^[\w-]+$/.test(list)) {
      return result(
        platform,
        frame(
          `https://www.youtube-nocookie.com/embed/videoseries?list=${list}&autoplay=1`,
          { ratio: wide },
        ),
        `list/${list}`,
      )
    }
    return result(platform, link)
  }

  if (host === 'open.spotify.com') {
    const match = cleanPath.match(
      /(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]+)/,
    )
    if (!match) return result('spotify', link)
    const [, type, id] = match
    return result(
      'spotify',
      frame(`https://open.spotify.com/embed/${type}/${id}`, {
        height: type === 'track' ? 152 : 352,
      }),
      `${type}/${id}`,
    )
  }

  if (is('soundcloud.com')) {
    // Kurzlinks (on.soundcloud.com) nimmt das Widget nicht an.
    if (host !== 'soundcloud.com' || parts.length < 2) {
      return result('soundcloud', link)
    }
    const target = encodeURIComponent(`https://soundcloud.com/${cleanPath}`)
    return result(
      'soundcloud',
      frame(
        `https://w.soundcloud.com/player/?url=${target}&auto_play=true&color=%23c62d16&show_teaser=false`,
        { height: parts[1] === 'sets' ? 380 : 166 },
      ),
    )
  }

  if (is('mixcloud.com')) {
    if (parts.length < 2) return result('mixcloud', link)
    const feed = encodeURIComponent(`/${cleanPath}/`)
    return result(
      'mixcloud',
      frame(
        `https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&autoplay=1&feed=${feed}`,
        { height: 120 },
      ),
    )
  }

  if (is('1001tracklists.com') || is('1001.tl')) {
    return result('1001tracklists', link)
  }

  if (host === 'music.apple.com' || host === 'embed.music.apple.com') {
    const song = url.searchParams.get('i')
    const embeddable = /^[a-z]{2}\/(album|playlist|song)\//.test(cleanPath)
    if (!embeddable) return result('apple-music', link)
    const query = song ? `?i=${encodeURIComponent(song)}` : ''
    return result(
      'apple-music',
      frame(`https://embed.music.apple.com/${cleanPath}${query}`, {
        height: song || parts[1] === 'song' ? 175 : 450,
      }),
      song ?? parts.at(-1),
    )
  }

  if (is('deezer.com')) {
    const match = cleanPath.match(/(track|album|playlist)\/(\d+)/)
    if (!match) return result('deezer', link)
    const [, type, id] = match
    return result(
      'deezer',
      frame(
        `https://widget.deezer.com/widget/dark/${type}/${id}?autoplay=true`,
        { height: type === 'track' ? 150 : 350 },
      ),
      `${type}/${id}`,
    )
  }

  // Bandcamp, Audius und hearthis.at brauchen für den Player eine interne ID,
  // die nur der Server nachschlagen kann. Bis dahin: Link-Karte.
  if (is('bandcamp.com')) return result('bandcamp', link)
  if (is('audius.co')) return result('audius', link)
  if (is('hearthis.at')) return result('hearthis', link)

  if (is('vimeo.com')) {
    const match = cleanPath.match(/(?:^|\/)(\d+)(?:\/([\da-f]+))?$/)
    if (!match) return result('vimeo', link)
    const [, id, pathHash] = match
    const hash = pathHash ?? url.searchParams.get('h')
    const hashQuery = hash ? `&h=${encodeURIComponent(hash)}` : ''
    return result(
      'vimeo',
      frame(`https://player.vimeo.com/video/${id}?autoplay=1${hashQuery}`, {
        ratio: wide,
      }),
      id,
    )
  }

  if (is('twitch.tv')) {
    const parent = encodeURIComponent(pageHost)
    const clip =
      host === 'clips.twitch.tv'
        ? parts[0]
        : parts[1] === 'clip'
          ? parts[2]
          : undefined
    const src = clip
      ? `https://clips.twitch.tv/embed?clip=${encodeURIComponent(clip)}&parent=${parent}&autoplay=true`
      : parts[0] === 'videos' && parts[1]
        ? `https://player.twitch.tv/?video=${encodeURIComponent(parts[1])}&parent=${parent}`
        : parts.length === 1
          ? `https://player.twitch.tv/?channel=${encodeURIComponent(parts[0])}&parent=${parent}`
          : null
    return result('twitch', src ? frame(src, { ratio: wide }) : link)
  }

  if (is('tiktok.com')) {
    const id = cleanPath.match(/video\/(\d+)/)?.[1]
    if (!id) return result('tiktok', link)
    return result(
      'tiktok',
      frame(`https://www.tiktok.com/player/v1/${id}?autoplay=1`, {
        height: 560,
      }),
      id,
    )
  }

  if (is('dailymotion.com') || is('dai.ly')) {
    const id = is('dai.ly')
      ? parts[0]
      : cleanPath.match(/video\/([A-Za-z0-9]+)/)?.[1]
    if (!id) return result('dailymotion', link)
    return result(
      'dailymotion',
      frame(
        `https://geo.dailymotion.com/player.html?video=${encodeURIComponent(id)}`,
        { ratio: wide },
      ),
      id,
    )
  }

  if (is('instagram.com')) {
    const match = cleanPath.match(/(p|reel|tv)\/([\w-]+)/)
    if (!match) return result('instagram', link)
    return result(
      'instagram',
      frame(`https://www.instagram.com/${match[1]}/${match[2]}/embed/`, {
        height: 560,
      }),
      match[2],
    )
  }

  const extension = url.pathname.match(/\.(mp3|m4a|ogg|wav|mp4|webm)$/i)?.[1]
  if (extension) {
    const kind = /mp4|webm/i.test(extension) ? 'video' : 'audio'
    return result('file', { kind, src: url.href })
  }

  return null
}

const videoPlatforms: PlatformId[] = [
  'youtube',
  'youtube-music',
  'vimeo',
  'twitch',
  'dailymotion',
]

/** Video-Vorschaubilder sind breit, Musik-Cover quadratisch. */
export function hasWideCover(platform: PlatformId) {
  return videoPlatforms.includes(platform)
}
