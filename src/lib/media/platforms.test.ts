import { describe, expect, it } from 'vitest'
import { detectMedia } from './platforms'

describe('detectMedia', () => {
  it.each([
    ['https://youtu.be/c0-hvjV2A5Y?t=10', 'youtube', 'iframe'],
    [
      'https://music.youtube.com/watch?v=c0-hvjV2A5Y',
      'youtube-music',
      'iframe',
    ],
    [
      'https://open.spotify.com/intl-de/track/0DiWol3AO6WpXZgp0goxAV',
      'spotify',
      'iframe',
    ],
    ['https://soundcloud.com/forss/flickermood', 'soundcloud', 'iframe'],
    ['https://on.soundcloud.com/abc', 'soundcloud', 'link'],
    ['https://www.mixcloud.com/NTSRadio/motor-system/', 'mixcloud', 'iframe'],
    ['https://www.1001tracklists.com/tracklist/x', '1001tracklists', 'link'],
    [
      'https://music.apple.com/de/album/autobahn-remastered/693110726',
      'apple-music',
      'iframe',
    ],
    ['https://www.deezer.com/en/album/6575789', 'deezer', 'iframe'],
    ['https://artist.bandcamp.com/track/x', 'bandcamp', 'link'],
    ['https://audius.co/artist/track', 'audius', 'link'],
    ['https://hearthis.at/artist/track/', 'hearthis', 'link'],
    ['https://vimeo.com/22439234', 'vimeo', 'iframe'],
    ['https://www.twitch.tv/videos/123', 'twitch', 'iframe'],
    ['https://www.tiktok.com/@a/video/6718335390845095173', 'tiktok', 'iframe'],
    ['https://www.dailymotion.com/video/x84sh87', 'dailymotion', 'iframe'],
    ['https://www.instagram.com/reel/abc_1-2/', 'instagram', 'iframe'],
    ['https://example.com/mix.mp3', 'file', 'audio'],
    ['https://example.com/clip.webm?x=1', 'file', 'video'],
  ])('erkennt %s', (url, platform, kind) => {
    const media = detectMedia(url)
    expect(media?.platform).toBe(platform)
    expect(media?.player.kind).toBe(kind)
  })

  it('lehnt fremde Seiten und unsichere Adressen ab', () => {
    expect(detectMedia('https://example.com/')).toBeNull()
    expect(detectMedia('javascript:alert(1)')).toBeNull()
    expect(detectMedia('kein link')).toBeNull()
  })

  it('erkennt dasselbe Video trotz anderer Schreibweise', () => {
    expect(detectMedia('youtu.be/c0-hvjV2A5Y')?.key).toBe(
      detectMedia('https://www.youtube.com/watch?v=c0-hvjV2A5Y&t=5')?.key,
    )
  })
})
