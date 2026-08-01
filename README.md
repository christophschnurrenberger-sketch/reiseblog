# Fairway54 – Golf-Einstiegsguide für Handicap 54 bis 36

Statische Website für Golfanfängerinnen und Golfanfänger im Handicap-Bereich 54 bis 36.
Aufgebaut wie ein Ratgeber-Portal: fünf Rubriken mit Dropdown-Navigation, ausführliche
Artikel, Newsletter-Anbindung, zwei interaktive Rechner und Affiliate-Integration.

**Kein Framework, keine npm-Abhängigkeiten, keine CDN-Aufrufe.** Ein Node-Skript rendert
alle Seiten nach `docs/` – direkt über GitHub Pages ausrollbar.

---

## Schnellstart

```bash
node build.js          # baut alles nach docs/
python3 -m http.server 8080 --directory docs   # lokal ansehen
```

---

## Projektstruktur

```
build.js                 Generator (führt alles zusammen, prüft Links)
src/
  config.js              ⚙️  Domain, Newsletter-Endpunkt, Affiliate-IDs
  nav.js                 🧭  Navigationsbaum – Quelle für Menü, Footer, Sitemap
  layout.js              HTML-Gerüst: Header mit Mega-Dropdowns, Footer, SEO-Meta
  components.js          Bausteine: Karten, Tabellen, Callouts, Empfehlungsboxen, FAQ …
  data/shops.js          🛒  Ziel-URLs der Produktempfehlungen
  assets/                site.css, site.js, favicon.svg
  pages/
    _article.js          Standardgerüst einer Inhaltsseite
    _section-index.js    Rubrik-Übersichten (automatisch aus nav.js)
    index.js             Startseite
    einstieg/ …          je eine Datei pro Artikel
docs/                    ✅ Build-Ergebnis (wird committet, von Pages ausgeliefert)
```

Der Generator prüft bei jedem Lauf, dass **jeder interne Link ein Ziel hat**. Bricht der
Build ab, steht der defekte Link im Klartext in der Konsole.

---

## Vor dem Livegang anpassen

Alle Platzhalter beginnen mit `BITTE_` oder `DEIN_` und lassen sich so finden:

```bash
grep -rn "BITTE_\|DEIN-\|DEIN_" src/
```

### 1. Domain (`src/config.js`)

```js
origin: 'https://www.fairway54.de',   // ohne Slash am Ende
```

Wird für Canonical-Tags, Open Graph, `sitemap.xml` und `robots.txt` verwendet.

### 2. Newsletter (`src/config.js`)

Die Seite ist statisch und braucht einen externen, **Double-Opt-in-fähigen** Dienst
(CleverReach, Brevo, MailerLite, Rapidmail …):

```js
const newsletter = {
  action: 'https://…/subscribe',   // Formular-Endpunkt des Anbieters
  emailField: 'email',
  nameField: 'first_name',
};
```

Solange der Platzhalter steht, zeigt das Formular einen Hinweis statt zu senden.
Das Formular enthält bereits Honeypot-Spamschutz, Client-Validierung, Einwilligungs-
Checkbox und den Double-Opt-in-Hinweis.

### 3. Affiliate-Programme (`src/config.js` + `src/data/shops.js`)

`config.js` enthält die Partner-IDs, `data/shops.js` die Ziel-URLs.

```js
amazon: { tag: 'DEIN-AMAZON-TAG-21', suffix: '?tag=DEIN-AMAZON-TAG-21' },
golfhouse: { template: 'https://www.awin1.com/cread.php?awinmid=…&awinaffid=…&ued={{url}}' },
```

`{{url}}` wird durch die URL-kodierte Ziel-URL ersetzt. Solange nichts hinterlegt ist,
werden die Links ohne Tracking ausgegeben – die Seite funktioniert also jederzeit.

Alle Produktempfehlungen sind bewusst **kategoriebasiert** statt auf Artikelnummern:
Spezifikationen und Preisrahmen veralten nicht, Artikelnummern schon. Die Links in
`data/shops.js` zeigen aktuell auf Amazon-Suchergebnisse und sollten nach Freischaltung
deiner Programme durch die Kategorieseiten deiner Partnershops ersetzt werden.

**Kennzeichnung** ist überall eingebaut: Sternchen am Link, Hinweiskasten über jedem
Empfehlungsblock, Disclosure im Footer und eine eigene Seite `/affiliate-hinweis.html`.

