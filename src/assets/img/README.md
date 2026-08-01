# Bilder

Hier liegen die Fotos der Website. Der Build ordnet sie **automatisch über den
Dateinamen** zu – es muss nirgends Code angepasst werden.

## Zuordnungsregel

| Seite | Erwartete Datei |
|---|---|
| Startseite (Aufmacher) | `start.jpg` |
| `/einstieg/platzreife.html` | `einstieg/platzreife.jpg` |
| `/ausruestung/golfschuhe.html` | `ausruestung/golfschuhe.jpg` |
| Rubrikseite `/einstieg/` | `einstieg/uebersicht.jpg` |

Also: Pfad der Seite, `.html` durch `.jpg` ersetzt. Solange eine Datei fehlt,
zeigt die Seite einen dezenten Platzhalter, der genau diesen Dateinamen nennt –
du siehst also jederzeit, was noch offen ist.

## Formate

| Einsatz | Seitenverhältnis | Empfohlene Breite |
|---|---|---|
| Aufmacher Startseite | 16:9 | 2000 px |
| Artikel-Aufmacher | 21:9 | 1800 px |
| Teaser groß | 16:9 | 1200 px |
| Teaser normal | 3:2 | 800 px |
| Teaser klein (Liste) | 1:1 | 320 px |

Der Zuschnitt passiert per CSS (`object-fit: cover`), du musst also nichts
exakt zuschneiden – wichtig ist nur, dass das Motiv mittig liegt.

**Dateigröße:** Bitte vor dem Einsetzen komprimieren, Zielwert unter 250 kB je
Bild. Ohne Komprimierung wird aus einer 60-kB-Seite schnell eine 5-MB-Seite.
Kostenlose Werkzeuge: squoosh.app oder tinypng.com.

## Rechtliches

Nutze nur Bilder, für die du die Rechte hast. Kostenlos und kommerziell
nutzbar sind unter anderem Unsplash und Pexels – prüfe die Lizenz trotzdem im
Einzelfall. Verlangt die Lizenz eine Namensnennung, trage sie als Bildnachweis
ein (Feld `credit` im jeweiligen Seiten-Modul).

Suchbegriffe, die gute Treffer liefern: `golf course`, `golf ball tee`,
`golf clubs bag`, `putting green`, `golf bunker sand`, `driving range`,
`golf swing`.
