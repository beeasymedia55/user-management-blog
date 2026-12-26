import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { createPlaylist, toggleTrack, useLibrary } from '@/data/library-store'
import type { MediaItem } from '@/data/types'
import { PlaylistNameForm } from './playlist-name-form'

export function AddToPlaylist({
  item,
  className,
}: {
  item: MediaItem
  className?: string
}) {
  const { playlists } = useLibrary()
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={`${item.title} zu Playlist hinzufügen`}
        className={className}
      >
        <PlusIcon className="size-5" />
      </PopoverTrigger>
      <PopoverContent align="end" className="space-y-3 border-foreground">
        <p className="font-bold">In welche Playlist?</p>
        {playlists.length > 0 && (
          <ul className="max-h-48 space-y-1 overflow-y-auto">
            {playlists.map((list) => (
              <li key={list.id}>
                <label className="flex cursor-pointer items-center gap-3 py-1.5">
                  <Checkbox
                    checked={list.trackIds.includes(item.id)}
                    onCheckedChange={() => toggleTrack(list.id, item.id)}
                  />
                  <span className="truncate">{list.name}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
        <PlaylistNameForm
          label="Neue Playlist mit diesem Track"
          submitLabel="Anlegen"
          onSubmit={(name) => createPlaylist(name, [item.id])}
        />
      </PopoverContent>
    </Popover>
  )
}
