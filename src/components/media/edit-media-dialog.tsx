import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { editMedia } from '@/data/library-store'
import type { MediaItem } from '@/data/types'

export function EditMediaDialog({
  item,
  onClose,
}: {
  item: MediaItem
  onClose: () => void
}) {
  const [title, setTitle] = useState(item.title)
  const [author, setAuthor] = useState(item.author ?? '')
  const [cover, setCover] = useState(item.cover ?? '')

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Eintrag bearbeiten</DialogTitle>
          <DialogDescription className="break-all">
            {item.url}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (!title.trim()) return
            editMedia(item.id, {
              title: title.trim(),
              author: author.trim() || null,
              cover: cover.trim() || null,
            })
            onClose()
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="media-title">Titel</Label>
            <Input
              id="media-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              maxLength={200}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="media-author">Autor</Label>
            <Input
              id="media-author"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              maxLength={120}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="media-cover">Adresse des Covers</Label>
            <Input
              id="media-cover"
              type="url"
              pattern="https://.+"
              title="Bitte eine Adresse mit https:// angeben"
              placeholder="https://"
              value={cover}
              onChange={(event) => setCover(event.target.value)}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Abbrechen
            </Button>
            <Button type="submit">Speichern</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
