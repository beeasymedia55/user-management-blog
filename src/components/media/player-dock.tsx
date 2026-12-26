import { ExternalLinkIcon } from 'lucide-react'
import { skip, useNowPlaying } from '@/data/player-store'
import type { MediaItem } from '@/data/types'
import { detectMedia, platformLabels } from '@/lib/media/platforms'

/**
 * Der einzige Player der Seite. Er hängt im Root-Layout und läuft deshalb
 * beim Seitenwechsel weiter. Erst ein Klick auf Abspielen lädt den Embed.
 */
export function PlayerDock() {
  const playing = useNowPlaying()
  if (!playing) return null
  const item = playing.queue[playing.index]

  return (
    <>
      {/* Hält das Seitenende frei, damit der Player nichts verdeckt. */}
      <div aria-hidden="true" className="h-80 bg-deep" />
      <aside
        aria-label="Player"
        className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-primary bg-deep text-deep-foreground shadow-2xl sm:right-6 sm:bottom-6 sm:left-auto sm:w-[25rem]"
      >
        {/* Der Index im Key startet auch denselben Track neu. */}
        <PlayerFrame key={`${playing.index}-${item.id}`} item={item} />
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 px-3 py-2 text-sm underline-offset-4 hover:underline"
        >
          Auf {platformLabels[item.platform]} öffnen
          <ExternalLinkIcon className="size-4 shrink-0" />
        </a>
      </aside>
    </>
  )
}

function PlayerFrame({ item }: { item: MediaItem }) {
  const player = detectMedia(item.url, window.location.hostname)?.player

  if (player?.kind === 'iframe') {
    return (
      <iframe
        src={player.src}
        title={`Player: ${item.title}`}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write"
        referrerPolicy="strict-origin-when-cross-origin"
        className="block w-full"
        style={
          player.ratio
            ? { aspectRatio: player.ratio }
            : { height: `min(${player.height}px, 60svh)` }
        }
      />
    )
  }

  if (player?.kind === 'audio') {
    return (
      <audio
        src={player.src}
        controls
        autoPlay
        onEnded={() => skip(1)}
        className="block w-full p-3"
      />
    )
  }

  if (player?.kind === 'video') {
    return (
      <video
        src={player.src}
        controls
        autoPlay
        playsInline
        onEnded={() => skip(1)}
        className="block aspect-video w-full bg-black"
      />
    )
  }

  return (
    <p className="p-4">
      <strong className="block">{item.title}</strong>
      Dieser Eintrag lässt sich hier nicht einbetten. Öffne ihn in einem neuen
      Tab oder springe zum nächsten Track.
    </p>
  )
}
