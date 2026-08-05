'use strict';

/**
 * Navigationsbaum.
 *
 * Einzige Quelle der Wahrheit für: Header-Dropdowns, Footer-Spalten,
 * Breadcrumbs, sitemap.xml und die Sektions-Übersichten.
 *
 * `href` ist immer root-relativ (beginnt mit /), damit Unterseiten in
 * beliebiger Tiefe denselben Markup-Block nutzen können.
 */

const nav = [
  {
    id: 'einstieg',
    label: 'Einstieg',
    href: '/einstieg/',
    intro:
      'Der Weg vom ersten Schlag bis zur ersten vorgabenwirksamen Runde – inklusive Kosten, Platzreife und dem, was dir im Club niemand von allein erklärt.',
    children: [
      {
        href: '/einstieg/golf-lernen-fahrplan.html',
        label: 'Fahrplan: In 6 Phasen zum Golfer',
        teaser: 'Die komplette Reihenfolge – was zuerst, was später, was gar nicht.',
      },
      {
        href: '/einstieg/platzreife.html',
        label: 'Platzreife: Ablauf, Kosten, Prüfung',
        teaser: 'Theorie, Praxis, Preise und wie du beim ersten Versuch bestehst.',
      },
      {
        href: '/einstieg/handicap-verstehen.html',
        label: 'Handicap 54 & WHS verstehen',
        teaser: 'Wie aus Stableford-Punkten ein Handicap-Index wird – ohne Mathe-Schock.',
      },
      {
        href: '/einstieg/was-kostet-golf.html',
        label: 'Was Golf wirklich kostet',
        teaser: 'Ehrliche Zahlen für Jahr 1, Jahr 2 und den günstigsten Weg.',
      },
      {
        href: '/einstieg/mitgliedschaft.html',
        label: 'Club, Fernmitgliedschaft oder Greenfee?',
        teaser: 'Welches Modell zu welchem Spielertyp passt – mit Rechenbeispiel.',
      },
      {
        href: '/einstieg/golf-glossar.html',
        label: 'Golf-Glossar A bis Z',
        teaser: 'Über 90 Begriffe erklärt, die auf der Runde einfach vorausgesetzt werden.',
      },
    ],
  },
  {
    id: 'ausruestung',
    label: 'Ausrüstung',
    href: '/ausruestung/',
    intro:
      'Was du am Anfang wirklich brauchst – und was dir nur verkauft werden soll. Alle Empfehlungen sind nach Budgetstufen sortiert.',
    children: [
      {
        href: '/ausruestung/erstausruestung-checkliste.html',
        label: 'Erstausrüstung: Die Checkliste',
        teaser: 'Die 11 Dinge für den Start – Pflicht, sinnvoll und unnötig getrennt.',
      },
      {
        href: '/ausruestung/golfschlaeger-anfaenger.html',
        label: 'Golfschläger für Anfänger',
        teaser: 'Halbsatz statt 14 Schläger: Welche Schläger du wirklich brauchst.',
      },
      {
        href: '/ausruestung/komplettsets.html',
        label: 'Komplettsets im Vergleich',
        teaser: 'Wann ein Set die beste Entscheidung ist – und wann die schlechteste.',
      },
      {
        href: '/ausruestung/golfbaelle.html',
        label: 'Golfbälle für Anfänger',
        teaser: 'Warum der teuerste Ball dein Spiel als Anfänger sogar verschlechtert.',
      },
      {
        href: '/ausruestung/golfschuhe.html',
        label: 'Golfschuhe',
        teaser: 'Spikes, Spikeless, wasserdicht – was zählt und was Marketing ist.',
      },
      {
        href: '/ausruestung/bag-und-trolley.html',
        label: 'Bag, Trolley & Carry',
        teaser: 'Tragebag oder Trolley? Die Entscheidung hängt an drei Fragen.',
      },
      {
        href: '/ausruestung/kleidung-dresscode.html',
        label: 'Kleidung & Dresscode',
        teaser: 'Was im Club erlaubt ist – und wie du dich für unter 150 Euro ausstattest.',
      },
      {
        href: '/ausruestung/zubehoer.html',
        label: 'Zubehör: Handschuh bis Laser',
        teaser: 'Kleinteile, die den größten Unterschied machen.',
      },
      {
        href: '/ausruestung/trainingshilfen.html',
        label: 'Trainingshilfen für zu Hause',
        teaser: 'Womit du im Wohnzimmer tatsächlich besser wirst.',
      },
      {
        href: '/ausruestung/gebraucht-kaufen.html',
        label: 'Gebraucht kaufen ohne Reinfall',
        teaser: 'Die Prüfpunkte, mit denen du 60 Prozent sparst statt Schrott zu kaufen.',
      },
    ],
  },
  {
    id: 'kaufberatung',
    label: 'Kaufberatung',
    href: '/kaufberatung/',
    intro:
      'Konkrete Kaufentscheidungen statt allgemeiner Grundlagen: welches Gerät, welcher Schläger, welche Klasse – und wann du das Geld besser in Trainerstunden steckst.',
    children: [
      {
        href: '/kaufberatung/schlaeger-hcp-54.html',
        label: 'Beste Golfschläger für HCP 54',
        teaser: 'Was du im ersten Jahr wirklich brauchst – und was reine Geldverschwendung ist.',
        group: 'Schläger',
      },
      {
        href: '/kaufberatung/schlaeger-hcp-36.html',
        label: 'Beste Schläger für HCP 36',
        teaser: 'Der Punkt, an dem sich das Aufrüsten zum ersten Mal wirklich lohnt.',
        group: 'Schläger',
      },
      {
        href: '/kaufberatung/driver-anfaenger.html',
        label: 'Driver für Anfänger',
        teaser: 'Loft, Schaft, Kopfgröße – und warum der Driver zuletzt ins Bag kommt.',
        group: 'Schläger',
      },
      {
        href: '/kaufberatung/eisen-high-handicapper.html',
        label: 'Beste Eisen für High Handicapper',
        teaser: 'Game Improvement, Super Game Improvement, Hybrid-Eisen – die Unterschiede.',
        group: 'Schläger',
      },
      {
        href: '/kaufberatung/putter-anfaenger.html',
        label: 'Welcher Putter für Anfänger?',
        teaser: 'Blade oder Mallet, Länge, Gewicht – der meistgenutzte Schläger im Bag.',
        group: 'Schläger',
      },
      {
        href: '/kaufberatung/entfernungsmesser.html',
        label: 'Bester Golf-Entfernungsmesser',
        teaser: 'Laser oder GPS? Die Entscheidung fällt vor der Markenwahl.',
        group: 'Technik',
      },
      {
        href: '/kaufberatung/garmin-vs-bushnell.html',
        label: 'Garmin vs. Bushnell',
        teaser: 'Zwei Philosophien, nicht zwei Produkte – wer welche braucht.',
        group: 'Technik',
      },
      {
        href: '/kaufberatung/launch-monitor-unter-1000.html',
        label: 'Launch Monitor unter 1.000 €',
        teaser: 'Was die Geräte dieser Klasse messen – und was sie nur berechnen.',
        group: 'Technik',
      },
      {
        href: '/kaufberatung/garmin-r10-vs-rapsodo.html',
        label: 'Garmin R10 vs. Rapsodo MLM2PRO',
        teaser: 'Radar gegen Kamera-Radar-Kombination: Wo die Unterschiede zählen.',
        group: 'Technik',
      },
      {
        href: '/kaufberatung/golfsimulator-unter-5000.html',
        label: 'Golfsimulator unter 5.000 €',
        teaser: 'Vollständige Aufstellung aller Komponenten inklusive Platzbedarf.',
        group: 'Technik',
      },
      {
        href: '/kaufberatung/golfuhren.html',
        label: 'Beste Golfuhren',
        teaser: 'GPS am Handgelenk: Wann sie sich lohnt und wann die App reicht.',
        group: 'Technik',
      },
      {
        href: '/kaufberatung/trolleys.html',
        label: 'Beste Golf-Trolleys',
        teaser: 'Drei Räder, vier Räder, elektrisch – mit Break-even-Rechnung.',
        group: 'Zubehör',
      },
      {
        href: '/kaufberatung/golfbags.html',
        label: 'Beste Golfbags',
        teaser: 'Stand-, Cart- oder Pencilbag: Auswahl nach Gewicht und Fächern.',
        group: 'Zubehör',
      },
    ],
  },
  {
    id: 'training',
    label: 'Technik & Training',
    href: '/training/',
    intro:
      'Die Technik-Bausteine in der Reihenfolge, in der sie dein Handicap senken. Kurzspiel zuerst, Driver zuletzt.',
    children: [
      {
        href: '/training/grundlagen-griff-stand.html',
        label: 'Grundlagen: Griff, Stand, Setup',
        teaser: 'Achtzig Prozent aller Anfängerfehler entstehen vor dem Schwung.',
      },
      {
        href: '/training/golfschwung.html',
        label: 'Der Golfschwung Schritt für Schritt',
        teaser: 'Sechs Checkpunkte statt zwanzig Gedanken.',
      },
      {
        href: '/training/kurzspiel-chippen-pitchen.html',
        label: 'Kurzspiel: Chippen & Pitchen',
        teaser: 'Der schnellste Weg von 54 auf 36 führt über 50 Meter.',
      },
      {
        href: '/training/putten.html',
        label: 'Putten',
        teaser: 'Rund 40 Prozent deiner Schläge – und der billigste Trainingsbereich.',
      },
      {
        href: '/training/bunker.html',
        label: 'Bunker ohne Panik',
        teaser: 'Warum du den Ball im Sand gar nicht treffen sollst.',
      },
      {
        href: '/training/trainingsplan-54-auf-36.html',
        label: 'Trainingsplan: 54 auf 36',
        teaser: 'Zwölf Wochen, drei Einheiten pro Woche, klare Wochenziele.',
      },
      {
        href: '/training/driving-range.html',
        label: 'Driving Range richtig nutzen',
        teaser: 'Wie aus 100 Bällen Fortschritt wird statt Muskelkater.',
      },
    ],
  },
  {
    id: 'platz',
    label: 'Auf dem Platz',
    href: '/platz/',
    intro:
      'Alles für die Runde selbst: Ablauf, Regeln, Etikette, Zählweisen und die Taktik, mit der Hochhandicapper am meisten Schläge sparen.',
    children: [
      {
        href: '/platz/erste-runde.html',
        label: 'Die erste Runde',
        teaser: 'Minute für Minute: von der Ankunft bis zum Scorecard-Eintrag.',
      },
      {
        href: '/platz/golfregeln-kompakt.html',
        label: 'Golfregeln kompakt',
        teaser: 'Die 12 Regelsituationen, die 95 Prozent aller Fälle abdecken.',
      },
      {
        href: '/platz/etikette.html',
        label: 'Etikette & Knigge',
        teaser: 'Die ungeschriebenen Regeln, an denen Anfänger sofort auffallen.',
      },
      {
        href: '/platz/zaehlweisen-stableford.html',
        label: 'Zählweisen & Stableford',
        teaser: 'Netto, Brutto, Stableford, Maximum Score – endlich sortiert.',
      },
      {
        href: '/platz/vorgabenwirksame-runden.html',
        label: 'Vorgabenwirksame Runden & EDS',
        teaser: 'Wie du dein Handicap überhaupt erst senken darfst.',
      },
      {
        href: '/platz/course-management.html',
        label: 'Course Management',
        teaser: 'Ohne einen einzigen Schwung besser: Taktik für Handicap 54 bis 36.',
      },
    ],
  },
  {
    id: 'service',
    label: 'Service',
    href: '/service/',
    intro: 'Werkzeuge, Newsletter und Antworten auf die Fragen, die immer wieder kommen.',
    children: [
      {
        href: '/tools/schlaeger-finder.html',
        label: 'Schläger-Finder',
        teaser: 'Sieben Fragen, eine konkrete Ausrüstungs-Empfehlung.',
      },
      {
        href: '/tools/stableford-rechner.html',
        label: 'Stableford- & Handicap-Rechner',
        teaser: 'Punkte, Netto-Schläge und Handicap-Wirkung sofort berechnen.',
      },
      {
        href: '/newsletter.html',
        label: 'Newsletter',
        teaser: 'Alle 14 Tage eine Übung, ein Regelfall, ein Ausrüstungstipp.',
      },
      {
        href: '/faq.html',
        label: 'Häufige Fragen',
        teaser: 'Von „Bin ich zu alt?“ bis „Brauche ich einen Driver?“.',
      },
      {
        href: '/ueber-uns.html',
        label: 'Über Fairway54',
        teaser: 'Wer hinter der Seite steckt und wie wir Empfehlungen aussprechen.',
      },
    ],
  },
];

const legalNav = [
  { href: '/impressum.html', label: 'Impressum' },
  { href: '/datenschutz.html', label: 'Datenschutz' },
  { href: '/affiliate-hinweis.html', label: 'Affiliate-Hinweis' },
];

/** Flache Liste aller Inhaltsseiten (ohne Sektions-Übersichten). */
function allContentPages() {
  return nav.flatMap((section) =>
    section.children.map((child) => ({ ...child, section: section.id, sectionLabel: section.label }))
  );
}

/** Findet die Sektion, zu der ein href gehört. */
function sectionFor(href) {
  return nav.find(
    (section) => section.href === href || section.children.some((child) => child.href === href)
  );
}

/** Vorheriger / nächster Artikel innerhalb einer Sektion. */
function siblings(href) {
  const section = sectionFor(href);
  if (!section) return { section: null, prev: null, next: null };
  const index = section.children.findIndex((child) => child.href === href);
  if (index === -1) return { section, prev: null, next: null };
  return {
    section,
    prev: index > 0 ? section.children[index - 1] : null,
    next: index < section.children.length - 1 ? section.children[index + 1] : null,
  };
}

module.exports = { nav, legalNav, allContentPages, sectionFor, siblings };
