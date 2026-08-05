'use strict';

const article = require('../_article');
const {
  h2, h3, callout, table, checklist, pickGrid, affNotice, methodNotice, stats,
} = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Die Frage lautet nicht „Bushnell oder Garmin“, sondern „Laser oder GPS“. Das sind zwei
  grundverschiedene Werkzeuge für zwei verschiedene Bedürfnisse – und die meisten Anfänger
  brauchen zunächst keines von beiden, sondern eine kostenlose App.
</p>

${methodNotice()}

${stats([
  { value: '±1 m', label: 'Laser-Genauigkeit', note: 'auf ein anvisiertes Ziel, mit Sichtlinie.' },
  { value: '±2–5 m', label: 'GPS-Genauigkeit', note: 'auf Grünmitte, ohne Sichtlinie nötig.' },
  { value: '20–30 m', label: 'deine Streuung', note: 'bei Handicap 54–36. Deshalb reicht anfangs die App.' },
])}

${h2('Die eigentliche Entscheidung: Laser oder GPS', 'laser-gps')}
${table({
  head: ['', 'Laser', 'GPS (Gerät, Uhr oder App)'],
  rows: [
    ['Messprinzip', 'Zielt auf ein Objekt und misst per Laufzeit', 'Vergleicht Position mit hinterlegter Platzkarte'],
    ['Genauigkeit', '<strong>Sehr hoch</strong> auf das anvisierte Ziel', 'Gut auf Grünmitte, ungenauer auf Hindernisse'],
    ['Braucht Sichtlinie', '<strong>Ja</strong> – bei Dogleg oder Blind Hole nutzlos', 'Nein – funktioniert überall'],
    ['Zeigt Hindernisdistanzen', 'Nur was du anvisierst', '<strong>Ja, mehrere gleichzeitig</strong>'],
    ['Bedienung', 'Ruhige Hand nötig, dauert einige Sekunden', 'Blick aufs Display, sofort'],
    ['Zeigt Grün vorne/Mitte/hinten', 'Nein', '<strong>Ja</strong>'],
    ['Platzkarten nötig', 'Nein', 'Ja – teils mit Abo oder Updates'],
    ['Preis', '100–450 €', '0 € (App) bis 400 €'],
    ['Turnier', 'Erlaubt, Slope-Funktion muss abschaltbar sein', 'Erlaubt, ohne Wind-/Gefällefunktion'],
  ],
})}

${callout(
  'Die ehrliche Empfehlung für Handicap 54 bis 36',
  '<p>Fang mit einer <strong>kostenlosen Golf-App</strong> an. Deine Streuung beträgt 20 bis 30 Meter – eine metergenaue Messung ändert an deiner Schlägerwahl nichts. Was dir wirklich fehlt, sind nicht Distanzen zum Grün, sondern <strong>Kenntnis der eigenen Schlagweiten</strong>. Und die misst du auf der Range, nicht mit einem Laser.</p>',
  'warn'
)}

${h2('Was dir stattdessen wirklich hilft', 'alternative')}
<p>
  Ein Entfernungsmesser beantwortet die Frage „Wie weit ist es?“. Anfängern fehlt aber die
  Antwort auf die zweite, wichtigere Frage: „Wie weit schlage ich?“ Ohne die nützt die erste nichts.
</p>
${checklist([
  '<strong>Weiten kalibrieren:</strong> Schlag auf der Range mit jedem Schläger zehn Bälle auf ein Ziel mit bekannter Entfernung.',
  '<strong>Besten und schlechtesten streichen</strong>, aus den übrigen acht den Durchschnitt bilden.',
  '<strong>Durchschnitt notieren, nicht die Bestweite.</strong> Fast alle Anfänger überschätzen sich um 15 bis 25 Meter.',
  '<strong>Karte ins Bag.</strong> Dieser Zettel spart mehr Schläge als jedes Messgerät.',
])}

${h2('Wann sich welches Gerät lohnt', 'wann')}
${table({
  head: ['Deine Situation', 'Empfehlung', 'Kosten'],
  rows: [
    ['Handicap 54–40, erste Saison', '<strong>Kostenlose Golf-App</strong>', '0 €'],
    ['Handicap 40–30, feste Heimatanlage', 'Kostenlose App oder Einsteiger-Golfuhr', '0–150 €'],
    ['Handicap 30–24, wechselnde Plätze', 'GPS-Gerät oder -Uhr', '150–350 €'],
    ['Handicap unter 24, Turnierspiel', 'Laser mit abschaltbarer Slope-Funktion', '200–450 €'],
    ['Du spielst oft Plätze mit Doglegs und Blind Holes', 'GPS – der Laser sieht dort nichts', '150–350 €'],
    ['Du willst exakt an die Fahne spielen', 'Laser', '200–450 €'],
  ],
})}

