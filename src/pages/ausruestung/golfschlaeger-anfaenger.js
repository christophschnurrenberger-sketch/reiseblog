'use strict';

const article = require('../_article');
const {
  h2, h3, callout, table, checklist, pickGrid, affNotice, stats,
} = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Die Regeln erlauben 14 Schläger im Bag. Daraus ist über Jahrzehnte der Eindruck entstanden, man
  <em>brauche</em> 14. Für Handicap 54 bis 36 ist das falsch – und zwar nicht nur aus Kostengründen.
  Ein Halbsatz mit sieben bis acht Schlägern spielt sich für dich besser, weil weniger Auswahl zu
  schnelleren, entschlosseneren Entscheidungen führt.
</p>

${stats([
  { value: '7–8', label: 'Schläger genügen', note: 'Ein Halbsatz deckt jede Anfängersituation ab.' },
  { value: '0', label: 'Driver nötig', note: 'Mit Holz 5 schlägst du als Anfänger weiter, weil du triffst.' },
  { value: '60 %', label: 'Ersparnis', note: 'durch Gebrauchtkauf – ohne messbaren Spielbarkeitsverlust.' },
])}

${h2('Der Halbsatz: Diese Schläger brauchst du', 'halbsatz')}
<p>
  Ein sinnvoller Anfängersatz deckt vier Aufgaben ab: weit vom Abschlag, mittlere Distanz zum Grün,
  kurze Annäherung, und rollen auf dem Grün. Mehr Aufgaben gibt es für dich vorerst nicht.
</p>
${table({
  head: ['Schläger', 'Typische Weite (Anfänger)', 'Wofür', 'Pflicht?'],
  rows: [
    ['Holz 5 <em>oder</em> Hybrid 3', '130–170 m', 'Abschlag und lange zweite Schläge', 'Ja'],
    ['Hybrid 5', '120–150 m', 'Ersetzt das schwer spielbare Eisen 5', 'Ja'],
    ['Eisen 7', '100–130 m', 'Der Universalschläger schlechthin', 'Ja'],
    ['Eisen 9', '80–105 m', 'Kürzere Annäherungen', 'Ja'],
    ['Pitching Wedge (ca. 46°)', '60–90 m', 'Annäherung, lange Chips', 'Ja'],
    ['Sand Wedge (54–56°)', '30–70 m', 'Bunker, hohe kurze Schläge', 'Ja'],
    ['Putter', '–', 'Auf und um das Grün', 'Ja'],
    ['Eisen 8', '90–115 m', 'Schließt die Lücke zwischen 7 und 9', 'Sinnvoll'],
    ['Gap Wedge (50–52°)', '50–80 m', 'Lücke zwischen PW und SW', 'Später'],
    ['Driver', '150–200 m (wenn getroffen)', 'Maximale Weite vom Tee', 'Nein, später'],
  ],
  note: 'Die Weitenangaben sind typische Werte für Freizeitspieler mit Handicap 54 bis 36 und streuen individuell erheblich. Sie dienen der Einordnung, nicht als Zielvorgabe.',
})}
${callout(
  'Warum die geraden Zahlen fehlen',
  '<p>Eisen 6 und 8 lassen sich im Anfängersatz weglassen: Die Weitenunterschiede zwischen benachbarten Eisen liegen bei etwa 10 Metern – kleiner als deine natürliche Streuung. Solange du dieselbe Weite mal 15 Meter kürzer und mal 15 Meter länger schlägst, bringt dir ein zusätzliches Eisen dazwischen exakt nichts.</p>',
  'tip'
)}

${h2('Warum kein Driver', 'kein-driver')}
<p>
  Der Driver ist der längste Schläger mit dem flachsten Loft und dem größten Kopf. Genau diese drei
  Eigenschaften machen ihn zum schwierigsten Schläger im Bag:
</p>
${checklist(
  [
    '<strong>Längster Schaft</strong> heißt größter Schwungradius – kleine Fehler wirken sich am Ballkontakt am stärksten aus.',
    '<strong>Wenig Loft</strong> (9–12°) heißt: Seitendrall wird kaum abgefangen. Dein Slice wird mit dem Driver dramatisch schlimmer als mit dem Eisen 7.',
    '<strong>Ball liegt auf dem Tee</strong>, also weit vorn im Stand – eine Position, die eine andere Bewegung verlangt als alle übrigen Schläger.',
  ],
  { tone: 'dont' }
)}
<p>
  Die praktische Konsequenz: Ein Anfänger, der mit dem Driver 200 Meter schlägt, aber nur in drei von
  zehn Fällen trifft, kommt im Schnitt schlechter voran als einer, der mit Holz 5 zuverlässig 150 Meter
  auf dem Fairway platziert. Der Driver kommt, wenn du auf der Range mit dem Holz 5 sieben von zehn
  Bällen sauber triffst – nicht vorher.
