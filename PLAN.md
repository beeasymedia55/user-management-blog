# Roadmap: Rille

„Rille“ ist ein Arbeitstitel und steht nur in `src/config/site.ts`.
Jeder Meilenstein ist für sich nutzbar. Regeln für alle: keine erfundenen Zahlen, keine Knöpfe ohne Funktion, keine Kommentare unter Artikeln, Admin-Tabellen erscheinen auf dem Handy als Karten.

## 1. Sichtbare Oberfläche (fertig)

- Startseite mit Hero, Artikel-Karussell, neuesten Artikeln, Kategorien und Media-Wall-Vorschau
- Artikelübersicht mit Kategorien und Header-Suche (Titel, Kategorie, Autor, Tags, Text)
- Artikel-Detailseite
- Media Wall: Links einzeln oder gesammelt hinzufügen, Plattform-Erkennung, Player, Favoriten, Bearbeiten, Löschen
- Playlists mit Umbenennen, Reihenfolge und „Jetzt läuft“-Leiste
- 404-Seite

Artikel sind Beispieltexte aus `src/data/fixtures.ts`. Media-Änderungen liegen im Browser (`src/data/library-store.ts`).

## 2. Konten und Rollen

- Datenmodell in Netlify Database (Drizzle, `db/schema.ts`): Users, Sessions, Settings, Login-Ereignisse
- Ersteinrichtung: Solange kein Konto existiert, legt der erste Besuch das Root-Konto an
- Login mit E-Mail oder Username, Logout, Registrierung (abschaltbar), Passwort ändern nach Prüfung des alten
- Rollen Root, Admin, Editor, Author, Member. Jede Server-Funktion prüft die Rolle selbst, nicht nur die Oberfläche
- Admin-Bereich mit User-Verwaltung: anlegen, bearbeiten, sperren, löschen, Suche, Rollen-Filter
- Login-Versuche begrenzen, jeder Versuch wird mit IP und Uhrzeit protokolliert

**Passwörter:** Gesalzen und mit SHA-256, wie gewünscht, aber als PBKDF2-HMAC-SHA-256 mit eigenem Salt pro User und hoher Rundenzahl. Ein einzelner SHA-256-Durchlauf lässt sich nach einem Datenleck sehr schnell durchprobieren.

**Reihenfolge beim Start:** Die Seite bleibt privat, bis das Root-Konto angelegt ist. Sonst könnte eine fremde Person es zuerst einrichten.

## 3. Artikel und Profile

- Artikel in der Datenbank: erstellen, bearbeiten, löschen. Autoren nur eigene, Editor und höher alle
- Bild-Upload über Netlify Blobs
- View-Zähler und Like-Button (einmal pro eingeloggtem User)
- Profilseiten: Name, Bio, quadratisches Profilbild, Theme, „Member since“, eigene Inhalte, Statistiken, Badges
- Autorennamen verlinken auf das öffentliche Profil

## 4. Media Wall für alle

- Einträge, Favoriten und private Playlists in der Datenbank statt im Browser. Ersetzt nur `src/data/library-store.ts`
- Titel und Cover über den Server holen. Das ergänzt Deezer und die Plattformen, die Browser-Abfragen sperren
- Player für Bandcamp, Audius und hearthis.at (der Server schlägt die nötige interne ID nach)
- YouTube-Playlist-Import: bis zu 15 Videos aus dem Feed, Duplikate überspringen
- Media Manager und Media Library im Admin mit Refresh-Knöpfen für Plattform, Titel und Cover

## 5. Settings und SEO

- Seitenname, Slogan, Farben, Logo, Hero, Navigation, Ankündigungs-Banner, Custom CSS
- Schalter für Newsletter, Chat, Registrierung und Wartungsmodus
- SEO-Titel, Beschreibung und Google-Analytics-ID (lädt erst nach Einwilligung)
- Seiten für Impressum und Datenschutz

## 6. Newsletter, Besucherzähler, Analytics

- Newsletter-Anmeldung, Abonnenten-Liste mit Aktivieren, Abmelden und CSV-Export
- Visit Counter oben und im Footer: Today, Peak, Weekly, Total. Eine IP zählt einmal in 24 Stunden, gespeichert wird nur ein gesalzener Hash
- Dashboard und Analytics: Page Views, Visitors, 7-Tage-Balken, Top-Artikel, Top-Quellen

## 7. Community-Chat

- Nur für eingeloggte User, für Gäste unsichtbar
- Nachrichten mit Emoji-Picker und Bild-Upload, Profilbild, Admin-Badge, Uhrzeit
- Eigene Nachrichten löschen, Admins löschen jede
- Neue Nachrichten kommen durch regelmäßiges Nachladen alle paar Sekunden

## 8. Redaktion und Verwaltung

- Content Calendar und Content Planner mit Status
- File Vault: hochladen, auflisten, löschen
- Financial: Einnahmen und Ausgaben mit Liste und Summe, nur für Root

## 9. Sicherheit und Betrieb

- Security Center: Login-Erfolge, Fehlversuche, IP-Logs mit Löschfrist
- System Health und System Logs: ansehen, exportieren, leeren
- Backup und Export als JSON mit Import. Passwort-Hashes und Sessions sind nie enthalten
