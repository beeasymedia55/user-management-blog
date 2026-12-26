/**
 * Media Wall, Favoriten und Playlists. In Meilenstein 1 liegen Änderungen im
 * localStorage dieses Browsers. Meilenstein 4 ersetzt NUR dieses Modul durch
 * Server-Funktionen mit Datenbank; die Komponenten nutzen nur die Exporte.
 */
import { useSyncExternalStore } from 'react'
import { toast } from 'sonner'
import { z } from 'zod'
import { platformLabels, type PlatformId } from '@/lib/media/platforms'
import { starterMedia } from './fixtures'
import type { MediaItem, Playlist } from './types'

const storageKey = 'rille.library.v1'

const librarySchema = z.object({
  media: z.array(
    z.object({
      id: z.string(),
      url: z.string().regex(/^https?:\/\//),
      platform: z.custom<PlatformId>(
        (value) => typeof value === 'string' && value in platformLabels,
      ),
      title: z.string(),
      author: z.string().nullable(),
      cover: z.string().startsWith('https://').nullable(),
    }),
  ),
  favorites: z.array(z.string()),
  playlists: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      trackIds: z.array(z.string()),
    }),
  ),
})

export type Library = {
  media: MediaItem[]
  favorites: string[]
  playlists: Playlist[]
}

const initial: Library = { media: starterMedia, favorites: [], playlists: [] }

let state = initial
let loaded = false
const listeners = new Set<() => void>()

function read(): Library {
  try {
    const raw = window.localStorage.getItem(storageKey)
    const parsed = raw ? librarySchema.safeParse(JSON.parse(raw)) : null
    return parsed?.success ? parsed.data : initial
  } catch {
    return initial
  }
}

function getSnapshot() {
  if (!loaded) {
    loaded = true
    state = read()
  }
  return state
}

function onStorage(event: StorageEvent) {
  if (event.key !== storageKey) return
  state = read()
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener('storage', onStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', onStorage)
  }
}

function update(change: (current: Library) => Library) {
  state = change(getSnapshot())
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state))
  } catch {
    toast.error('Der Browser konnte die Änderung nicht speichern.')
  }
  listeners.forEach((listener) => listener())
}

function updatePlaylist(id: string, change: (list: Playlist) => Playlist) {
  update((current) => ({
    ...current,
    playlists: current.playlists.map((list) =>
      list.id === id ? change(list) : list,
    ),
  }))
}

function insertAt<T>(items: T[], index: number, item: T) {
  return [...items.slice(0, index), item, ...items.slice(index)]
}

export function useLibrary() {
  return useSyncExternalStore(subscribe, getSnapshot, () => initial)
}

export function getLibrary() {
  return getSnapshot()
}

export function addMedia(items: MediaItem[]) {
  update((current) => ({ ...current, media: [...items, ...current.media] }))
}

export function editMedia(
  id: string,
  changes: Pick<MediaItem, 'title' | 'author' | 'cover'>,
) {
  update((current) => ({
    ...current,
    media: current.media.map((item) =>
      item.id === id ? { ...item, ...changes } : item,
    ),
  }))
}

/** Löscht den Eintrag überall und gibt eine Funktion zum Rückgängigmachen zurück. */
export function removeMedia(id: string) {
  const before = getSnapshot()
  const index = before.media.findIndex((item) => item.id === id)
  if (index < 0) return () => {}
  const item = before.media[index]
  const wasFavorite = before.favorites.includes(id)

  update((current) => ({
    media: current.media.filter((entry) => entry.id !== id),
    favorites: current.favorites.filter((entry) => entry !== id),
    playlists: current.playlists.map((list) => ({
      ...list,
      trackIds: list.trackIds.filter((entry) => entry !== id),
    })),
  }))

  return () =>
    update((current) => ({
      media: insertAt(current.media, index, item),
      favorites: wasFavorite ? [...current.favorites, id] : current.favorites,
      playlists: current.playlists.map((list) => {
        const position =
          before.playlists
            .find((old) => old.id === list.id)
            ?.trackIds.indexOf(id) ?? -1
        return position < 0
          ? list
          : { ...list, trackIds: insertAt(list.trackIds, position, id) }
      }),
    }))
}

export function toggleFavorite(id: string) {
  update((current) => ({
    ...current,
    favorites: current.favorites.includes(id)
      ? current.favorites.filter((entry) => entry !== id)
      : [...current.favorites, id],
  }))
}

export function createPlaylist(name: string, trackIds: string[] = []) {
  const playlist = { id: crypto.randomUUID(), name, trackIds }
  update((current) => ({
    ...current,
    playlists: [...current.playlists, playlist],
  }))
  return playlist
}

export function renamePlaylist(id: string, name: string) {
  updatePlaylist(id, (list) => ({ ...list, name }))
}

export function deletePlaylist(id: string) {
  const before = getSnapshot().playlists
  const index = before.findIndex((list) => list.id === id)
  if (index < 0) return () => {}
  const playlist = before[index]
  update((current) => ({
    ...current,
    playlists: current.playlists.filter((list) => list.id !== id),
  }))
  return () =>
    update((current) => ({
      ...current,
      playlists: insertAt(current.playlists, index, playlist),
    }))
}

export function toggleTrack(playlistId: string, mediaId: string) {
  updatePlaylist(playlistId, (list) => ({
    ...list,
    trackIds: list.trackIds.includes(mediaId)
      ? list.trackIds.filter((entry) => entry !== mediaId)
      : [...list.trackIds, mediaId],
  }))
}

export function moveTrack(playlistId: string, index: number, step: -1 | 1) {
  updatePlaylist(playlistId, (list) => {
    const target = index + step
    if (target < 0 || target >= list.trackIds.length) return list
    const trackIds = [...list.trackIds]
    ;[trackIds[index], trackIds[target]] = [trackIds[target], trackIds[index]]
    return { ...list, trackIds }
  })
}
