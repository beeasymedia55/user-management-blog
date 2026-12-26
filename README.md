# Rille

Musikblog mit Media Wall: Artikel über Sets, Platten und Technik, dazu eine Wand mit Tracks, Mixen und Videos von vielen Plattformen. „Rille“ ist ein Arbeitstitel (`src/config/site.ts`).

## Was es gibt

- `/` Startseite mit Artikel-Karussell und Media-Vorschau
- `/artikel` Übersicht mit Kategorien und Suche
- `/artikel/…` Artikelseite mit passendem Track
- `/media` Media Wall mit Playlists und Player

Die Artikel sind Beispieltexte. Einträge, Favoriten und Playlists der Media Wall speichert derzeit der Browser.

## Technik

TanStack Start (React 19, TypeScript), Tailwind CSS 4, shadcn/ui, Zod, Vitest. Läuft auf Netlify, Bilder kommen über das Netlify Image CDN. Schriften sind selbst gehostet.

## Lokal starten

Node 22.13+ oder 24 und pnpm:

```bash
pnpm install
netlify dev        # http://localhost:8888, mit Image CDN
pnpm test          # Tests
pnpm typecheck     # nach dem ersten Start, erzeugt vorher die Routen-Typen
```

## Wie es weitergeht

Als Nächstes kommen Konten und Rollen, danach Artikelverwaltung, gemeinsame Media Wall, Settings, Newsletter und Statistik, Chat, Redaktionswerkzeuge und Sicherheit. Details in [PLAN.md](PLAN.md).
