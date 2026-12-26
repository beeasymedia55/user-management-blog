import { ExternalLinkIcon, PlayIcon, SquareIcon } from 'lucide-react'
import { playItem, stopPlayback, useNowPlaying } from '@/data/player-store'
import type { MediaItem } from '@/data/types'
import { detectMedia, platformLabels } from '@/lib/media/platforms'
import { cn } from '@/lib/utils'

/** Abspielen, stoppen oder, wenn kein Player möglich ist, extern öffnen. */
export function PlayButton({
  item,
  className,
}: {
  item: MediaItem
  className?: string
}) {
  const playing = useNowPlaying()
  const isCurrent = playing?.queue[playing.index]?.id === item.id
  const canPlay = detectMedia(item.url)?.player.kind !== 'link'
  const style = cn(
    'grid size-12 place-items-center bg-primary text-primary-foreground transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
    className,
  )

  if (!canPlay) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.title} auf ${platformLabels[item.platform]} öffnen (neuer Tab)`}
        className={style}
      >
        <ExternalLinkIcon className="size-5" />
      </a>
    )
  }
  return (
    <button
      type="button"
      aria-label={
        isCurrent ? `${item.title} stoppen` : `${item.title} abspielen`
      }
      onClick={() => (isCurrent ? stopPlayback() : playItem(item))}
      className={style}
    >
      {isCurrent ? (
        <SquareIcon className="size-5 fill-current" />
      ) : (
        <PlayIcon className="size-5 fill-current" />
      )}
    </button>
  )
}
