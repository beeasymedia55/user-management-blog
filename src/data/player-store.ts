/** Was gerade läuft. Lebt nur im Speicher: Ein Neuladen stoppt die Musik. */
import { useSyncExternalStore } from 'react'
import type { MediaItem } from './types'

export type NowPlaying = {
  queue: MediaItem[]
  index: number
  playlist: { id: string; name: string } | null
}

let state: NowPlaying | null = null
const listeners = new Set<() => void>()

function set(next: NowPlaying | null) {
  state = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useNowPlaying() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => null,
  )
}

export function playItem(item: MediaItem) {
  set({ queue: [item], index: 0, playlist: null })
}

export function playPlaylist(
  playlist: { id: string; name: string },
  queue: MediaItem[],
  index = 0,
) {
  if (queue.length > 0) set({ queue, index, playlist })
}

export function skip(step: -1 | 1) {
  if (!state) return
  const index = state.index + step
  if (index >= 0 && index < state.queue.length) set({ ...state, index })
}

export function stopPlayback() {
  set(null)
}
