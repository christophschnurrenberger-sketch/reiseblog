'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, stats, doDont } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Handicap 54 heißt: Du hast die Platzreife und stehst am Anfang. Für diese Phase gilt eine
  unbequeme Wahrheit – der beste Schläger nützt dir wenig, weil deine Streuung größer ist als
  jeder Unterschied zwischen zwei Modellen. Was dagegen sehr wohl zählt: Schaftflex, Länge,
  Anzahl der Schläger und dass du überhaupt genug Geld für Trainerstunden übrig behältst.
</p>

${stats([
  { value: '7', label: 'Schläger genügen', note: 'Ein Halbsatz deckt jede Situation bei Handicap 54 ab.' },
  { value: '180–450 €', label: 'sinnvoller Rahmen', note: 'Alles darüber verbessert deinen Score im ersten Jahr nicht.' },
  { value: '0', label: 'Driver nötig', note: 'Mit Holz 5 kommst du weiter, weil du es triffst.' },
])}

${callout(
  'Die ehrlichste Empfehlung zuerst',
  '<p>Wenn du noch mitten in der Platzreife-Ausbildung steckst: <strong>Kauf noch nichts.</strong> Leihschläger sind fast immer inklusive, und erst danach weißt du, wie du schwingst. Wer vorher kauft, kauft in aller Regel zweimal.</p>',
  'warn'
)}

${h2('Was bei Handicap 54 tatsächlich einen Unterschied macht', 'kriterien')}
${table({
  head: ['Kriterium', 'Einfluss auf deinen Score', 'Warum'],
  rows: [
    ['<strong>Schaftflex</strong>', 'Hoch', 'Ein zu steifer Schaft bestraft jeden unsauberen Treffer und macht den Ball flach und kurz.'],
    ['<strong>Schaftlänge</strong>', 'Hoch', 'Passt sie nicht zur Körpergröße, entstehen Ausgleichsbewegungen, die später mühsam zu korrigieren sind.'],
    ['<strong>Loft der langen Schläger</strong>', 'Hoch', 'Mehr Loft heißt weniger Seitendrall. Ein 12°-Driver verzeiht deutlich mehr als ein 9°-Modell.'],
    ['<strong>Sohlenbreite der Eisen</strong>', 'Mittel', 'Breite Sohlen gleiten über den Boden statt sich einzugraben – verzeiht fette Schläge.'],
    ['Marke', 'Sehr gering', 'Die Unterschiede zwischen Herstellern gehen in deiner Streuung unter.'],
    ['Modelljahr', 'Sehr gering', 'Ein Satz von vor vier Jahren ist für dich nicht messbar schlechter.'],
    ['Schmiedung, Materialmix', 'Keiner', 'Relevant ab etwa Handicap 15, vorher reines Marketing.'],
  ],
})}

${h2('Der Halbsatz für Handicap 54', 'halbsatz')}
<p>
  Die Regeln erlauben 14 Schläger. Für Handicap 54 sind sieben besser – nicht nur wegen des Preises:
  Weniger Auswahl führt zu schnelleren, entschlosseneren Entscheidungen auf dem Platz, und das
  Bag bleibt tragbar.
</p>
${table({
  head: ['Schläger', 'Loft', 'Typische Weite', 'Wofür'],
  rows: [
    ['Holz 5 oder Hybrid 3', '18–21°', '130–170 m', 'Abschlag und lange zweite Schläge'],
    ['Hybrid 5', '24–27°', '120–150 m', 'Ersetzt das unspielbare Eisen 5'],
    ['Eisen 7', '30–34°', '100–130 m', 'Der Universalschläger'],
    ['Eisen 9', '38–42°', '80–105 m', 'Kürzere Annäherungen'],
    ['Pitching Wedge', '44–48°', '60–90 m', 'Annäherung, lange Chips'],
    ['Sand Wedge', '54–56°', '30–70 m', 'Bunker, hohe kurze Schläge'],
    ['Putter', '3–4°', '–', 'Rund 40 % aller Schläge'],
  ],
  note: 'Weitenangaben sind typische Werte für Handicap 54 bis 36 und streuen individuell erheblich.',
})}

