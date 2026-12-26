import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { AddMediaForm } from '@/components/media/add-media-form'
import { MediaCard } from '@/components/media/media-card'
import { PlaylistPanel } from '@/components/media/playlist-panel'
import { site } from '@/config/site'
import { useLibrary } from '@/data/library-store'
import { platformLabels, type PlatformId } from '@/lib/media/platforms'

export const Route = createFileRoute('/media')({
  head: () => ({
    meta: [
      { title: `Media Wall – ${site.name}` },
      {
        name: 'description',
        content:
          'Tracks, Mixe und Videos von vielen Plattformen an einer Wand, mit eigenen Playlists.',
      },
    ],
  }),
  component: MediaWall,
})

type Filter = 'all' | 'favorites' | PlatformId

function MediaWall() {
  const { media, favorites } = useLibrary()
  const [filter, setFilter] = useState<Filter>('all')

  const platforms = [...new Set(media.map((item) => item.platform))]
  // Verschwindet der letzte Eintrag einer Plattform, zeigt die Wand wieder alles.
  const active =
    filter === 'all' || filter === 'favorites' || platforms.includes(filter)
      ? filter
      : 'all'
  const visible = media.filter((item) =>
    active === 'all'
      ? true
      : active === 'favorites'
        ? favorites.includes(item.id)
        : item.platform === active,
  )
  const filters: Array<[Filter, string]> = [
    ['all', 'Alle'],
    ['favorites', 'Favoriten'],
    ...platforms.map((id): [Filter, string] => [id, platformLabels[id]]),
  ]

  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6">
      <h1 className="mb-10 font-display text-4xl sm:text-5xl">Media Wall</h1>
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <aside
          aria-label="Links und Playlists"
          className="grid content-start gap-10 md:grid-cols-2 lg:order-last lg:grid-cols-1"
        >
          <AddMediaForm />
          <PlaylistPanel />
          <p className="text-sm text-muted-foreground md:col-span-2 lg:col-span-1">
            Neue Einträge, Favoriten und Playlists speichert die Seite derzeit
            nur in diesem Browser.
          </p>
        </aside>

        <section aria-label="Einträge">
          <div
            role="group"
            aria-label="Einträge filtern"
            className="mb-6 flex flex-wrap gap-2"
          >
            {filters.map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={active === id}
                onClick={() => setFilter(id)}
                className="border border-input px-3 py-1.5 font-medium transition-colors hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
              >
                {label}
              </button>
            ))}
          </div>
          {visible.length > 0 ? (
            <div className="gap-4 sm:columns-2 xl:columns-3">
              {visible.map((item) => (
                <div key={item.id} className="mb-4 break-inside-avoid">
                  <MediaCard item={item} manage />
                </div>
              ))}
            </div>
          ) : (
            <p className="max-w-prose py-8 text-lg">
              {active === 'favorites'
                ? 'Noch keine Favoriten. Tippe auf das Herz an einer Karte, dann erscheint sie hier.'
                : 'Die Wand ist leer. Füge den ersten Link hinzu.'}
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