</p>

${h2('Schaft: die wichtigste Entscheidung', 'schaft')}
<p>
  Bei der Ausrüstung von Anfängern wird viel über Schlägerköpfe geredet und viel zu wenig über Schäfte.
  Dabei entscheidet der Schaft stärker darüber, ob dir ein Schläger liegt.
</p>
${h3('Flex – die Biegsamkeit', 'flex')}
${table({
  head: ['Flex', 'Kürzel', 'Passt zu', 'Typisch für'],
  rows: [
    ['Ladies', 'L', 'Ruhiges Schwungtempo, geringere Kraft', 'Viele Damen, Senioren'],
    ['Senior / Amateur', 'A', 'Moderates Tempo', 'Ältere Einsteiger, ruhige Schwünge'],
    ['Regular', 'R', 'Durchschnittliches Tempo', '<strong>Die meisten Anfänger</strong>'],
    ['Stiff', 'S', 'Schnelles, kraftvolles Tempo', 'Athletische Spieler, oft zu hart für Einsteiger'],
    ['Extra Stiff', 'X', 'Sehr schnelles Tempo', 'Fortgeschrittene und Profis'],
  ],
})}
${callout(
  'Der häufigste Fehlkauf',
  '<p>Ein zu <strong>steifer</strong> Schaft. Er fühlt sich „sportlicher“ an, bestraft aber jeden unsauberen Treffer und macht den Ball flach und kurz. Im Zweifel greifst du als Anfänger zum weicheren Flex – ein zu weicher Schaft kostet dich ein paar Meter, ein zu harter kostet dich das ganze Schlaggefühl.</p>',
  'warn'
)}
${h3('Material: Graphit oder Stahl', 'material')}
<p>
  Für Anfänger ist <strong>Graphit</strong> in fast allen Fällen die bessere Wahl: leichter, dämpft
  Vibrationen bei Fehltreffern spürbar besser und schont Handgelenke und Ellbogen. Stahl ist etwas
  präziser und günstiger, aber dieser Präzisionsvorteil setzt einen konstanten Schwung voraus – also
  genau das, was du noch nicht hast.
</p>

${h2('Länge und Lie-Winkel', 'laenge')}
<p>
  Standardlängen sind auf eine Körpergröße von etwa 175 bis 180 Zentimetern ausgelegt. Wer deutlich
  darüber oder darunter liegt, spielt mit Schlägern von der Stange objektiv falsch – und entwickelt
  Ausgleichsbewegungen, die später mühsam korrigiert werden müssen.
</p>
${table({
  head: ['Körpergröße', 'Anpassung Länge', 'Hinweis'],
  rows: [
    ['unter 160 cm', '−2,5 cm (−1")', 'Damenschläger prüfen, oft passend ab Werk'],
    ['160–172 cm', '−1,3 cm (−0,5")', 'Standardsets sind meist etwas zu lang'],
    ['172–185 cm', 'Standard', 'Sets von der Stange passen in der Regel'],
    ['185–193 cm', '+1,3 cm (+0,5")', 'Lie-Winkel 1° aufrechter empfehlenswert'],
    ['über 193 cm', '+2,5 cm (+1")', 'Fitting lohnt sich fast immer'],
  ],
  note: 'Genauer als die reine Körpergröße ist der Abstand vom Handgelenk zum Boden. Jeder Fachhändler misst ihn in zwei Minuten kostenlos.',
})}

${affNotice()}

