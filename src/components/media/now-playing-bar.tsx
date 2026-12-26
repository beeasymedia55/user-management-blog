import { SkipBackIcon, SkipForwardIcon, SquareIcon } from 'lucide-react'
import { DiscMark } from '@/components/site/disc'
import { skip, stopPlayback, useNowPlaying } from '@/data/player-store'
import { platformLabels } from '@/lib/media/platforms'

const control =
  'grid size-10 place-items-center transition-colors hover:bg-black/20 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white disabled:opacity-40 disabled:hover:bg-transparent'

export function NowPlayingBar() {
  const playing = useNowPlaying()
  if (!playing) return null

  const { queue, index, playlist } = playing
  const item = queue[index]
  const position = `${index + 1}/${queue.length}`

  return (
    <section
      aria-label="Jetzt läuft"
      className="sticky top-0 z-40 bg-primary text-primary-foreground"
    >
      <div className="mx-auto flex max-w-content items-center gap-3 px-4 sm:px-6">
        <DiscMark className="disc-spin size-6 shrink-0" />
        <p
          aria-live="polite"
          className="min-w-0 flex-1 py-2 leading-tight sm:flex sm:items-baseline sm:gap-3"
        >
          <span className="sr-only sm:not-sr-only sm:shrink-0">
            Jetzt läuft
          </span>
          <strong className="block truncate font-bold">{item.title}</strong>
          <span className="block truncate text-sm sm:shrink-0 sm:text-base">
            {platformLabels[item.platform]}
            {playlist && `, ${playlist.name} ${position}`}
          </span>
        </p>
        <div className="flex shrink-0">
          {playlist && (
            <>
              <button
                type="button"
                aria-label="Vorheriger Track"
                disabled={index === 0}
                onClick={() => skip(-1)}
                className={control}
              >
                <SkipBackIcon className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Nächster Track"
                disabled={index === queue.length - 1}
                onClick={() => skip(1)}
                className={control}
              >
                <SkipForwardIcon className="size-5" />
              </button>
            </>
          )}
          <button
            type="button"
            aria-label="Wiedergabe stoppen"
            onClick={stopPlayback}
            className={control}
          >
            <SquareIcon className="size-5 fill-current" />
          </button>
        </div>
      </div>
    </section>
  )
}
