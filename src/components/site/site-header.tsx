import { useEffect, useRef } from 'react'
import { Link, useNavigate, useSearch } from '@tanstack/react-router'
import { SearchIcon } from 'lucide-react'
import { site } from '@/config/site'
import { DiscMark } from './disc'

const navLink =
  'border-b-2 border-transparent py-1 font-medium transition-colors hover:border-foreground data-[status=active]:border-primary'

export function SiteHeader() {
  return (
    <header className="border-b border-foreground/15 bg-background">
      <div className="mx-auto flex max-w-content flex-wrap items-center gap-x-8 gap-y-3 px-4 py-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-2xl leading-none"
        >
          <DiscMark className="text-primary" />
          {site.name}
        </Link>
        <nav
          aria-label="Hauptnavigation"
          className="ml-auto flex gap-6 sm:ml-0"
        >
          <Link to="/artikel" className={navLink}>
            Artikel
          </Link>
          <Link to="/media" className={navLink}>
            Media Wall
          </Link>
        </nav>
        <HeaderSearch />
      </div>
    </header>
  )
}

function HeaderSearch() {
  const navigate = useNavigate()
  const search: { q?: string } = useSearch({ strict: false })
  const input = useRef<HTMLInputElement>(null)
  const query = search.q ?? ''

  // Feld folgt der Adresse, etwa nach „Zurück“ oder einem Klick auf ein Tag.
  useEffect(() => {
    if (input.current) input.current.value = query
  }, [query])

  return (
    <form
      role="search"
      action="/artikel"
      className="flex w-full border border-input bg-card focus-within:border-foreground sm:ml-auto sm:w-72"
      onSubmit={(event) => {
        event.preventDefault()
        const q = input.current?.value.trim()
        void navigate({ to: '/artikel', search: q ? { q } : {} })
      }}
    >
      <input
        ref={input}
        name="q"
        type="search"
        defaultValue={query}
        aria-label="Artikel durchsuchen"
        placeholder="Artikel durchsuchen"
        className="h-10 min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-muted-foreground"
      />
      <button
        type="submit"
        aria-label="Suchen"
        className="grid w-10 place-items-center transition-colors hover:bg-foreground hover:text-background"
      >
        <SearchIcon className="size-4" />
      </button>
    </form>
  )
}
