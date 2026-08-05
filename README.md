# Fairway54 – Golf-Einstiegsguide für Handicap 54 bis 36

Statische Website für Golfanfängerinnen und Golfanfänger im Handicap-Bereich 54 bis 36.
Aufgebaut wie ein Ratgeber-Portal: fünf Rubriken mit Dropdown-Navigation, ausführliche
Artikel, Newsletter-Anbindung, zwei interaktive Rechner und Affiliate-Integration.

**Kein Framework, keine npm-Abhängigkeiten, keine CDN-Aufrufe.** Ein Node-Skript rendert
alle Seiten nach `dist/`. Dieser Ordner wird per FTP auf einen ganz normalen Webspace
geladen – es wird kein Node, kein PHP und keine Datenbank auf dem Server benötigt.

---

## Schnellstart

```bash
node build.js     # baut alles nach dist/
```

Danach **`dist/index.html` doppelklicken** – die Seite öffnet sich im Browser und
funktioniert vollständig, inklusive Navigation und beider Rechner. Ein lokaler Server ist
nicht nötig, weil intern relativ verlinkt wird.

Wer trotzdem einen Server möchte (etwa um die `.htaccess` zu testen):

```bash
python3 -m http.server 8080 --directory dist   # dann localhost:8080 aufrufen
```

---

## Projektstruktur

```
build.js                 Generator (führt alles zusammen, prüft Links)
src/
  config.js              ⚙️  Domain, Basispfad, Newsletter-Endpunkt, Affiliate-IDs
  nav.js                 🧭  Navigationsbaum – Quelle für Menü, Footer, Sitemap
  layout.js              HTML-Gerüst: Header mit Mega-Dropdowns, Footer, SEO-Meta
  components.js          Bausteine: Karten, Tabellen, Callouts, Empfehlungsboxen, FAQ …
  data/shops.js          🛒  Ziel-URLs der Produktempfehlungen
  assets/                site.css, site.js, favicon.svg
    img/                 📷  deine Fotos – siehe img/README.md
  pages/
    _article.js          Standardgerüst einer Inhaltsseite
    _section-index.js    Rubrik-Übersichten (automatisch aus nav.js)
    index.js             Startseite
    einstieg/ …          je eine Datei pro Artikel
    404.js               Fehlerseite
dist/                    📦 Build-Ergebnis – dieser Inhalt kommt auf den Webspace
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
const site = {
  origin: 'https://www.deine-domain.de',   // ohne Slash am Ende
};

const deploy = {
  outDir: 'dist',       // Zielordner des Builds
  paths: 'relative',    // interne Verlinkung – siehe unten
  basePath: '',         // nur bei paths: 'absolute' relevant
  writeHtaccess: true,  // .htaccess für Apache miterzeugen
};
```

`origin` wird für Canonical-Tags, Open Graph, `sitemap.xml` und `robots.txt` verwendet.
Es ist der einzige Wert, den du für den Livegang zwingend anpassen musst.

**Interne Verlinkung (`paths`)** – die Vorgabe `'relative'` ist in nahezu allen Fällen
richtig und muss nicht angefasst werden:

| | `'relative'` (Vorgabe) | `'absolute'` |
|---|---|---|
| Erzeugt | `../assets/site.css` | `/assets/site.css` |
| Per Doppelklick öffnen | ✅ funktioniert | ❌ Design fehlt |
| Domain-Wurzel | ✅ | ✅ |
| Unterverzeichnis (`/golf`) | ✅ ohne Konfiguration | nur mit korrektem `basePath` |

Bei `'absolute'` musst du zusätzlich `basePath` setzen: leer für die Domain-Wurzel,
`'/golf'` für ein Unterverzeichnis. Lädt in diesem Modus das Design nicht, ist fast immer
dieser Wert die Ursache.

Die **404-Seite wird immer absolut verlinkt**, unabhängig von dieser Einstellung: Apache
liefert sie unter der ursprünglich angefragten URL aus, deren Verzeichnistiefe sich nicht
vorhersagen lässt.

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

### 4. Bilder einsetzen

Die Seite ist **bildgeführt** gebaut. Solange ein Foto fehlt, zeigt der Slot einen dezenten
Platzhalter, der den erwarteten Dateinamen nennt – du siehst also jederzeit, was noch offen
ist. Auch `node build.js` listet die fehlenden Dateien auf.

Die Zuordnung läuft **allein über den Dateinamen**, es ist keine Codeänderung nötig:

| Seite | Datei |
|---|---|
| Startseite (Aufmacher) | `src/assets/img/start.jpg` |
| `/einstieg/platzreife.html` | `src/assets/img/einstieg/platzreife.jpg` |
| `/ausruestung/golfschuhe.html` | `src/assets/img/ausruestung/golfschuhe.jpg` |

Also: Pfad der Seite, `.html` durch `.jpg` ersetzt. Formate, empfohlene Größen und
Hinweise zur Komprimierung stehen in `src/assets/img/README.md`.

**Wichtig:** Bilder vor dem Einsetzen komprimieren (Ziel: unter 250 kB je Bild). Ohne
Komprimierung wird aus einer 60-kB-Seite schnell eine mehrere Megabyte große Seite.

