import { cn } from '@/lib/utils'

/** Konzentrische Rillen-Bögen. Radius, Breite, Startwinkel, Länge in Grad. */
const rings: Array<[number, number, number, number, string]> = [
  [478, 40, 200, 215, 'var(--primary)'],
  [408, 58, 20, 170, 'var(--deep-foreground)'],
  [326, 72, 130, 235, 'var(--primary)'],
  [250, 44, -40, 150, 'var(--deep-foreground)'],
  [190, 32, 90, 250, 'var(--primary)'],
  [142, 22, 230, 190, 'var(--deep-foreground)'],
  [106, 14, 10, 260, 'var(--primary)'],
]

export function Disc({
  className,
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {rings.map(([radius, width, start, sweep, color]) => (
        <circle
          key={radius}
          cx="500"
          cy="500"
          r={radius}
          stroke={color}
          strokeWidth={width}
          pathLength={360}
          strokeDasharray={`${sweep} 360`}
          transform={`rotate(${start} 500 500)`}
        />
      ))}
    </svg>
  )
}

/** Kleine Fassung für Logo und „Jetzt läuft“. Nutzt die aktuelle Textfarbe. */
export function DiscMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={cn('size-7', className)}
    >
      <circle
        cx="16"
        cy="16"
        r="13"
        strokeWidth="4.5"
        pathLength={360}
        strokeDasharray="230 360"
        transform="rotate(-50 16 16)"
      />
      <circle
        cx="16"
        cy="16"
        r="6"
        strokeWidth="3.5"
        pathLength={360}
        strokeDasharray="250 360"
        transform="rotate(100 16 16)"
      />
    </svg>
  )
}