${h3('Was Slope bedeutet – und wann es verboten ist', 'slope')}
<p>
  Die <strong>Slope-Funktion</strong> rechnet Höhenunterschiede in die Distanz ein: Bergauf zeigt das
  Gerät eine größere „spielbare“ Entfernung an. Das ist praktisch – aber im Wettspiel
  <strong>nicht erlaubt</strong>. Zulässig sind Geräte nur, wenn die Funktion abschaltbar ist und
  sichtbar deaktiviert wurde. Viele Modelle zeigen das über einen farbigen Schieber am Gehäuse an,
  damit Mitspieler es von außen erkennen können.
</p>
${callout(
  'Vor dem Turnier prüfen',
  '<p>Die konkreten Platzregeln entscheiden. Üblich ist: Entfernungsmessgeräte erlaubt, Messung von Gefälle, Wind oder Temperatur verboten. Ein Blick auf die Scorekarte oder eine Frage im Sekretariat klärt es – im Zweifel Funktion nachweisbar abschalten.</p>',
  'info'
)}

${affNotice()}

${h2('Empfehlungen nach Bedarf', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Für den Anfang',
      title: 'Kostenlose Golf-App',
      forWhom: 'Handicap 54 bis 40 – also die meisten Leser dieser Seite.',
      price: '0 €',
      specs: [
        { k: 'Genauigkeit', v: 'GPS, ±3–5 m' },
        { k: 'Zeigt', v: 'Grün vorne, Mitte, hinten' },
        { k: 'Voraussetzung', v: 'Smartphone mit geladenem Akku' },
      ],
      pros: [
        'Kostet nichts und reicht bei 20–30 m Streuung völlig aus',
        'Platzkarten für nahezu alle deutschen Anlagen vorhanden',
        'Viele Apps führen zusätzlich die Scorekarte',
      ],
      cons: [
        'Handy aus der Tasche holen unterbricht den Rhythmus',
        'Akkuverbrauch über 18 Löcher ist erheblich',
      ],
      note: 'Kein Partnerlink – hier gibt es für uns nichts zu verdienen, und das ist trotzdem die richtige Empfehlung für den Einstieg.',
    },
    {
      badge: 'Beste Übersicht',
      title: 'GPS-Gerät oder Golfuhr',
      forWhom: 'Wechselnde Plätze, Doglegs, Blind Holes.',
      price: 'ca. 150 – 350 €',
      specs: [
        { k: 'Anzeige', v: 'Grün vorne/Mitte/hinten, Hindernisse' },
        { k: 'Akku', v: 'Mindestens 12 h Golfmodus' },
        { k: 'Karten', v: 'Prüfen, ob Updates kostenpflichtig sind' },
      ],
      pros: [
        'Blick aufs Handgelenk statt Gerät auspacken',
        'Funktioniert ohne Sichtlinie zum Ziel',
        'Zeigt mehrere Distanzen gleichzeitig',
      ],
      cons: [
        'Weniger präzise als ein Laser auf ein konkretes Ziel',
        'Bei manchen Anbietern laufende Kosten für Karten',
      ],
      partner: 'amazon',
      url: shops.golfuhr,
      ctaLabel: 'Golfuhren ansehen',
    },
    {
      badge: 'Höchste Präzision',
      title: 'Laser mit abschaltbarem Slope',
      forWhom: 'Ab etwa Handicap 24, Turnierspiel.',
      price: 'ca. 200 – 450 €',
      specs: [
        { k: 'Genauigkeit', v: '±1 m auf das anvisierte Ziel' },
        { k: 'Pflichtmerkmal', v: 'Slope abschaltbar und von außen erkennbar' },
        { k: 'Komfort', v: 'Vibration bei erfasster Fahne' },
      ],
      pros: [
        'Exakte Distanz auf Fahne, Bunkerkante oder Baum',
        'Keine Platzkarten, keine Abos, kein Kartenupdate',
        'Funktioniert auf jedem Platz weltweit sofort',
      ],
      cons: [
        'Braucht Sichtlinie – bei Dogleg oder Blind Hole nutzlos',
        'Ruhige Hand nötig; bei Wind und auf Distanz nicht trivial',
        '<strong>Bei 20–30 m Streuung bringt dir die Präzision nichts</strong>',
      ],
      partner: 'amazon',
      url: shops.laserEntfernungsmesser,
      ctaLabel: 'Laser-Entfernungsmesser ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Kaufkriterien, wenn du dich entschieden hast', 'kriterien')}
