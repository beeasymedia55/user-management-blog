/**
 * BEISPIELINHALTE für Meilenstein 1. Einzige Stelle mit festen Inhalten.
 * Meilenstein 3 (Artikel) und 4 (Media) ersetzen diese Listen durch die
 * Datenbank. Hier bewusst keine Views, Likes oder Besucherzahlen: Zahlen
 * erscheinen erst, wenn sie wirklich gemessen werden.
 */
import type { Article, Category, MediaItem } from './types'

export const categories: Category[] = ['Sets', 'Platten', 'Technik', 'Szene']

export const articles: Article[] = [
  {
    slug: 'die-erste-stunde',
    title: 'Die erste Stunde gehört dem Raum',
    teaser:
      'Ein gutes Warm-up fällt kaum auf. Warum Zurückhaltung die schwerste Übung am Mixer ist und woran man sie erkennt.',
    category: 'Sets',
    author: 'Redaktion',
    date: '2026-12-22',
    cover: 'warmup',
    coverAlt:
      'Blick über einen DJ-Mixer in einen fast leeren Club mit einem einzelnen roten Scheinwerfer',
    tags: ['Warm-up', 'Dramaturgie', 'Club'],
    mediaId: 'mc-motor-system',
    body: [
      {
        type: 'p',
        text: 'Kurz nach Türöffnung stehen die Leute am Rand. Sie holen Getränke, suchen ihre Freunde, prüfen den Sound. Wer jetzt auflegt, spielt für Menschen, die noch gar nicht tanzen wollen. Genau das ist die Aufgabe.',
      },
      {
        type: 'p',
        text: 'Ein Warm-up gibt dem Raum eine Temperatur. Es legt fest, wie laut Gespräche werden, wie schnell sich Leute bewegen und wann aus dem Mitwippen ein Schritt wird. Das gelingt selten mit den stärksten Platten der Tasche.',
      },
      { type: 'h2', text: 'Platz lassen' },
      {
        type: 'p',
        text: 'Die häufigste Falle ist Ungeduld. Zwanzig Leute reagieren auf einen bekannten Track, also folgt der nächste. Nach vierzig Minuten ist das Tempo oben, und der Act danach muss dort einsteigen, wo eigentlich sein Höhepunkt gelegen hätte.',
      },
      {
        type: 'p',
        text: 'Hilfreich ist eine einfache Absprache: Mit welchem Tempo beginnt das nächste Set, und mit welcher Energie? Wer das weiß, kann rückwärts planen. Ein paar Schläge pro Minute unter diesem Wert zu enden, lässt der folgenden Person Luft.',
      },
      { type: 'h2', text: 'Lange Übergänge, wenig Gesang' },
      {
        type: 'p',
        text: 'Tracks mit langen Intros tragen ein ruhiges Set fast von allein. Gesang zieht Aufmerksamkeit an, deshalb wirkt er früh am Abend am besten, wenn er sparsam kommt. Und eine Pause im Bass fällt bei halber Lautstärke stärker auf, als man am Pult denkt.',
      },
      {
        type: 'p',
        text: 'Ob es funktioniert hat, zeigt sich nicht am Applaus. Es zeigt sich daran, dass die Fläche voll ist und niemand sagen kann, seit wann.',
      },
    ],
  },
  {
    slug: 'was-die-nadel-hoert',
    title: 'Was die Nadel wirklich hört',
    teaser:
      'Zwei Rillenflanken, ein Diamant und viel Physik. Eine kurze Erklärung, warum das letzte Stück einer Plattenseite anders klingt.',
    category: 'Technik',
    author: 'Redaktion',
    date: '2026-12-18',
    cover: 'nadel',
    coverAlt: 'Makroaufnahme einer roten Tonabnehmer-Nadel in der Plattenrille',
    tags: ['Vinyl', 'Tonabnehmer', 'Mastering'],
    mediaId: 'sc-flickermood',
    body: [
      {
        type: 'p',
        text: 'Eine Schallplatte hat pro Seite in der Regel genau eine Rille: eine lange Spirale von außen nach innen. In ihren beiden Flanken stecken der linke und der rechte Kanal, jeweils um 45 Grad geneigt. Die Nadel folgt beiden gleichzeitig.',
      },
      {
        type: 'p',
        text: 'Bewegt sie sich seitlich, hören wir ein Signal, das auf beiden Kanälen gleich ist. Bewegt sie sich auf und ab, unterscheiden sich die Kanäle. Tiefe Bässe werden deshalb meist mono geschnitten, denn große Höhenbewegungen könnten die Nadel aus der Spur heben.',
      },
      { type: 'h2', text: 'Innen wird es eng' },
      {
        type: 'p',
        text: 'Eine LP dreht sich immer gleich schnell, 33⅓-mal pro Minute. Außen legt die Nadel dabei rund einen halben Meter pro Sekunde zurück. Nahe am Label sind es nur noch gut zwanzig Zentimeter. Dieselbe Musik muss dort auf weniger als der halben Strecke Platz finden.',
      },
      {
        type: 'p',
        text: 'Vor allem Höhen leiden darunter. Wer eine Platte zusammenstellt, setzt deshalb gern ein ruhigeres Stück ans Ende der Seite. Und wer DJ-Musik presst, nimmt lieber eine Maxi mit einem Track pro Seite und 45 Umdrehungen.',
      },
      { type: 'h2', text: 'Was man selbst tun kann' },
      {
        type: 'p',
        text: 'Drei Dinge machen den größten Unterschied: eine saubere Platte, das vom Hersteller empfohlene Auflagegewicht und eine Nadel, die nicht über ihre Lebensdauer hinaus benutzt wird. Zu wenig Gewicht ist dabei nicht schonender. Eine springende Nadel beschädigt die Rille eher als eine, die sicher aufliegt.',
      },
    ],
  },
  {
    slug: 'zwei-euro-kiste',
    title: 'Die Zwei-Euro-Kiste richtig durchsuchen',
    teaser:
      'Unter dem Tisch stehen die Platten, die niemand sortiert hat. Eine Anleitung für Geduldige.',
    category: 'Platten',
    author: 'Redaktion',
    date: '2026-12-14',
    cover: 'kisten',
    coverAlt:
      'Hände blättern durch eine Holzkiste mit gebrauchten Schallplatten, eine rote Hülle ragt heraus',
    tags: ['Vinyl', 'Digging', 'Plattenladen'],
    mediaId: 'yt-frontier',
    body: [
      {
        type: 'p',
        text: 'Fast jeder Plattenladen hat sie: die Kiste, für die sich das Einsortieren nicht gelohnt hat. Darin liegen Schlager neben Library-Musik, verkratzte Hits neben Pressungen, die schlicht niemand kannte.',
      },
      { type: 'h2', text: 'Auf die Rückseite schauen' },
      {
        type: 'p',
        text: 'Das Cover verkauft, die Rückseite verrät. Wer hat gespielt, wer produziert, in welchem Studio? Ein einziger bekannter Name am Bass oder am Synthesizer reicht als Grund, reinzuhören. Mit der Zeit entsteht so ein Netz aus Namen, das besser führt als jede Empfehlung.',
      },
      {
        type: 'p',
        text: 'Auch die Spielzeiten helfen. Ein Stück mit sieben Minuten auf einer sonst braven Popplatte ist oft das, bei dem die Band einmal machen durfte, was sie wollte.',
      },
      { type: 'h2', text: 'Kratzer lesen' },
      {
        type: 'p',
        text: 'Gegen das Licht gehalten zeigt eine Platte mehr als unter der Ladenlampe. Feine, matte Linien sind meist nur optisch. Was man mit dem Fingernagel leicht spürt, wird man auch hören. Dunkle, breite Stellen am lautesten Teil eines Tracks deuten auf viele Durchgänge mit einer schlechten Nadel hin.',
      },
      {
        type: 'p',
        text: 'Und noch eine Regel für den Rückweg: lieber drei Platten mitnehmen, die man wirklich hört, als zwölf, die eine zweite Zwei-Euro-Kiste ergeben.',
      },
    ],
  },
  {
    slug: 'warum-tracklists-zaehlen',
    title: 'Warum Tracklists mehr sind als Listen',
    teaser:
      'Wer aufschreibt, was in einem Set lief, bewahrt mehr als Titel. Ein Plädoyer fürs Mitschreiben.',
    category: 'Szene',
    author: 'Redaktion',
    date: '2026-12-09',
    cover: 'tracklist',
    coverAlt:
      'Eine Hand schreibt in ein Notizbuch, daneben Kopfhörer mit rotem Kabel',
    tags: ['Tracklists', 'Archiv', 'Community'],
    mediaId: 'link-1001',
    body: [
      {
        type: 'p',
        text: 'Minute 43, der Track mit der Orgel: Was war das? Unter vielen Mitschnitten ist das die häufigste Frage. Meist kommt die Antwort von jemandem, der nie auflegt, aber sehr genau zuhört.',
      },
      {
        type: 'p',
        text: 'Eine Tracklist ist Quellenangabe und Einladung zugleich. Sie nennt die Leute, deren Musik ein Set überhaupt möglich macht, und sie führt Hörende zu deren übrigen Stücken. Ohne sie bleibt von einem guten Abend nur eine Datei mit Datum.',
      },
      { type: 'h2', text: 'So schreibt man brauchbar mit' },
      {
        type: 'p',
        text: 'Zeitmarke, Künstler, Titel, Version. Die Version wird am häufigsten vergessen und ist oft das Entscheidende, denn zwischen Original und Remix liegen manchmal zehn Jahre und ein ganzes Genre.',
      },
      {
        type: 'p',
        text: 'Unbekanntes gehört ebenfalls in die Liste. Ein ehrliches „ID“ mit Zeitmarke ist nützlicher als eine Vermutung, die sich danach durchs Netz kopiert. Manche Lücken schließen sich erst Monate später, wenn das Stück erscheint.',
      },
      { type: 'h2', text: 'Geheimnisse sind erlaubt' },
      {
        type: 'p',
        text: 'Nicht jede Person am Pult möchte alles verraten, und unveröffentlichte Musik verdient Rücksicht. Für alles andere gilt: Wer nennt, was läuft, nimmt sich selbst nichts weg.',
      },
    ],
  },
  {
    slug: 'fuenfundvierzig-minuten',
    title: 'Fünfundvierzig Minuten pro Seite',
    teaser:
      'Die Kassette zwang zum Auswählen. Was Playlists heute von dieser Grenze lernen können.',
    category: 'Platten',
    author: 'Redaktion',
    date: '2026-12-03',
    cover: 'kassette',
    coverAlt:
      'Durchsichtige Musikkassette mit roten Spulen und herausgezogenem Band auf petrolfarbenem Grund',
    tags: ['Mixtape', 'Kassette', 'Playlists'],
    mediaId: 'am-autobahn',
    body: [
      {
        type: 'p',
        text: 'Philips stellte die Kompaktkassette 1963 auf der Funkausstellung in Berlin vor. Gedacht war sie zunächst eher für Sprache als für Musik. Das Band läuft mit nur 4,76 Zentimetern pro Sekunde, und wer genau hinhört, hört das auch.',
      },
      {
        type: 'p',
        text: 'Trotzdem wurde ausgerechnet dieses Format zum persönlichsten von allen. Eine C90 bot zweimal fünfundvierzig Minuten, und die wollten gefüllt sein. In Echtzeit, mit dem Finger auf der Pausentaste.',
      },
      { type: 'h2', text: 'Die Grenze war das Werkzeug' },
      {
        type: 'p',
        text: 'Weil der Platz endlich war, musste jedes Stück begründet werden. Was öffnet Seite A? Welcher Song passt noch in die letzten drei Minuten? Und was hört man nach dem Umdrehen, wenn kurz Stille war?',
      },
      {
        type: 'p',
        text: 'Eine Playlist kennt diese Fragen nicht. Sie wächst einfach weiter, bis niemand mehr weiß, warum der vierhundertste Titel dabei ist.',
      },
      { type: 'h2', text: 'Ein Vorschlag' },
      {
        type: 'p',
        text: 'Baue eine Playlist mit höchstens zwölf Stücken. Lege die Reihenfolge fest und höre sie einmal ganz durch, ohne zu springen. Danach fliegt mindestens ein Titel raus. Das fühlt sich erstaunlich nach Kassette an, nur ohne Bandsalat.',
      },
    ],
  },
]

