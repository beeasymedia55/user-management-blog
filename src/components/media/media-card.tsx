import { useState } from 'react'
import { HeartIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { toast } from 'sonner'
import { removeMedia, toggleFavorite, useLibrary } from '@/data/library-store'
import { useNowPlaying } from '@/data/player-store'
import type { MediaItem } from '@/data/types'
import { hasWideCover, platformLabels } from '@/lib/media/platforms'
import { cn } from '@/lib/utils'
import { AddToPlaylist } from './add-to-playlist'
import { EditMediaDialog } from './edit-media-dialog'
import { MediaCover } from './media-cover'
import { PlayButton } from './play-button'

const action =
  'grid size-10 place-items-center transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary'

export function MediaCard({
  item,
  manage = false,
}: {
  item: MediaItem
  /** Zeigt zusätzlich Bearbeiten und Löschen. */
  manage?: boolean
}) {
  const { favorites } = useLibrary()
  const playing = useNowPlaying()
  const [editing, setEditing] = useState(false)
  const isFavorite = favorites.includes(item.id)
  const isCurrent = playing?.queue[playing.index]?.id === item.id

  function remove() {
    const undo = removeMedia(item.id)
    toast('Eintrag gelöscht', {
      description: item.title,
      action: { label: 'Rückgängig', onClick: undo },
    })
  }

  return (
    <article
      className={cn(
        'bg-card outline-primary',
        isCurrent && 'outline-4 -outline-offset-4',
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden',
          hasWideCover(item.platform) ? 'aspect-video' : 'aspect-square',
        )}
      >
        <MediaCover item={item} />
        <PlayButton item={item} className="absolute bottom-0 left-0" />
      </div>
      <div className="px-3 pt-3">
        <h3 className="line-clamp-2 leading-snug font-bold break-words">
          {item.title}
        </h3>
        <p className="truncate text-sm text-muted-foreground">
          {[item.author, platformLabels[item.platform]]
            .filter(Boolean)
            .join(', ')}
        </p>
      </div>
      <div className="flex p-1">
        <button
          type="button"
          aria-label={`${item.title} als Favorit`}
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(item.id)}
          className={action}
        >
          <HeartIcon
            className={cn('size-5', isFavorite && 'fill-primary text-primary')}
          />
        </button>
        <AddToPlaylist item={item} className={action} />
        {manage && (
          <>
            <button
              type="button"
              aria-label={`${item.title} bearbeiten`}
              onClick={() => setEditing(true)}
              className={cn(action, 'ml-auto')}
            >
              <PencilIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label={`${item.title} löschen`}
              onClick={remove}
              className={action}
            >
              <Trash2Icon className="size-4" />
            </button>
            {editing && (
              <EditMediaDialog item={item} onClose={() => setEditing(false)} />
            )}
          </>
        )}
      </div>
    </article>
  )
}
