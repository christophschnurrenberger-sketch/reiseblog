'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, stats } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Eisen sind der Teil des Bags, mit dem du die meisten Schläge zum Grün spielst – und
  gleichzeitig der Bereich mit dem meisten Marketing-Nebel. „Forged“, „Players Distance“,
  „Tour Cavity“: Für High Handicapper zählt davon fast nichts. Es zählen drei Dinge:
  Sohlenbreite, Schwerpunktlage und Schaft.
</p>

${stats([
  { value: '3', label: 'Bauarten', note: 'Super Game Improvement, Game Improvement, Players. Nur zwei kommen für dich infrage.' },
  { value: '5–PW', label: 'sinnvoller Umfang', note: 'Lange Eisen ersetzt du besser durch Hybrids.' },
  { value: '250–900 €', label: 'Preisrahmen', note: 'Gebraucht am unteren, neu und angepasst am oberen Ende.' },
])}

${h2('Die drei Bauarten – und welche zu dir passt', 'bauarten')}
${table({
  head: ['Bauart', 'Erkennungsmerkmal', 'Fehlerverzeihung', 'Für Handicap'],
  rows: [
    [
      '<strong>Super Game Improvement</strong>',
      'Sehr breite Sohle, dicker Rücken, oft hybridartig',
      'Maximal',
      '<strong>54–30</strong>',
    ],
    [
      '<strong>Game Improvement</strong>',
      'Cavity Back, mittelbreite Sohle, ausgeprägter Rand',
      'Hoch',
      '<strong>36–15</strong>',
    ],
    ['Players Distance', 'Schmalere Sohle, kompakter Kopf', 'Mittel', '15–5'],
    ['Players / Blade', 'Schmale Sohle, kein Cavity, geschmiedet', 'Gering', 'unter 8'],
  ],
  note: 'Die Bezeichnungen sind Marketingbegriffe ohne Norm. Verlass dich auf die sichtbaren Merkmale, nicht auf den Namen.',
})}
${callout(
  'Woran du eine gute Sohle erkennst',
  '<p>Stell den Schläger auf einen Tisch und sieh ihn von vorn an. Ist die Sohle so breit wie dein Zeigefinger oder breiter, ist es ein fehlerverzeihendes Eisen. Ist sie so schmal wie ein Bleistift, ist es ein Spielereisen – und es wird dich bei jedem etwas zu tiefen Treffer bestrafen.</p>',
  'tip'
)}

${h3('Warum die Sohlenbreite so viel ausmacht', 'sohle')}
<p>
  Der häufigste Eisenfehler bei High Handicappern ist der „fette“ Schlag: Der Schläger trifft den
  Boden vor dem Ball. Eine breite Sohle <strong>gleitet</strong> dann über den Boden weiter zum
  Ball, statt sich einzugraben. Aus einem Totalausfall wird ein akzeptabler Schlag. Eine schmale
  Sohle gräbt sich ein, und der Ball bewegt sich zwanzig Meter.
</p>

${h2('Lange Eisen durch Hybrids ersetzen', 'hybrids')}
<p>
  Eisen 3, 4 und teilweise 5 sind für High Handicapper faktisch unspielbar: wenig Loft, langer
  Schaft, kleine Schlagfläche. Fast alle modernen Sätze beginnen deshalb bei Eisen 5 – und selbst
  das solltest du ersetzen.
</p>
${table({
  head: ['Statt', 'Nimm', 'Loft', 'Grund'],
  rows: [
    ['Eisen 3', 'Hybrid 3', '19–21°', 'Tieferer Schwerpunkt bringt den Ball überhaupt in die Luft'],
    ['Eisen 4', 'Hybrid 4', '22–24°', 'Deutlich größere Schlagfläche'],
    ['Eisen 5', 'Hybrid 5', '25–27°', 'Funktioniert auch aus dem Rough'],
    ['Eisen 6–PW', '<strong>behalten</strong>', '–', 'Ab hier sind Eisen die richtige Wahl'],
  ],
})}
${callout(
  'Das Kombi-Set',
  '<p>Viele Hersteller bieten Sätze an, in denen die langen Eisen bereits durch Hybrids ersetzt sind – oft „Combo Set“ oder „Hybrid Iron Set“ genannt. Für High Handicapper ist das die sinnvollste Zusammenstellung überhaupt und meist günstiger, als Hybrids einzeln nachzukaufen.</p>',
  'tip'
)}