/** Echte Einträge. Titel und Cover stammen von den Plattformen selbst. */
export const starterMedia: MediaItem[] = [
  {
    id: 'yt-fred-again',
    url: 'https://www.youtube.com/watch?v=c0-hvjV2A5Y',
    platform: 'youtube',
    title: 'Fred again.. | Boiler Room: London',
    author: 'Boiler Room',
    cover: 'https://i.ytimg.com/vi/c0-hvjV2A5Y/hqdefault.jpg',
  },
  {
    id: 'sc-flickermood',
    url: 'https://soundcloud.com/forss/flickermood',
    platform: 'soundcloud',
    title: 'Flickermood',
    author: 'Forss',
    cover: 'https://i1.sndcdn.com/artworks-000067273316-smsiqx-t500x500.jpg',
  },
  {
    id: 'mc-motor-system',
    url: 'https://www.mixcloud.com/NTSRadio/motor-system-5th-november-2026/',
    platform: 'mixcloud',
    title: 'Motor System - 5th November 2026',
    author: 'NTS Radio',
    cover:
      'https://thumbnailer.mixcloud.com/unsafe/640x640/extaudio/8/1/7/c/6899-f9e1-4ebc-9d98-53adb00a83ff',
  },
  {
    id: 'yt-frontier',
    url: 'https://www.youtube.com/watch?v=qLrnkK2YEcE',
    platform: 'youtube',
    title: 'The Avalanches - Frontier Psychiatrist (Official HD Video)',
    author: 'TheAvalanchesVEVO',
    cover: 'https://i.ytimg.com/vi/qLrnkK2YEcE/hqdefault.jpg',
  },
  {
    id: 'am-autobahn',
    url: 'https://music.apple.com/de/album/autobahn-remastered/693110726',
    platform: 'apple-music',
    title: 'Autobahn (Remastered)',
    author: 'Kraftwerk',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/58/d9/37/58d93768-10ae-680c-fab3-7fec6ecab1fc/5099969958656.jpg/600x600bb.jpg',
  },
  {
    id: 'sp-dummy',
    url: 'https://open.spotify.com/album/3539EbNgIdEDGBKkUf4wno',
    platform: 'spotify',
    title: 'Dummy',
    author: 'Portishead',
    cover:
      'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02dc20397b139223620af148f6',
  },
  {
    id: 'vi-mountain',
    url: 'https://vimeo.com/22439234',
    platform: 'vimeo',
    title: 'The Mountain',
    author: 'TSO Photography',
    cover:
      'https://i.vimeocdn.com/video/145027281-cf3e3e047a52e2210b26bbcf42fcde909a80a7dd023a757b95af01936d065ec0-d_1280?region=us',
  },
  {
    id: 'dz-ram',
    url: 'https://www.deezer.com/album/6575789',
    platform: 'deezer',
    title: 'Random Access Memories',
    author: 'Daft Punk',
    cover:
      'https://cdn-images.dzcdn.net/images/cover/311bba0fc112d15f72c8b5a65f0456c1/1000x1000.jpg',
  },
  {
    id: 'yt-solomun',
    url: 'https://www.youtube.com/watch?v=bk6Xst6euQk',
    platform: 'youtube',
    title: 'Solomun | Boiler Room: Tulum',
    author: 'Boiler Room',
    cover: 'https://i.ytimg.com/vi/bk6Xst6euQk/hqdefault.jpg',
  },
  {
    id: 'link-1001',
    url: 'https://www.1001tracklists.com/',
    platform: '1001tracklists',
    title: '1001Tracklists: Archiv für DJ-Tracklists',
    author: null,
    cover: null,
  },
]
