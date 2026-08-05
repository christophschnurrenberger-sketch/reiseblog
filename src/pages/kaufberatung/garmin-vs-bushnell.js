'use strict';

const article = require('../_article');
const {
  h2, h3, callout, table, checklist, pickGrid, affNotice, methodNotice,
} = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  „Garmin oder Bushnell“ wird gesucht wie ein Duell zweier Konkurrenzprodukte. Tatsächlich sind es
  zwei Unternehmen mit unterschiedlichen Schwerpunkten: Bushnell ist auf Laser spezialisiert,
  Garmin kommt aus der Navigation und deckt GPS-Uhren, GPS-Geräte, Laser mit Kartenanzeige und
  sogar Launch Monitor ab. Die richtige Frage ist deshalb nicht „welche Marke“, sondern
  „welche Bauart“.
</p>

${methodNotice(
  'Modellbezeichnungen und Ausstattungsmerkmale wechseln jährlich – wir vergleichen deshalb die Produktphilosophien, nicht einzelne Modellnummern.'
)}

${h2('Die Ausgangslage der beiden Hersteller', 'philosophie')}
${table({
  head: ['', 'Bushnell', 'Garmin'],
  rows: [
    ['Herkunft', 'Optik – Ferngläser, Zielfernrohre', 'Navigation und Sportelektronik'],
    ['Schwerpunkt im Golf', '<strong>Laser-Entfernungsmesser</strong>', '<strong>GPS-Ökosystem</strong>'],
    ['Produktbreite Golf', 'Laser, einzelne GPS-Geräte', 'GPS-Uhren, Handgeräte, Laser mit Karte, Launch Monitor'],
    ['Typische Stärke', 'Optik, Fahnenerfassung, Robustheit', 'Kartenmaterial, Datenauswertung, Vernetzung'],
    ['Bindet ein an', 'Kaum – Laser funktioniert eigenständig', 'App-Ökosystem, teils mit Abo für Zusatzfunktionen'],
    ['Passt zu dir, wenn', 'du exakt an die Fahne spielen willst', 'du Übersicht, Statistik und eine Uhr willst'],
  ],
})}

${callout(
  'Die Entscheidung fällt vor der Marke',
  '<p>Kläre zuerst: <strong>Laser oder GPS?</strong> Erst danach ist die Markenwahl überhaupt sinnvoll. Wer einen Laser will, landet fast automatisch in Bushnells Kernbereich. Wer eine Uhr oder Statistik will, bei Garmin. Die ausführliche Gegenüberstellung beider Bauarten steht unter <a href="/kaufberatung/entfernungsmesser.html">Bester Golf-Entfernungsmesser</a>.</p>',
  'tip'
)}

${h2('Wenn du einen Laser willst', 'laser')}
<p>
  Bushnell gilt im Lasersegment als Referenz und ist auf Turnierplätzen entsprechend verbreitet.
  Garmin bietet ebenfalls Laser an, deren Besonderheit eine <strong>eingeblendete Platzkarte</strong>
  im Sucher ist – also eine Kombination beider Welten.
</p>
${table({
  head: ['Kriterium', 'Bushnell-Laser', 'Garmin-Laser'],
  rows: [
    ['Kernidee', 'Reiner, sehr guter Laser', 'Laser plus GPS-Kartenanzeige im Sucher'],
    ['Fahnenerfassung', 'Vibrationsrückmeldung, sehr etabliert', 'Vibrationsrückmeldung vorhanden'],
    ['Zusatznutzen', 'Bewusst reduziert', 'Sieht auch, was du nicht anvisieren kannst'],
    ['Komplexität', '<strong>Niedrig</strong> – einschalten, zielen, ablesen', 'Höher, dafür mehr Information'],
    ['Preisniveau', 'Mittel bis hoch', 'Eher hoch'],
    ['Passt zu', 'Wer Einfachheit und Präzision will', 'Wer beides gleichzeitig will'],
  ],
})}
${checklist([
  '<strong>Slope muss abschaltbar sein</strong> und der Zustand von außen erkennbar – sonst ist das Gerät im Wettspiel unzulässig. Beide Hersteller bieten das an; prüfe es dennoch am konkreten Modell.',
  '<strong>Mindestens 6-fache Vergrößerung</strong>, sonst wird ruhiges Anvisieren mühsam.',
  '<strong>Vibration bei erfasster Fahne</strong> ist kein Luxus: Ohne sie weißt du nicht, ob du die Fahne oder den Baum dahinter gemessen hast.',
])}