${h3('Schaftflex bestimmen', 'flex')}
${table({
  head: ['Dein Eisen 7 fliegt …', 'Passender Flex', 'Kürzel'],
  rows: [
    ['unter 95 m', 'Ladies', 'L'],
    ['95–110 m', 'Senior / Amateur', 'A'],
    ['110–130 m', '<strong>Regular</strong>', 'R'],
    ['über 130 m', 'Regular, im Zweifel Stiff', 'R / S'],
  ],
  note: 'Im Zweifel den weicheren Flex wählen: Er kostet ein paar Meter, ein zu harter kostet das Schlaggefühl.',
})}

${h3('Länge nach Körpergröße', 'laenge')}
${table({
  head: ['Körpergröße', 'Anpassung', 'Hinweis'],
  rows: [
    ['unter 160 cm', '−2,5 cm (−1")', 'Damensätze prüfen, oft ab Werk passend'],
    ['160–172 cm', '−1,3 cm (−0,5")', 'Standardsätze sind meist etwas zu lang'],
    ['172–185 cm', 'Standard', 'Sätze von der Stange passen'],
    ['185–193 cm', '+1,3 cm (+0,5")', 'Lie-Winkel 1° aufrechter'],
    ['über 193 cm', '+2,5 cm (+1")', 'Anpassung praktisch immer nötig'],
  ],
})}

${affNotice()}