${h3('Beim Laser', 'kriterien-laser')}
${checklist([
  '<strong>Slope abschaltbar</strong> und der Zustand von außen erkennbar – sonst turnieruntauglich.',
  '<strong>Fahnenerfassung mit Vibration:</strong> Bestätigt, dass du die Fahne und nicht den Baum dahinter gemessen hast.',
  '<strong>Mindestens 6-fache Vergrößerung</strong> für ruhiges Anvisieren.',
  '<strong>Reichweite ab 400 m</strong> – der praktisch nutzbare Bereich liegt deutlich darunter.',
  '<strong>Wetterschutz:</strong> mindestens spritzwassergeschützt.',
])}
${h3('Beim GPS', 'kriterien-gps')}
${checklist([
  '<strong>Sind Kartenupdates kostenlos?</strong> Das ist der häufigste versteckte Folgekostenpunkt.',
  '<strong>Deutsche Plätze abgedeckt?</strong> Vor dem Kauf die eigene Heimatanlage in der Datenbank suchen.',
  '<strong>Akkulaufzeit im Golfmodus</strong> mindestens 12 Stunden – nicht die Angabe für den Uhrmodus verwechseln.',
  '<strong>Ablesbarkeit bei Sonne:</strong> Displays mit hohem Kontrast schlagen bunte Displays.',
  '<strong>Zeigt es Hindernisdistanzen</strong> oder nur die Grünmitte?',
])}
`;

module.exports = article({
  href: '/kaufberatung/entfernungsmesser.html',
  kicker: 'Kaufberatung · Technik',
  title: 'Bester Golf-Entfernungsmesser',
  metaTitle: 'Golf-Entfernungsmesser: Laser oder GPS? Kaufberatung 2026 | Fairway54',
  description:
    'Golf-Entfernungsmesser richtig auswählen: Laser gegen GPS im direkten Vergleich, was die Slope-Funktion darf, wann sich welches Gerät lohnt und warum Anfänger zunächst mit einer kostenlosen App besser fahren.',
  lead:
    'Die Frage ist nicht Bushnell oder Garmin, sondern Laser oder GPS. Und für Handicap 54 bis 36 lautet die ehrliche Antwort oft: erst mal keins von beiden.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'target', text: 'Laser vs. GPS' },
    { icon: 'info', text: 'Ohne eigenen Test' },
  ],
  toc: [
    { label: 'Laser oder GPS', id: 'laser-gps' },
    { label: 'Was stattdessen hilft', id: 'alternative' },
    { label: 'Wann sich welches Gerät lohnt', id: 'wann' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Kaufkriterien', id: 'kriterien' },
  ],
  content,
  faq: [
    {
      q: 'Laser oder GPS – was ist besser?',
      a: '<p>Sie lösen verschiedene Aufgaben. Der Laser misst punktgenau auf ein anvisiertes Ziel, braucht dafür aber Sichtlinie. GPS zeigt mehrere Distanzen gleichzeitig – Grün vorne, Mitte, hinten sowie Hindernisse – und funktioniert auch bei Doglegs und Blind Holes. Für Anfänger ist GPS meist praktischer, für präzises Angreifen der Fahne der Laser.</p>',
    },
    {
      q: 'Brauche ich als Anfänger einen Entfernungsmesser?',
      a: '<p>Nein. Bei Handicap 54 bis 36 beträgt deine Streuung 20 bis 30 Meter – metergenaue Messung ändert an der Schlägerwahl nichts. Eine kostenlose Golf-App reicht völlig. Wichtiger ist, die eigenen Durchschnittsweiten zu kennen; die misst du auf der Range.</p>',
    },
    {
      q: 'Ist die Slope-Funktion im Turnier erlaubt?',
      a: '<p>Nur wenn sie abschaltbar ist und nachweislich deaktiviert wurde. Slope rechnet Höhenunterschiede in die Distanz ein, was im Wettspiel nicht zulässig ist. Viele Geräte zeigen den Zustand über einen farbigen Schieber am Gehäuse an. Maßgeblich sind immer die konkreten Platzregeln.</p>',
    },
    {
      q: 'Was kostet ein guter Golf-Entfernungsmesser?',
      a: '<p>Laser 200 bis 450 Euro, GPS-Geräte und -Uhren 150 bis 350 Euro, Apps 0 Euro. Achte bei GPS auf versteckte Folgekosten: Bei manchen Anbietern sind Kartenupdates kostenpflichtig oder an ein Abo gebunden.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/garmin-vs-bushnell.html', label: 'Garmin vs. Bushnell' },
    { href: '/kaufberatung/golfuhren.html', label: 'Beste Golfuhren' },
    { href: '/platz/course-management.html', label: 'Course Management' },
  ],
});
