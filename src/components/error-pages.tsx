import {
  Link,
  useRouter,
  type ErrorComponentProps,
} from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="grid min-h-[65svh] place-items-center px-6 py-16">
      <div className="max-w-md space-y-6 text-center">
        <p className="font-display text-8xl leading-none text-primary">404</p>
        <h1 className="font-display text-3xl">Seite nicht gefunden</h1>
        <p className="text-muted-foreground">
          Unter dieser Adresse liegt nichts. Prüfe die Schreibweise oder gehe
          zurück zur Startseite.
        </p>
        <Button asChild>
          <Link to="/">Zur Startseite</Link>
        </Button>
      </div>
    </div>
  )
}

export function RouteErrorPage({ reset }: ErrorComponentProps) {
  const router = useRouter()

  return (
    <div className="grid min-h-[65svh] place-items-center px-6 py-16">
      <div className="max-w-md space-y-6 text-center">
        <h1 className="font-display text-3xl">
          Diese Seite konnte nicht laden
        </h1>
        <p role="alert" className="text-muted-foreground">
          Versuche es noch einmal oder gehe zurück zur Startseite.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => {
              void router.invalidate()
              reset()
            }}
          >
            Erneut versuchen
          </Button>
          <Button variant="outline" asChild>
            <a href="/">Zur Startseite</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