### 5. Tracking einschalten (optional)

Standardmäßig ist **kein Tracking** aktiv – die Seite macht dann keine einzige externe
Anfrage. Umschalten in `src/config.js`:

```js
const analytics = {
  provider: 'none',        // 'none' | 'plausible' | 'matomo' | 'ga4'
  requiresConsent: false,  // bei 'ga4' zwingend true
  trackAffiliateClicks: true,
};
```

| Anbieter | Kosten | Banner nötig? | Anmerkung |
|---|---|---|---|
| **`self`** | **0 €** | in der Regel **nein** | **Eigenes Backend, braucht nur PHP – siehe unten** |
| `plausible` | ~9 €/Monat, oder selbst gehostet | in der Regel **nein** | Cookiefrei, EU-Hosting, sehr einfach |
| `matomo` | selbst gehostet kostenlos | in der Regel **nein** | Nur mit `disableCookies: true` |
| `ga4` | kostenlos | **ja, zwingend** | US-Datenübermittlung, Banner kostet 30–60 % der Daten |
| `none` | – | nein | Aktuelle Vorgabe |

**Empfehlung für diese Seite:** `self`. Kein Drittanbieter, keine Datenübermittlung, kein
laufender Preis, und die Daten gehören dir. Ohne Banner bekommst du Daten von *allen*
Besuchern; mit GA4-Banner verlierst du 30–60 % und hast zusätzlich eine Einwilligung zu
verwalten.

#### Das eigene Backend (`provider: 'self'`)

Liegt in `src/backend/` und wird beim Bauen nach `dist/tracking/` kopiert – **aber nur,
wenn `provider: 'self'` gesetzt ist.** Es besteht aus drei PHP-Dateien ohne jede Abhängigkeit:

| Datei | Zweck |
|---|---|
| `track.php` | Nimmt Ereignisse entgegen, schreibt sie in eine Monatsdatei |
| `dashboard.php` | Passwortgeschützte Auswertung |
| `config.php` | Datenordner, Passwort-Hash, erlaubte Domain, Aufbewahrung |

**Einrichten in vier Schritten:**

1. `provider: 'self'` in `src/config.js` setzen, `node build.js` ausführen
2. `dist/` hochladen (der Ordner `tracking/` kommt mit)
3. In `dist/tracking/config.php` deine Domain bei `erlaubte_herkunft` eintragen
4. `https://deine-domain.de/tracking/dashboard.php` aufrufen – dort erzeugst du den
   Passwort-Hash und trägst ihn in `config.php` ein

**Wie der Datenschutz gelöst ist** – das ist der Teil, der es ohne Banner erlaubt:

- **Keine Cookies**, nichts wird im Browser gespeichert
- **Die IP-Adresse wird nicht gespeichert.** Sie fließt nur flüchtig in einen Hash ein
- In den Hash geht ein **Zufallswert ein, der täglich neu erzeugt und dabei überschrieben
  wird**. Der Wert des Vortags existiert danach nicht mehr – Besuche verschiedener Tage
  lassen sich damit auch von dir nicht mehr verknüpfen
- Vom Referrer wird **nur der Hostname** gespeichert, nie die volle URL. Suchbegriffe
  landen also nicht in deinen Daten
- Do-Not-Track und Global Privacy Control werden respektiert
- Bots werden über den User-Agent herausgefiltert

**Wie die Rohdaten geschützt sind:** doppelt. Eine `.htaccess` sperrt den Ordner auf Apache.
Zusätzlich tragen die Datendateien die Endung `.php` und beginnen mit `<?php exit; ?>` –
ruft sie jemand direkt auf, führt der Server sie aus und liefert nichts. Das schützt auch,
wenn `.htaccess` ignoriert wird, etwa auf nginx. Noch sicherer: In `config.php` bei
`datenordner` einen Pfad **oberhalb** des Web-Verzeichnisses eintragen.

**Eigene Aufrufe ausschließen:** Ruf einmal `https://deine-domain.de/?f54_ignorieren=1` auf.
Dieser Browser wird dann dauerhaft nicht mehr gezählt. Bei fester IP kannst du sie
alternativ in `config.php` bei `eigene_ips` eintragen.

**Grenzen:** Die Speicherung erfolgt als Textdatei pro Monat. Das ist bis etwa 200.000
Ereignissen monatlich völlig unproblematisch. Darüber lohnt eine Umstellung auf SQLite.

> **Kein Rechtsrat.** Ob eine cookiefreie Messung ohne Einwilligung zulässig ist, wird von
> Aufsichtsbehörden überwiegend bejaht, ist aber nicht abschließend geklärt und hängt von der
> konkreten Konfiguration ab. Lass deine Auswahl zusammen mit der Datenschutzerklärung prüfen.

#### Die Datenschutzerklärung ändert sich automatisch mit