${h2('Schaft: Graphit oder Stahl', 'schaft')}
${table({
  head: ['', 'Graphit', 'Stahl'],
  rows: [
    ['Gewicht', 'Leichter (50–85 g)', 'Schwerer (95–130 g)'],
    ['Vibration bei Fehltreffern', '<strong>Deutlich gedämpfter</strong>', 'Spürbar härter'],
    ['Gelenkbelastung', 'Schonender', 'Höher'],
    ['Schlägerkopfgeschwindigkeit', 'Etwas höher', 'Etwas niedriger'],
    ['Konstanz', 'Etwas geringer', 'Etwas höher'],
    ['Preis', 'Höher', 'Günstiger'],
    ['Für High Handicapper', '<strong>Empfehlung</strong>', 'Nur bei kräftigem Tempo'],
  ],
  note: 'Der Konstanzvorteil von Stahl setzt einen gleichmäßigen Schwung voraus – also genau das, was High Handicapper noch entwickeln.',
})}

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Beste Wahl',
      title: 'Game-Improvement-Satz, Eisen 5–PW',
      forWhom: 'Handicap 36 bis 20, wenn der Treffpunkt halbwegs sitzt.',
      price: 'ca. 450 – 900 € neu · 180 – 350 € gebraucht',
      specs: [
        { k: 'Bauart', v: 'Cavity Back, mittelbreite Sohle' },
        { k: 'Umfang', v: 'Eisen 5 bis Pitching Wedge (6 Schläger)' },
        { k: 'Schaft', v: 'Graphit, Flex R oder A' },
        { k: 'Merkmal', v: 'Perimeter Weighting, tiefer Schwerpunkt' },
      ],
      pros: [
        'Gute Balance aus Fehlerverzeihung und Rückmeldung',
        'Trägt dich bis etwa Handicap 15',
        'Sehr großer Gebrauchtmarkt',
      ],
      cons: ['Bei sehr unsauberem Treffpunkt ist Super Game Improvement besser'],
      partner: 'amazon',
      url: shops.eisenGameImprovement,
      ctaLabel: 'Game-Improvement-Eisen ansehen',
    },
    {
      badge: 'Maximale Hilfe',
      title: 'Kombi-Satz mit Hybrid-Eisen',
      forWhom: 'Handicap 54 bis 36, oder wer den Ball schwer hoch bekommt.',
      price: 'ca. 400 – 800 €',
      specs: [
        { k: 'Bauart', v: 'Hybrids in den langen Positionen, Eisen ab 6 oder 7' },
        { k: 'Sohle', v: 'Sehr breit' },
        { k: 'Schaft', v: 'Graphit, leicht' },
      ],
      pros: [
        'Die langen Positionen werden überhaupt erst spielbar',
        'Sehr hohe Fehlerverzeihung bei fetten Schlägen',
        'Ball steigt leichter – das Hauptproblem vieler Einsteiger',
      ],
      cons: [
        'Weniger Kontrolle über die Flugkurve – für dich irrelevant',
        'Kleineres Angebot als bei klassischen Sätzen',
      ],
      partner: 'amazon',
      url: shops.eisenHybrid,
      ctaLabel: 'Hybrid-Eisensätze ansehen',
    },
    {
      badge: 'Sparvariante',
      title: 'Gebrauchter Satz, 3–6 Jahre alt',
      forWhom: 'Wer maximale Spielbarkeit pro Euro will.',
      price: 'ca. 180 – 350 €',
      specs: [
        { k: 'Prüfen', v: 'Rillen mit dem Fingernagel testen' },
        { k: 'Ersparnis', v: 'rund 60 % gegenüber Neupreis' },
        { k: 'Danach', v: 'Neue Griffe für 60–120 € einplanen' },
      ],
      pros: [
        'Für High Handicapper technisch gleichwertig zum aktuellen Modell',
        'Das gesparte Geld reicht für mehrere Trainerstunden',
      ],
      cons: [
        'Rillenverschleiß musst du selbst beurteilen',
        'Flex und Länge müssen zufällig passen – oder du lässt anpassen',
      ],
      partner: 'amazon',
      url: shops.eisensatz,
      ctaLabel: 'Eisensätze ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Worauf du beim Kauf achtest', 'checkliste')}