${h2('Konkrete Kaufempfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Beste Wahl',
      title: 'Hybrid statt langem Eisen',
      forWhom: 'Jeder Anfänger, ausnahmslos.',
      price: 'ca. 60 – 160 € einzeln',
      specs: [
        { k: 'Loft', v: '22–27° (Hybrid 4 oder 5)' },
        { k: 'Schaft', v: 'Graphit, Flex R oder A' },
        { k: 'Ersetzt', v: 'Eisen 4 und 5' },
      ],
      pros: [
        'Deutlich leichter zu treffen als lange Eisen',
        'Funktioniert auch aus dem Rough und aus schlechten Lagen',
        'Tiefer Schwerpunkt bringt den Ball zuverlässig in die Luft',
      ],
      cons: ['Weniger Kontrolle über die Flugkurve als ein Eisen – für dich irrelevant'],
      partner: 'amazon',
      url: shops.hybrid,
      ctaLabel: 'Hybrids ansehen',
    },
    {
      badge: 'Größter Hebel',
      title: 'Sand Wedge 56°',
      forWhom: 'Der Schläger, der dir die meisten Schläge spart.',
      price: 'ca. 45 – 130 €',
      specs: [
        { k: 'Loft', v: '54–56°' },
        { k: 'Bounce', v: '10–14° (universell, verzeiht viel)' },
        { k: 'Einsatz', v: 'Bunker, hohe Chips, Pitches bis 70 m' },
      ],
      pros: [
        'Rettet dich aus Bunkern und tiefem Rough',
        'Der Schläger mit dem besten Verhältnis von Preis zu gesparten Schlägen',
        'Auch gebraucht meist in gutem Zustand zu finden',
      ],
      cons: ['Rillen nutzen sich ab – bei Gebrauchtkauf unbedingt prüfen'],
      partner: 'amazon',
      url: shops.sandWedge,
      ctaLabel: 'Sand Wedges ansehen',
    },
    {
      badge: 'Meistgenutzt',
      title: 'Putter – Mallet-Form',
      forWhom: 'Anfänger, deren Putts nach links oder rechts abdrehen.',
      price: 'ca. 50 – 200 €',
      specs: [
        { k: 'Form', v: 'Mallet (großer, halbrunder Kopf)' },
        { k: 'Länge', v: '33" bei unter 170 cm, 34" bis 185 cm, 35" darüber' },
        { k: 'Ausrichtung', v: 'Deutliche Ziellinie auf der Oberseite' },
      ],
      pros: [
        'Höheres Trägheitsmoment: verzeiht Treffer außerhalb der Mitte',
        'Große Ausrichtungshilfe – der häufigste Putt-Fehler ist falsches Zielen',
        'Kein Schläger im Bag wird häufiger benutzt',
      ],
      cons: ['Schwerer Kopf braucht etwas Eingewöhnung bei sehr kurzen Putts'],
      partner: 'amazon',
      url: shops.putter,
      ctaLabel: 'Putter ansehen',
      note: 'Beim Putter zählt Gefühl mehr als jede Spezifikation. Probiere vor dem Kauf mehrere Modelle auf dem Übungsgrün.',
    },
  ],
  { columns: 3 }
)}

${h2('Neu oder gebraucht?', 'neu-gebraucht')}
<p>
  Golfschläger unterliegen einem starken Wertverfall, ohne entsprechend an Spielbarkeit zu verlieren.
  Ein Eisensatz von vor vier Jahren ist für Handicap 54 bis 36 in keiner messbaren Weise schlechter als
  das aktuelle Modell – aber er kostet ein Drittel.