${h2('Wenn du GPS willst', 'gps')}
<p>
  Hier ist Garmin deutlich breiter aufgestellt – von der schlichten Einsteigeruhr bis zur
  Multisport-Uhr mit Golfmodus. Der entscheidende Punkt bei GPS ist aber nicht die Marke,
  sondern die <strong>Folgekostenfrage</strong>.
</p>
${callout(
  'Der Punkt, den fast niemand prüft',
  '<p>Sind <strong>Kartenupdates kostenlos</strong>, und ist deine Heimatanlage überhaupt in der Datenbank? Das ist der häufigste versteckte Folgekostenpunkt bei GPS-Geräten. Such vor dem Kauf konkret deinen Platz in der Plattform des Herstellers – nicht nur „Deutschland abgedeckt“ im Werbetext.</p>',
  'warn'
)}
${table({
  head: ['Frage vor dem Kauf', 'Warum sie zählt'],
  rows: [
    ['Ist meine Heimatanlage in der Datenbank?', 'Ohne Karte ist das Gerät auf deinem Platz wertlos'],
    ['Kosten Kartenupdates etwas?', 'Laufende Kosten summieren sich über Jahre'],
    ['Braucht es ein Abo für Statistik?', 'Manche Funktionen sind an ein Abonnement gebunden'],
    ['Akkulaufzeit im Golfmodus?', 'Die beworbene Uhrmodus-Laufzeit ist eine andere Zahl'],
    ['Display bei Sonne ablesbar?', 'Kontrast schlägt Farbe – auf dem Platz ist es hell'],
  ],
})}

${affNotice()}

