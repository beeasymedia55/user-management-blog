import { Link } from '@tanstack/react-router'
import { site } from '@/config/site'
import { DiscMark } from './disc'

export function SiteFooter() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="mx-auto grid max-w-content gap-8 px-4 py-12 sm:grid-cols-[1fr_auto] sm:px-6">
        <div className="space-y-4">
          <p className="flex items-center gap-2.5 font-display text-2xl leading-none">
            <DiscMark className="text-primary" />
            {site.name}
          </p>
          <p className="max-w-md text-deep-muted">
            {site.slogan}. Artikel und Media-Einträge sind zum Start
            Beispielinhalte.
          </p>
        </div>
        <nav
          aria-label="Fußnavigation"
          className="flex gap-6 sm:flex-col sm:gap-2"
        >
          <Link to="/" className="underline-offset-4 hover:underline">
            Start
          </Link>
          <Link to="/artikel" className="underline-offset-4 hover:underline">
            Artikel
          </Link>
          <Link to="/media" className="underline-offset-4 hover:underline">
            Media Wall
          </Link>
        </nav>
      </div>
    </footer>
  )
}