### 4. Rechtstexte

`src/pages/impressum.js` und `src/pages/datenschutz.js` müssen mit echten Daten gefüllt
und **anwaltlich geprüft** werden. Die CSS-Klasse `.ph` markiert auszufüllende Stellen gelb.

---

## Veröffentlichen über GitHub Pages

1. `node build.js`
2. Commit inklusive `docs/`
3. Repository → **Settings → Pages** → Source: `Deploy from a branch`,
   Branch: dein Branch, Ordner: **`/docs`**

`docs/.nojekyll` wird automatisch erzeugt, damit Pages die Dateien unverändert ausliefert.

---

## Eine neue Seite anlegen

1. Datei unter `src/pages/<rubrik>/<name>.js` anlegen – am einfachsten eine bestehende
   Seite kopieren, sie nutzen alle `_article.js`.
2. Eintrag in `src/nav.js` bei der passenden Rubrik ergänzen (`href`, `label`, `teaser`).
   Damit erscheint sie automatisch im Dropdown, im Footer, in der Rubrik-Übersicht,
   in der Sitemap und in der Vor/Zurück-Navigation.
3. Pfad in `build.js` unter `PAGE_MODULES` eintragen.
4. `node build.js`

---

## Inhalte

**43 Seiten, alle ausgearbeitet.**

| Rubrik | Artikel | Inhalt |
|---|---|---|
| Startseite | 1 | Hero, Rubriken, Werkzeuge, FAQ |
| **Einstieg** | 6 | Fahrplan, Platzreife, Handicap/WHS, Kosten, Mitgliedschaft, Glossar (94 Begriffe) |
| **Ausrüstung** | 10 | Checkliste, Schläger, Komplettsets, Bälle, Schuhe, Bag & Trolley, Kleidung, Zubehör, Trainingshilfen, Gebrauchtkauf |
| **Technik & Training** | 7 | Grundlagen, Golfschwung, Kurzspiel, Putten, Bunker, 12-Wochen-Plan, Driving Range |
| **Auf dem Platz** | 6 | Erste Runde, Regeln, Etikette, Zählweisen, vorgabenwirksame Runden, Course Management |
| **Service** | 5 | Schläger-Finder, Stableford-Rechner, Newsletter, FAQ (31 Fragen), Über uns |
| Rubrikseiten | 5 | automatisch aus `nav.js` erzeugt |
| Recht | 3 | Impressum, Datenschutz, Affiliate-Hinweis |

### Die beiden Werkzeuge

- **Schläger-Finder** (`/tools/schlaeger-finder.html`) – sieben Fragen zu Budget,
  Spielhäufigkeit, Körpergröße, Schwungtempo, Händigkeit und Transport. Ergebnis ist eine
  Empfehlung mit Setgröße, Schaftflex, Längenanpassung, Bag-Typ und Preisrahmen.
- **Stableford- & Handicap-Rechner** (`/tools/stableford-rechner.html`) – berechnet das
  Course Handicap aus Index, Slope, Course Rating und Par, verteilt die Vorgabenschläge
  nach Stroke Index auf die einzelnen Löcher und ermittelt die Stableford-Punkte Loch für
  Loch. Für 9 und 18 Löcher.

Beide rechnen ausschließlich im Browser – keine Datenübertragung, keine Speicherung.
Die Logik steht in `src/assets/site.js` (`initFinder`, `initScorer`).

---

## Technische Eckdaten

- **Barrierefreiheit**: Skip-Link, sichtbare Fokus-Ringe, ARIA an Navigation und
  Formularen, Tastaturbedienung der Dropdowns, `prefers-reduced-motion` berücksichtigt.
- **SEO**: Canonical-Tags, Open Graph, Twitter Cards, `sitemap.xml`, `robots.txt`,
  strukturierte Daten (Article, FAQPage, BreadcrumbList, WebSite).
- **Performance**: keine externen Requests, Systemschriften, inline SVG-Icons,
  Gesamtgewicht pro Seite unter 60 kB.
- **Responsive**: Mega-Dropdowns am Desktop, Vollbild-Akkordeon auf Mobilgeräten;
  Tabellen scrollen horizontal in eigenem Container.
- **Druckansicht**: Navigation, Newsletter und Werbeblöcke werden ausgeblendet.