${h2('Empfehlung nach Spielertyp', 'empfehlung')}
${pickGrid(
  [
    {
      badge: 'Handicap 54–40',
      title: 'Weder noch – erst die App',
      forWhom: 'Der Standardfall für Leser dieser Seite.',
      price: '0 €',
      specs: [
        { k: 'Warum', v: 'Deine Streuung liegt bei 20–30 m' },
        { k: 'Wichtiger', v: 'Eigene Durchschnittsweiten kennen' },
        { k: 'Nächster Schritt', v: 'Weiten auf der Range kalibrieren' },
      ],
      pros: [
        'Kostet nichts',
        'Reicht bei deiner Streuung vollständig aus',
        'Das gesparte Geld ist in Trainerstunden besser angelegt',
      ],
      cons: ['Handy aus der Tasche holen unterbricht den Rhythmus'],
      note: 'Kein Partnerlink – daran verdienen wir nichts, und es ist trotzdem die richtige Empfehlung.',
    },
    {
      badge: 'Übersicht & Statistik',
      title: 'GPS-Uhr',
      forWhom: 'Wer wechselnde Plätze spielt und Daten mag.',
      price: 'ca. 150 – 400 €',
      specs: [
        { k: 'Vorteil', v: 'Blick aufs Handgelenk, keine Sichtlinie nötig' },
        { k: 'Zeigt', v: 'Grün vorne/Mitte/hinten, Hindernisse' },
        { k: 'Prüfen', v: 'Kartenkosten und Heimatanlage' },
      ],
      pros: [
        'Schnellste Ablesung von allen Varianten',
        'Funktioniert bei Dogleg und Blind Hole',
        'Häufig mit Schlagaufzeichnung und Statistik',
      ],
      cons: [
        'Weniger präzise als ein Laser auf ein konkretes Ziel',
        'Mögliche Folgekosten für Karten oder Abo',
      ],
      partner: 'amazon',
      url: shops.golfuhr,
      ctaLabel: 'GPS-Golfuhren ansehen',
    },
    {
      badge: 'Präzision & Turnier',
      title: 'Laser mit abschaltbarem Slope',
      forWhom: 'Ab etwa Handicap 24, regelmäßiges Wettspiel.',
      price: 'ca. 200 – 450 €',
      specs: [
        { k: 'Genauigkeit', v: '±1 m auf das anvisierte Ziel' },
        { k: 'Pflicht', v: 'Slope abschaltbar, von außen erkennbar' },
        { k: 'Vorteil', v: 'Keine Karten, keine Abos, weltweit sofort nutzbar' },
      ],
      pros: [
        'Exakte Distanz auf Fahne, Bunkerkante oder Baum',
        'Keine laufenden Kosten',
        'Auf jedem Platz ohne Vorbereitung einsatzbereit',
      ],
      cons: [
        'Braucht Sichtlinie zum Ziel',
        'Ruhige Hand nötig',
        'Bei großer Streuung bringt die Präzision wenig',
      ],
      partner: 'amazon',
      url: shops.laserEntfernungsmesser,
      ctaLabel: 'Laser-Entfernungsmesser ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Das Fazit in drei Sätzen', 'fazit')}
${checklist([
  '<strong>Willst du Präzision auf ein Ziel?</strong> Dann Laser – und dort ist Bushnell der Spezialist.',
  '<strong>Willst du Übersicht, eine Uhr und Statistik?</strong> Dann GPS – und dort ist Garmin am breitesten aufgestellt.',
  '<strong>Spielst du Handicap 54 bis 40?</strong> Dann noch keins von beidem. Nimm die kostenlose App und kalibriere deine Schlagweiten.',
])}
${callout(
  'Was am Ende wirklich zählt',
  '<p>Beide Hersteller bauen zuverlässige Geräte. Ein Fehlkauf entsteht praktisch nie durch die falsche Marke, sondern durch die falsche <strong>Bauart</strong> – etwa einen Laser für jemanden, der überwiegend Plätze mit Doglegs spielt, oder ein GPS-Gerät für jemanden, der exakt an die Fahne spielen will.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/kaufberatung/garmin-vs-bushnell.html',
  kicker: 'Kaufberatung · Technik',
  title: 'Garmin vs. Bushnell',
  metaTitle: 'Garmin vs. Bushnell: Welcher Entfernungsmesser passt? | Fairway54',
  description:
    'Garmin oder Bushnell für den Golf-Entfernungsmesser? Die Philosophien beider Hersteller im Vergleich, warum die Bauart wichtiger ist als die Marke, versteckte Folgekosten bei GPS und eine Empfehlung nach Spielertyp.',
  lead:
    'Zwei Unternehmen mit unterschiedlichen Schwerpunkten, nicht zwei Konkurrenzprodukte. Die eigentliche Frage lautet: Laser oder GPS?',
  meta: [
    { icon: 'clock', text: '7 Minuten Lesezeit' },
    { icon: 'target', text: 'Nach Spielertyp' },
    { icon: 'info', text: 'Ohne eigenen Test' },
  ],
  toc: [
    { label: 'Die Ausgangslage', id: 'philosophie' },
    { label: 'Wenn du einen Laser willst', id: 'laser' },
    { label: 'Wenn du GPS willst', id: 'gps' },
    { label: 'Empfehlung nach Spielertyp', id: 'empfehlung' },
    { label: 'Fazit', id: 'fazit' },
  ],
  content,
  faq: [
    {
      q: 'Garmin oder Bushnell – wer ist besser?',
      a: '<p>Die Frage führt in die Irre. Bushnell ist auf Laser-Entfernungsmesser spezialisiert, Garmin kommt aus der Navigation und ist im GPS-Bereich breiter aufgestellt. Entscheide zuerst zwischen Laser und GPS – die Markenwahl ergibt sich daraus fast von selbst.</p>',
    },
    {
      q: 'Welche versteckten Kosten gibt es bei GPS-Geräten?',
      a: '<p>Kartenupdates und Abos für Zusatzfunktionen. Prüfe vor dem Kauf konkret, ob deine Heimatanlage in der Datenbank des Herstellers liegt und ob Updates kostenlos sind – „Deutschland abgedeckt“ im Werbetext reicht als Auskunft nicht.</p>',
    },
    {
      q: 'Sind Laser-Entfernungsmesser im Turnier erlaubt?',
      a: '<p>Ja, sofern die Slope-Funktion abschaltbar ist und nachweislich deaktiviert wurde. Slope rechnet Höhenunterschiede ein, was im Wettspiel unzulässig ist. Viele Geräte zeigen den Zustand über einen farbigen Schieber am Gehäuse. Maßgeblich sind die konkreten Platzregeln.</p>',
    },
    {
      q: 'Lohnt sich ein Laser mit eingebauter Karte?',
      a: '<p>Er kombiniert beide Ansätze: punktgenaue Messung plus Übersicht über das, was du nicht anvisieren kannst. Das ist praktisch, aber teurer und komplexer in der Bedienung. Für Anfänger ist der Mehrwert gering – interessant wird es ab etwa Handicap 20.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/entfernungsmesser.html', label: 'Bester Golf-Entfernungsmesser' },
    { href: '/kaufberatung/golfuhren.html', label: 'Beste Golfuhren' },
    { href: '/kaufberatung/garmin-r10-vs-rapsodo.html', label: 'Garmin R10 vs. Rapsodo MLM2PRO' },
  ],
});