${h2('Drei Wege zum Satz – nach Budget', 'wege')}
${pickGrid(
  [
    {
      badge: 'Beste Preis-Leistung',
      title: 'Gebrauchter Halbsatz',
      forWhom: 'Wer wenig ausgeben und trotzdem passend spielen will.',
      price: 'ca. 180 – 400 €',
      specs: [
        { k: 'Umfang', v: '7 Schläger, einzeln zusammengestellt' },
        { k: 'Alter', v: 'Modelljahr 3 bis 7 – bester Kompromiss' },
        { k: 'Schaft', v: 'Graphit, Flex nach Tabelle oben' },
        { k: 'Extra', v: 'Neue Griffe für 60–120 € einplanen' },
      ],
      pros: [
        'Rund 60–70 % günstiger bei gleicher Spielbarkeit',
        'Du zahlst nur für Schläger, die du auch benutzt',
        'Geld bleibt für Trainerstunden übrig – der größere Hebel',
      ],
      cons: [
        'Du musst die Rillen und Schäfte selbst prüfen',
        'Zusammenstellung kostet Zeit',
      ],
      partner: 'amazon',
      url: shops.halbsatz,
      ctaLabel: 'Halbsätze ansehen',
      note: 'Die zehn Prüfpunkte für den Gebrauchtkauf stehen in einem eigenen Artikel.',
    },
    {
      badge: 'Bequemste Lösung',
      title: 'Neues Komplettset',
      forWhom: 'Wer sich nicht mit Spezifikationen beschäftigen will.',
      price: 'ca. 350 – 700 €',
      specs: [
        { k: 'Umfang', v: '9–11 Schläger inklusive Bag' },
        { k: 'Schaft', v: 'Graphit, Flex R oder L' },
        { k: 'Passt bei', v: 'Körpergröße 165–188 cm' },
        { k: 'Achte auf', v: 'Sand Wedge enthalten? Bag unter 2,5 kg?' },
      ],
      pros: [
        'Eine Entscheidung statt sieben',
        'Längen und Lofts sind aufeinander abgestimmt',
        'Als Ganzes leicht wiederzuverkaufen',
      ],
      cons: [
        'Set-Putter ist fast immer das schwächste Teil',
        'Sand Wedge fehlt in vielen Sets – 50–120 € nachkalkulieren',
      ],
      partner: 'amazon',
      url: shops.komplettsetHerren,
      ctaLabel: 'Komplettsets ansehen',
    },
    {
      badge: 'Nur bei Sondermaßen',
      title: 'Einzelschläger mit Fitting',
      forWhom: 'Unter 160 cm, über 193 cm oder sehr ungewöhnliche Proportionen.',
      price: 'ca. 900 – 1.800 €',
      specs: [
        { k: 'Vorab', v: 'Fitting 60–120 €, oft beim Kauf verrechnet' },
        { k: 'Umfang', v: 'Hybrid, Holz 5, Eisen 6–PW, 2 Wedges, Putter' },
        { k: 'Sinnvoll ab', v: 'sicherer Entscheidung, dabeizubleiben' },
      ],
      pros: [
        'Länge und Lie-Winkel passen exakt',
        'Wedges und Putter in Qualität, die Jahre hält',
      ],
      cons: [
        '<strong>Bei Handicap 54 spielst du dadurch nicht besser.</strong> Ein Fitting misst deinen aktuellen Schwung – und der ändert sich in zwölf Monaten erheblich.',
        'Dasselbe Geld in 12 Trainerstunden senkt dein Handicap messbar mehr.',
      ],
      partner: 'amazon',
      url: shops.eisensatz,
      ctaLabel: 'Eisensätze ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Wofür du das Geld besser ausgibst', 'alternativen')}
${doDont({
  doTitle: 'Das senkt dein Handicap',
  doItems: [
    '<strong>Trainerstunden.</strong> 50–80 € pro Stunde. Drei bis fünf im ersten Jahr verändern mehr als jeder Schlägerwechsel.',
    '<strong>Ein Sand Wedge, das passt.</strong> Der Schläger, der die meisten Schläge spart.',
    '<strong>Ein Putter, der dir liegt.</strong> Du benutzt ihn auf 40 % aller Schläge.',
    '<strong>Greenfees.</strong> Mehr gespielte Runden schlagen jede Ausrüstung.',
    '<strong>Neue Griffe</strong> auf gebrauchten Schlägern – 60–120 € für spürbar besseres Gefühl.',
  ],
  dontTitle: 'Das ändert bei HCP 54 nichts',
  dontItems: [
    '<strong>Ein 14er-Markenset.</strong> Sechs Schläger davon wirst du nie benutzen.',
    '<strong>Geschmiedete Eisen.</strong> Weniger fehlerverzeihend, teurer, relevant ab Handicap 15.',
    '<strong>Ein Premium-Driver.</strong> Der schwierigste Schläger im Bag, den du noch nicht triffst.',
    '<strong>Ein Fitting bei Normalgröße.</strong> Dein Schwung ändert sich im ersten Jahr zu stark.',
    '<strong>Tour-Bälle.</strong> Verstärken sogar deinen Seitendrall.',
  ],
})}

${callout(
  'Die Rechnung, die niemand aufmacht',
  '<p>Ein Markenset für 1.400 Euro gegenüber einem gebrauchten Halbsatz für 300 Euro: Die Differenz sind 1.100 Euro. Das entspricht etwa <strong>15 Trainerstunden</strong> oder <strong>20 Greenfee-Runden</strong>. Beides senkt dein Handicap nachweislich. Der Schlägerunterschied tut das bei Handicap 54 nicht.</p>',
  'money'
)}

${h2('Der Fahrplan für dein erstes Jahr', 'fahrplan')}
${checklist([
  '<strong>Monat 0–2 (Platzreife):</strong> Leihschläger. Nur ein eigener Handschuh und Schuhe.',
  '<strong>Monat 3:</strong> Gebrauchter Halbsatz oder Komplettset – jetzt kennst du deinen Flex.',
  '<strong>Monat 3:</strong> Neue Griffe aufziehen lassen, falls gebraucht gekauft.',
  '<strong>Monat 4–6:</strong> Sand Wedge ergänzen, falls im Set nicht enthalten.',
  '<strong>Ab Handicap 45:</strong> Ein Putter, der wirklich passt – der erste sinnvolle Nachkauf.',
  '<strong>Ab Handicap 36:</strong> Driver und alles Weitere. Vorher bringt es nichts.',
])}
`;

module.exports = article({
  href: '/kaufberatung/schlaeger-hcp-54.html',
  kicker: 'Kaufberatung · Schläger',
  title: 'Beste Golfschläger für Handicap 54',
  metaTitle: 'Golfschläger für HCP 54: Kaufberatung für Anfänger 2026 | Fairway54',
  description:
    'Welche Golfschläger bei Handicap 54 wirklich sinnvoll sind: der Halbsatz mit sieben Schlägern, Schaftflex nach Schlagweite, Längenanpassung nach Körpergröße und drei Kaufwege von 180 bis 1.800 Euro.',
  lead:
    'Bei Handicap 54 ist deine Streuung größer als jeder Unterschied zwischen zwei Modellen. Was trotzdem zählt: Flex, Länge, Loft – und wie viel Geld für Trainerstunden übrig bleibt.',
  meta: [
    { icon: 'clock', text: '9 Minuten Lesezeit' },
    { icon: 'wallet', text: '180–450 € sinnvoll' },
    { icon: 'target', text: 'Für Handicap 54' },
  ],
  toc: [
    { label: 'Was tatsächlich zählt', id: 'kriterien' },
    { label: 'Der Halbsatz für HCP 54', id: 'halbsatz' },
    { label: 'Drei Wege nach Budget', id: 'wege' },
    { label: 'Wofür du das Geld besser ausgibst', id: 'alternativen' },
    { label: 'Fahrplan fürs erste Jahr', id: 'fahrplan' },
  ],
  content,
  faq: [
    {
      q: 'Welche Schläger braucht man bei Handicap 54?',
      a: '<p>Sieben genügen: Holz 5 oder Hybrid 3, Hybrid 5, Eisen 7, Eisen 9, Pitching Wedge, Sand Wedge und Putter. Damit deckst du jede Situation ab, die bei Handicap 54 vorkommt. Ein voller 14er-Satz bringt keinen Vorteil, ist aber schwerer und teurer.</p>',
    },
    {
      q: 'Was sollten Golfschläger für Anfänger kosten?',
      a: '<p>180 bis 450 Euro sind der sinnvolle Rahmen – gebrauchter Halbsatz am unteren, neues Komplettset am oberen Ende. Alles darüber verbessert deinen Score im ersten Jahr nicht messbar. Das gesparte Geld ist in Trainerstunden deutlich besser angelegt.</p>',
    },
    {
      q: 'Lohnt sich ein Fitting bei Handicap 54?',
      a: '<p>Nur bei Sondermaßen – unter 160 cm oder über 193 cm Körpergröße. Ansonsten misst ein Fitting deinen aktuellen Schwung, und der verändert sich in den ersten zwölf Monaten erheblich. Sinnvoll wird es typischerweise ab Handicap 30.</p>',
    },
    {
      q: 'Welchen Schaftflex brauche ich als Anfänger?',
      a: '<p>Orientiere dich an deiner Schlagweite mit dem Eisen 7: unter 95 Meter Ladies (L), 95 bis 110 Meter Senior (A), 110 bis 130 Meter Regular (R). Im Zweifel den weicheren Flex – ein zu steifer Schaft bestraft jeden unsauberen Treffer.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/schlaeger-hcp-36.html', label: 'Beste Schläger für Handicap 36' },
    { href: '/ausruestung/gebraucht-kaufen.html', label: 'Gebraucht kaufen ohne Reinfall' },
    { href: '/tools/schlaeger-finder.html', label: 'Schläger-Finder: Empfehlung in 7 Fragen' },
    { href: '/kaufberatung/putter-anfaenger.html', label: 'Welcher Putter für Anfänger?' },
  ],
});
