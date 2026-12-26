import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function PlaylistNameForm({
  label,
  submitLabel,
  initialName = '',
  autoFocus = false,
  onSubmit,
}: {
  label: string
  submitLabel: string
  initialName?: string
  autoFocus?: boolean
  onSubmit: (name: string) => void
}) {
  const [name, setName] = useState(initialName)

  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const trimmed = name.trim()
        if (!trimmed) return
        onSubmit(trimmed)
        setName('')
      }}
    >
      <Input
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-label={label}
        placeholder="Name der Playlist"
        maxLength={60}
        required
        autoFocus={autoFocus}
        className="min-w-0 bg-background"
      />
      <Button type="submit" variant="secondary">
        {submitLabel}
      </Button>
    </form>
  )
}
