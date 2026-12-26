import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { addMedia, getLibrary } from '@/data/library-store'
import type { MediaItem } from '@/data/types'
import { fetchMetadata } from '@/lib/media/metadata'
import {
  detectMedia,
  platformLabels,
  type DetectedMedia,
} from '@/lib/media/platforms'

const splitLinks = (value: string) => value.split(/\s+/).filter(Boolean)

export function AddMediaForm() {
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const links = splitLinks(value)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (busy || links.length === 0) return

    const known = new Set(
      getLibrary().media.map((item) => detectMedia(item.url)?.key),
    )
    const fresh: DetectedMedia[] = []
    const unknown: string[] = []
    let duplicates = 0
    for (const link of links) {
      const media = detectMedia(link)
      if (!media) unknown.push(link)
      else if (known.has(media.key)) duplicates += 1
      else {
        known.add(media.key)
        fresh.push(media)
      }
    }

    setBusy(true)
    setStatus(null)
    const items = await Promise.all(
      fresh.map(async (media): Promise<MediaItem> => ({
        id: crypto.randomUUID(),
        url: media.url,
        platform: media.platform,
        ...(await fetchMetadata(media)),
      })),
    )
    if (items.length > 0) addMedia(items)
    setBusy(false)
    // Nicht erkannte Links bleiben stehen, damit man sie korrigieren kann.
    setValue(unknown.join('\n'))
    setStatus(
      [
        items.length > 0 && `${items.length} hinzugefügt`,
        duplicates > 0 && `${duplicates} schon vorhanden`,
        unknown.length > 0 && `${unknown.length} nicht erkannt`,
      ]
        .filter(Boolean)
        .join(', ') + '.',
    )
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <label htmlFor="media-links" className="block text-lg font-bold">
        Links hinzufügen
      </label>
      <Textarea
        id="media-links"
        value={value}
        onChange={(event) => {
          setValue(event.target.value)
          setStatus(null)
        }}
        disabled={busy}
        rows={3}
        spellCheck={false}
        placeholder="https://soundcloud.com/…"
        aria-describedby="media-links-help"
        className="bg-card text-base break-all"
      />
      {links.length > 0 && (
        <ul className="space-y-1 text-sm" aria-label="Erkannte Links">
          {links.slice(0, 20).map((link, index) => (
            <DetectedLine key={`${index}-${link}`} link={link} />
          ))}
          {links.length > 20 && <li>und {links.length - 20} weitere</li>}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button type="submit" size="lg" disabled={busy || links.length === 0}>
          {busy ? 'Hole Titel und Cover …' : 'Zur Wand hinzufügen'}
        </Button>
        <p role="status" className="font-medium">
          {status}
        </p>
      </div>
      <p id="media-links-help" className="text-sm text-muted-foreground">
        Ein Link pro Zeile, auch mehrere auf einmal. Plattform, Titel und Cover
        werden automatisch erkannt.
      </p>
    </form>
  )
}

function DetectedLine({ link }: { link: string }) {
  const media = detectMedia(link)
  return (
    <li className="flex gap-3">
      <span className="w-32 shrink-0 font-bold">
        {media ? platformLabels[media.platform] : 'Nicht erkannt'}
      </span>
      <span className="min-w-0 truncate text-muted-foreground">
        {!media
          ? link
          : media.player.kind === 'link'
            ? 'Öffnet in neuem Tab'
            : 'Spielt hier auf der Seite'}
      </span>
    </li>
  )
}
