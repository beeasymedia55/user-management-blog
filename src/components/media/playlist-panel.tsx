import { useState } from 'react'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  PlayIcon,
  XIcon,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  createPlaylist,
  deletePlaylist,
  moveTrack,
  renamePlaylist,
  toggleTrack,
  useLibrary,
} from '@/data/library-store'
import { playPlaylist, useNowPlaying } from '@/data/player-store'
import type { MediaItem, Playlist } from '@/data/types'
import { cn } from '@/lib/utils'
import { PlaylistNameForm } from './playlist-name-form'

const iconButton =
  'grid size-9 shrink-0 place-items-center transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary disabled:opacity-30 disabled:hover:bg-transparent'

export function PlaylistPanel() {
  const { playlists } = useLibrary()
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section aria-labelledby="playlists-title" className="space-y-4">
      <h2 id="playlists-title" className="font-display text-2xl">
        Playlists
      </h2>
      {playlists.length === 0 ? (
        <p className="text-muted-foreground">
          Noch keine Playlist. Lege hier eine an und füge Tracks mit dem Plus an
          jeder Karte hinzu.
        </p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {playlists.map((playlist) => (
            <PlaylistRow
              key={playlist.id}
              playlist={playlist}
              open={openId === playlist.id}
              onToggle={() =>
                setOpenId(openId === playlist.id ? null : playlist.id)
              }
            />
          ))}
        </ul>
      )}
      <PlaylistNameForm
        label="Name der neuen Playlist"
        submitLabel="Anlegen"
        onSubmit={(name) => setOpenId(createPlaylist(name).id)}
      />
    </section>
  )
}

function PlaylistRow({
  playlist,
  open,
  onToggle,
}: {
  playlist: Playlist
  open: boolean
  onToggle: () => void
}) {
  const { media } = useLibrary()
  const playing = useNowPlaying()
  const [renaming, setRenaming] = useState(false)
  const tracks = playlist.trackIds
    .map((id) => media.find((item) => item.id === id))
    .filter((item): item is MediaItem => item !== undefined)
  const currentId =
    playing?.playlist?.id === playlist.id
      ? playing.queue[playing.index]?.id
      : undefined

  function remove() {
    const undo = deletePlaylist(playlist.id)
    toast('Playlist gelöscht', {
      description: playlist.name,
      action: { label: 'Rückgängig', onClick: undo },
    })
  }

  return (
    <li className="py-2">
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={`${playlist.name} abspielen`}
          disabled={tracks.length === 0}
          onClick={() => playPlaylist(playlist, tracks)}
          className={cn(iconButton, 'text-primary')}
        >
          <PlayIcon className="size-5 fill-current" />
        </button>
        <button
          type="button"
          aria-expanded={open}
          onClick={onToggle}
          className="flex min-w-0 flex-1 items-center gap-2 py-1.5 text-left"
        >
          <span className="truncate font-bold">{playlist.name}</span>
          <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
            {tracks.length === 1 ? '1 Track' : `${tracks.length} Tracks`}
          </span>
          <ChevronDownIcon
            className={cn(
              'ml-auto size-4 shrink-0 transition-transform motion-reduce:transition-none',
              open && 'rotate-180',
            )}
          />
        </button>
      </div>

      {open && (
        <div className="space-y-3 pt-2 pb-3">
          {tracks.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Noch leer. Tippe auf das Plus an einer Karte.
            </p>
          ) : (
            <ol>
              {tracks.map((track, index) => (
                <li
                  key={track.id}
                  className={cn(
                    'flex items-center',
                    track.id === currentId && 'bg-secondary',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => playPlaylist(playlist, tracks, index)}
                    className="min-w-0 flex-1 truncate py-2 pl-2 text-left text-sm underline-offset-4 hover:underline"
                    aria-label={`${track.title} abspielen`}
                  >
                    <span className="mr-2 text-muted-foreground tabular-nums">
                      {index + 1}
                    </span>
                    {track.title}
                  </button>
                  <button
                    type="button"
                    aria-label={`${track.title} nach oben`}
                    disabled={index === 0}
                    onClick={() => moveTrack(playlist.id, index, -1)}
                    className={iconButton}
                  >
                    <ArrowUpIcon className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`${track.title} nach unten`}
                    disabled={index === tracks.length - 1}
                    onClick={() => moveTrack(playlist.id, index, 1)}
                    className={iconButton}
                  >
                    <ArrowDownIcon className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`${track.title} aus Playlist entfernen`}
                    onClick={() => toggleTrack(playlist.id, track.id)}
                    className={iconButton}
                  >
                    <XIcon className="size-4" />
                  </button>
                </li>
              ))}
            </ol>
          )}
          {renaming ? (
            <PlaylistNameForm
              label="Neuer Name"
              submitLabel="Speichern"
              initialName={playlist.name}
              autoFocus
              onSubmit={(name) => {
                renamePlaylist(playlist.id, name)
                setRenaming(false)
              }}
            />
          ) : (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRenaming(true)}
              >
                Umbenennen
              </Button>
              <Button variant="outline" size="sm" onClick={remove}>
                Löschen
              </Button>
            </div>
          )}
        </div>
      )}
    </li>
  )
}