${checklist([
  '<strong>Sohlenbreite</strong> mindestens fingerbreit – das wichtigste sichtbare Merkmal.',
  '<strong>Cavity Back</strong>, also eine sichtbare Aussparung im Rücken. Massive Rückseiten sind Spielereisen.',
  '<strong>Satz beginnt bei Eisen 5 oder 6</strong> – lange Eisen brauchst du nicht.',
  '<strong>Graphitschaft</strong>, Flex nach Schlagweite (unter 95 m: L, 95–110 m: A, 110–130 m: R).',
  '<strong>Gleichmäßige Loftabstände</strong> von 4 bis 5 Grad zwischen den Eisen.',
  '<strong>Lie-Winkel prüfen lassen</strong> – die Korrektur kostet 10 bis 15 Euro pro Schläger und behebt systematische Fehlschläge.',
])}

${callout(
  'Der unterschätzte Faktor: Loft-Inflation',
  '<p>Hersteller haben die Lofts über die Jahre immer stärker gemacht, damit ihre Eisen „weiter“ fliegen. Ein heutiges Eisen 7 hat teilweise den Loft eines früheren Eisen 5. Das bedeutet: <strong>Vergleiche niemals Schlägernummern, sondern Loftangaben.</strong> Und es erklärt, warum zwischen Pitching Wedge und Sand Wedge oft eine große Lücke klafft – ein Gap Wedge ist deshalb bei modernen Sätzen fast Pflicht.</p>',
  'warn'
)}
`;

module.exports = article({
  href: '/kaufberatung/eisen-high-handicapper.html',
  kicker: 'Kaufberatung · Schläger',
  title: 'Beste Eisen für High Handicapper',
  metaTitle: 'Eisen für High Handicapper: Game Improvement richtig wählen | Fairway54',
  description:
    'Golfeisen für High Handicapper: die drei Bauarten im Vergleich, warum die Sohlenbreite entscheidet, wann Hybrid-Eisen die bessere Wahl sind, Graphit gegen Stahl und was Loft-Inflation für dich bedeutet.',
  lead:
    'Sohlenbreite, Schwerpunktlage, Schaft – mehr entscheidet bei High Handicappern nicht. Alles andere ist Marketing.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'bag', text: '3 Bauarten erklärt' },
    { icon: 'wallet', text: '180–900 €' },
  ],
  toc: [
    { label: 'Die drei Bauarten', id: 'bauarten' },
    { label: 'Lange Eisen durch Hybrids ersetzen', id: 'hybrids' },
    { label: 'Graphit oder Stahl', id: 'schaft' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Kauf-Checkliste', id: 'checkliste' },
  ],
  content,
  faq: [
    {
      q: 'Welche Eisen sind die besten für High Handicapper?',
      a: '<p>Game-Improvement- oder Super-Game-Improvement-Eisen mit breiter Sohle und Cavity Back. Entscheidend ist nicht die Marke, sondern die Sohlenbreite: Ist sie mindestens fingerbreit, gleitet der Schläger bei einem zu tiefen Treffer über den Boden statt sich einzugraben.</p>',
    },
    {
      q: 'Brauche ich lange Eisen?',
      a: '<p>Nein. Eisen 3, 4 und meist auch 5 sind für High Handicapper faktisch unspielbar. Ersetze sie durch Hybrids mit vergleichbarem Loft: tieferer Schwerpunkt, größere Schlagfläche, funktioniert auch aus dem Rough. Viele Hersteller bieten fertige Kombi-Sätze an.</p>',
    },
    {
      q: 'Graphit oder Stahl für Anfänger?',
      a: '<p>Graphit. Es ist leichter, dämpft Vibrationen bei Fehltreffern deutlich besser und schont Handgelenke und Ellbogen. Der Konstanzvorteil von Stahl setzt einen gleichmäßigen Schwung voraus – genau das, was High Handicapper erst entwickeln.</p>',
    },
    {
      q: 'Was ist Loft-Inflation?',
      a: '<p>Hersteller haben die Lofts über Jahre stärker gemacht, damit ihre Eisen weiter fliegen. Ein heutiges Eisen 7 entspricht teilweise einem früheren Eisen 5. Vergleiche deshalb immer Loftangaben statt Schlägernummern – und rechne bei modernen Sätzen ein Gap Wedge ein, weil sonst eine große Lücke zum Sand Wedge klafft.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/schlaeger-hcp-36.html', label: 'Beste Schläger für Handicap 36' },
    { href: '/ausruestung/gebraucht-kaufen.html', label: 'Gebraucht kaufen ohne Reinfall' },
    { href: '/ausruestung/golfschlaeger-anfaenger.html', label: 'Golfschläger für Anfänger' },
  ],
});