</p>
${table({
  head: ['Bauteil', 'Gebraucht kaufen?', 'Warum'],
  rows: [
    ['Eisen', '<strong>Ja</strong>', 'Nur die Rillen verschleißen – und die prüfst du in zehn Sekunden'],
    ['Hybrid / Fairwayholz', '<strong>Ja</strong>', 'Robust, kaum Verschleiß'],
    ['Putter', '<strong>Ja</strong>', 'Praktisch unverwüstlich'],
    ['Wedges', 'Mit Prüfung', 'Rillen sind hier entscheidend und nutzen sich am schnellsten ab'],
    ['Driver', 'Vorsicht', 'Haarrisse im Kopf sind von außen schwer erkennbar'],
    ['Griffe', 'Neu', 'Kosten 5–12 € pro Stück und machen alte Schläger wie neu'],
  ],
  note: 'Die vollständige Prüfliste steht unter Gebraucht kaufen ohne Reinfall.',
})}
${callout(
  'Die 40-Euro-Aufwertung',
  '<p>Neue Griffe auf einem gebrauchten Halbsatz kosten etwa 40 bis 70 Euro und verändern das Schlaggefühl mehr als der Sprung zum nächsten Modelljahr. Alte, glasig glänzende Griffe zwingen dich, fester zuzupacken – und zu fester Griffdruck ist einer der häufigsten Anfängerfehler überhaupt.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/ausruestung/golfschlaeger-anfaenger.html',
  kicker: 'Ausrüstung · Schläger',
  title: 'Golfschläger für Anfänger',
  metaTitle: 'Golfschläger für Anfänger: Welche brauchst du wirklich? | Fairway54',
  description:
    'Welche Golfschläger Anfänger wirklich brauchen: der Halbsatz mit 7 bis 8 Schlägern, warum kein Driver, welcher Schaftflex passt, Längenanpassung nach Körpergröße und wo sich Gebrauchtkauf lohnt.',
  lead:
    'Sieben Schläger statt vierzehn, Graphit statt Stahl, Hybrid statt langem Eisen – und warum der Driver als letzter ins Bag kommt.',
  meta: [
    { icon: 'clock', text: '11 Minuten Lesezeit' },
    { icon: 'bag', text: 'Mit Weiten-Tabelle' },
    { icon: 'wallet', text: 'Neu vs. gebraucht' },
  ],
  toc: [
    { label: 'Der Halbsatz: Diese Schläger brauchst du', id: 'halbsatz' },
    { label: 'Warum kein Driver', id: 'kein-driver' },
    { label: 'Schaft: die wichtigste Entscheidung', id: 'schaft' },
    { label: 'Länge und Lie-Winkel', id: 'laenge' },
    { label: 'Konkrete Kaufempfehlungen', id: 'empfehlungen' },
    { label: 'Neu oder gebraucht?', id: 'neu-gebraucht' },
  ],
  content,
  faq: [
    {
      q: 'Wie viele Schläger brauche ich als Anfänger?',
      a: '<p>Sieben bis acht. Ein Halbsatz aus Holz 5 oder Hybrid, Hybrid 5, Eisen 7, Eisen 9, Pitching Wedge, Sand Wedge und Putter deckt jede Situation ab, die du als Anfänger spielst. Weniger Auswahl bedeutet zusätzlich schnellere Entscheidungen und ein leichteres Bag.</p>',
    },
    {
      q: 'Welcher Schaftflex ist für Anfänger richtig?',
      a: '<p>In den meisten Fällen Regular (R). Bei ruhigem Schwungtempo oder geringerer Kraft ist Senior (A) oder Ladies (L) besser. Stiff (S) ist für Einsteiger fast immer zu hart – im Zweifel wählst du lieber den weicheren Flex.</p>',
    },
    {
      q: 'Brauche ich einen Driver?',
      a: '<p>Nicht in den ersten Monaten. Der Driver ist der schwierigste Schläger im Bag: längster Schaft, wenig Loft, Ball auf dem Tee. Mit einem Holz 5 kommst du als Anfänger im Schnitt weiter, weil du es zuverlässiger triffst. Nimm den Driver dazu, wenn du auf der Range sieben von zehn Bällen mit dem Holz 5 sauber triffst.</p>',
    },
    {
      q: 'Graphit oder Stahl?',
      a: '<p>Graphit. Es ist leichter, dämpft Vibrationen bei Fehltreffern spürbar besser und schont Handgelenke und Ellbogen. Der Präzisionsvorteil von Stahl setzt einen konstanten Schwung voraus – den entwickelst du erst noch.</p>',
    },
    {
      q: 'Kann ich Damenschläger als kleiner Mann spielen?',
      a: '<p>Ja, und oft ist es sogar die bessere Lösung. Damenschläger sind kürzer, leichter und haben weichere Schäfte – Eigenschaften, die vielen kleineren oder weniger kräftigen Spielern unabhängig vom Geschlecht entgegenkommen. Entscheidend sind Länge und Flex, nicht die Bezeichnung auf dem Karton.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/komplettsets.html', label: 'Komplettsets im Vergleich' },
    { href: '/ausruestung/gebraucht-kaufen.html', label: 'Gebraucht kaufen ohne Reinfall' },
    { href: '/tools/schlaeger-finder.html', label: 'Schläger-Finder: Empfehlung in 7 Fragen' },
    { href: '/training/kurzspiel-chippen-pitchen.html', label: 'Kurzspiel: Chippen & Pitchen' },
  ],
});