Das ist bewusst so gebaut: `src/pages/datenschutz.js` liest die Analytics-Konfiguration und
erzeugt daraus den passenden Abschnitt – inklusive Rechtsgrundlage, erfassten Datenarten,
Cookie-Aussage und Widerrufslink. So kann die Erklärung nicht in Widerspruch zu dem geraten,
was tatsächlich eingebunden ist. Die gelb markierten Stellen musst du trotzdem ergänzen
(Anbieteranschrift, Serverstandort, Auftragsverarbeitungsvertrag).

#### Affiliate-Klicks messen

`trackAffiliateClicks: true` erfasst jeden Klick auf einen Partnerlink als Ereignis mit
Ziel-Shop, Quellseite und Art des Elements (Empfehlungsbox oder Textlink). **Für eine
Affiliate-Seite ist das die wichtigere Kennzahl als Seitenaufrufe** – sie zeigt, welche
Artikel tatsächlich zum Shop führen. Erfasst werden dabei keine personenbezogenen Daten.

Eigene Ereignisse kannst du überall auslösen:

```js
window.F54track('Newsletter-Anmeldung', { quelle: 'Sidebar' });
```

#### Was das Einwilligungsbanner tut

Nur aktiv bei `requiresConsent: true`. Das Analyse-Skript wird dann **erst nach der
Zustimmung geladen** – vorher gibt es keine Verbindung zum Anbieter. „Ablehnen" und
„Einverstanden" sind bewusst gleich gewichtet; ein optisch benachteiligtes „Ablehnen" wäre
rechtlich angreifbar. Die Entscheidung wird lokal gespeichert und lässt sich über den
Widerrufslink in der Datenschutzerklärung zurücksetzen.

### 6. Rechtstexte

`src/pages/impressum.js` und `src/pages/datenschutz.js` müssen mit echten Daten gefüllt
und **anwaltlich geprüft** werden. Die CSS-Klasse `.ph` markiert auszufüllende Stellen gelb.

---

## Auf den Webspace hochladen

### Einmalig vorbereiten

1. In `src/config.js` `origin` auf deine Domain setzen.
2. `node build.js` ausführen.
3. Vorab prüfen: `dist/index.html` doppelklicken – so siehst du genau das, was gleich
   auf dem Server liegt.

### Hochladen

Lade den **Inhalt** von `dist/` in das Web-Verzeichnis deines Hosters – nicht den Ordner
`dist` selbst. Das Zielverzeichnis heißt je nach Anbieter unterschiedlich:

| Anbieter | Typisches Zielverzeichnis |
|---|---|
| IONOS, Strato, All-Inkl | `/` bzw. der Ordner der Domain |
| Hetzner | `/public_html` |
| Mittwald, Netcup | `/html` oder `/httpdocs` |
| Plesk allgemein | `/httpdocs` |

Danach muss im Web-Verzeichnis direkt die `index.html` liegen, daneben die Ordner
`assets/`, `einstieg/`, `ausruestung/` und so weiter.

> **Wichtig:** Die Datei **`.htaccess` beginnt mit einem Punkt** und wird von FTP-Programmen
> standardmäßig ausgeblendet. In FileZilla: *Server → Versteckte Dateien anzeigen*
> aktivieren, sonst wird sie nicht mitübertragen.

### Mit einem Befehl hochladen (optional)

Wenn dein Hoster SFTP oder SSH anbietet, geht es auch ohne FTP-Programm:

```bash
# SFTP / SSH – überträgt nur geänderte Dateien, löscht Entferntes mit
rsync -avz --delete dist/ benutzer@dein-server.de:/pfad/zum/webverzeichnis/

# Nur FTP verfügbar? Dann mit lftp
lftp -c "open -u BENUTZER,PASSWORT ftp.dein-server.de; \
         mirror -R --delete --verbose dist/ /"
```

`--delete` entfernt auf dem Server Dateien, die lokal nicht mehr existieren. Beim ersten
Mal besser weglassen und prüfen, ob das Zielverzeichnis stimmt.

### Die mitgelieferte `.htaccess`

Wird automatisch erzeugt und enthält Komprimierung, Browser-Caching, Sicherheits-Header
und die Weiterleitung auf die 404-Seite. Jede Direktive steht in einem `<IfModule>`-Block:
Fehlt ein Modul beim Anbieter, wird der Block ignoriert statt einen Fehler 500 auszulösen.

Die **HTTPS-Weiterleitung ist bewusst auskommentiert**. Aktiviere sie in
`build.js` (Funktion `buildHtaccess`) erst, wenn dein SSL-Zertifikat eingerichtet ist und
`https://deine-domain.de` im Browser funktioniert – sonst ist die Seite nicht mehr
erreichbar. Läuft dein Webspace auf nginx statt Apache, hat die Datei keine Wirkung; die
Seite funktioniert trotzdem, nur ohne die genannten Optimierungen.

### Nach jeder Änderung

```bash
node build.js     # neu bauen
# dann dist/ erneut hochladen
```

Es genügt, die geänderten Dateien zu übertragen. Da HTML nur eine Stunde gecacht wird,
sind Textänderungen schnell sichtbar; bei Änderungen an `assets/site.css` oder
`assets/site.js` hilft im Browser ein harter Reload (Strg/Cmd + Shift + R).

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
