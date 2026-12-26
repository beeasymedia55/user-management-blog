import { cn } from '@/lib/utils'

const widths = [320, 640, 960]

function source(name: string, width: number) {
  const url = encodeURIComponent(`/img/${name}.jpg`)
  return `/.netlify/images?url=${url}&w=${width}&fm=webp`
}

/** Artikelbild aus public/img, über das Netlify Image CDN verkleinert. */
export function CoverImage({
  name,
  alt,
  sizes,
  priority = false,
  className,
}: {
  name: string
  alt: string
  sizes: string
  priority?: boolean
  className?: string
}) {
  return (
    <img
      src={source(name, 640)}
      srcSet={widths.map((w) => `${source(name, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      width={1024}
      height={1024}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={cn('object-cover', className)}
    />
  )
}
