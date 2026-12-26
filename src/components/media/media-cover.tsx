import { useState } from 'react'
import { DiscMark } from '@/components/site/disc'
import type { MediaItem } from '@/data/types'
import { platformLabels } from '@/lib/media/platforms'

/** Plattform-Cover, oder eine gezeichnete Hülle, wenn keines lädt. */
export function MediaCover({ item }: { item: MediaItem }) {
  const [failed, setFailed] = useState<string | null>(null)

  if (!item.cover || failed === item.cover) {
    return (
      <div className="flex size-full flex-col justify-between bg-deep p-4 text-deep-foreground">
        <DiscMark className="size-12 text-primary" />
        <span className="font-display text-lg leading-tight break-words">
          {platformLabels[item.platform]}
        </span>
      </div>
    )
  }
  return (
    <img
      src={item.cover}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(item.cover)}
      className="size-full object-cover"
    />
  )
}
