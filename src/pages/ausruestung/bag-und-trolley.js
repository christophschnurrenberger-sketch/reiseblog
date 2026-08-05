'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Das Bag ist kein Behälter, sondern eine Entscheidung darüber, wie du deine Runde erlebst. Wer ein
  drei Kilo schweres Bag über 18 Löcher trägt, ist auf Loch 13 müde – und Müdigkeit kostet mehr
  Schläge als jede Materialfrage. Die Wahl hängt an drei Fragen, die du in einer Minute beantwortest.
</p>

${h2('Die drei Fragen', 'fragen')}
${table({
  head: ['Frage', 'Antwort A', 'Antwort B'],
  rows: [
    ['Spielst du meist 9 oder 18 Löcher?', '9 → Tragen möglich', '18 → Trolley'],
    ['Wie viele Schläger hast du?', '7–9 → Standbag reicht', '12–14 → Cartbag'],
    ['Hast du Rücken- oder Schulterprobleme?', 'Nein → Tragen ok', 'Ja → Trolley, ohne Diskussion'],
  ],
})}
${callout(
  'Die ehrliche Antwort',
  '<p>Die meisten Anfänger unterschätzen, wie anstrengend Tragen über 18 Löcher ist – besonders, wenn die Runde wegen Ballsuche fünf statt vier Stunden dauert. Wenn du regelmäßig 18 Löcher spielst, ist ein 3-Rad-Trolley für 120 bis 200 Euro eine der besten Investitionen deiner ersten Saison.</p>',
  'tip'
)}

${callout(
  'Dieser Artikel erklärt die Grundlagen',
  '<p>Wenn du bereits weißt, welche Bauform du brauchst, und konkrete Kaufkriterien suchst, führen zwei eigene Kaufberatungen weiter: <a href="/kaufberatung/trolleys.html">Beste Golf-Trolleys</a> (3-Rad, 4-Rad, elektrisch, mit Kauf-Checkliste) und <a href="/kaufberatung/golfbags.html">Beste Golfbags</a> (Bauformen, Gewichtsgrenzen, Fächeraufteilung).</p>',
  'info'
)}

${h2('Die vier Bag-Typen', 'typen')}
${table({
  head: ['Typ', 'Gewicht', 'Schläger', 'Preis', 'Für wen'],
  rows: [
    ['<strong>Pencilbag</strong>', '1,0–1,6 kg', '5–8', '30–80 €', 'Range, kurze 9-Loch-Runden'],
    ['<strong>Standbag</strong>', '1,8–2,8 kg', '10–14', '80–220 €', '<strong>Der Anfänger-Standard</strong>'],
    ['<strong>Cartbag</strong>', '2,5–4,0 kg', '14', '120–300 €', 'Trolley- oder Cart-Nutzer'],
    ['Tourbag', '5–8 kg', '14', '250–600 €', 'Nur mit Caddie oder Cart – für dich irrelevant'],
  ],
})}
${h3('Warum das Standbag der Standard ist', 'standbag')}
<p>
  Ein Standbag hat zwei ausklappbare Füße und einen Doppelgurt. Du kannst es tragen, aber auch auf einen
  Trolley schnallen – es ist damit die einzige Bauform, die beide Wege offenlässt. Genau das brauchst du
  im ersten Jahr, weil du noch nicht weißt, ob du überwiegend 9 oder 18 Löcher spielen wirst.
</p>
${checklist([
  '<strong>Unter 2,5 kg</strong> Leergewicht – darüber ist es kein Tragebag mehr, egal was auf dem Etikett steht.',
  '<strong>Doppelgurt</strong> (beide Schultern), nicht nur ein Einzelgurt.',
  '<strong>Mindestens vier Fächer</strong>, davon eines mit Reißverschluss und eines isoliert für Getränke.',
  '<strong>Regenhaube</strong> im Lieferumfang – wird sonst zum 30-Euro-Nachkauf.',
  '<strong>Stabile Füße</strong>: Sie klappen bei jedem Abstellen aus. Billige Mechaniken sind der erste Defekt.',
])}

${h2('Trolley: drei oder vier Räder?', 'trolley')}
${table({
  head: ['', '3-Rad-Trolley', '4-Rad-Trolley', 'Elektrotrolley'],
  rows: [
    ['Preis', '110–250 €', '90–200 €', '400–1.400 €'],
    ['Wendigkeit', '<strong>Sehr gut</strong>', 'Gut', 'Sehr gut'],
    ['Auf nassem Gras', 'Sehr gut – schmales Vorderrad', 'Kann einsinken', 'Sehr gut'],
    ['Stabilität am Hang', 'Gut', '<strong>Sehr gut</strong>', 'Sehr gut'],
    ['Kofferraum', 'Faltbar, mittelgroß', 'Faltbar, kompakt', 'Schwer (10–14 kg)'],
    ['Empfehlung', '<strong>Beste Allroundwahl</strong>', 'Für sehr hügelige Plätze', 'Bei Gelenkproblemen oder ab 30 Runden/Jahr'],
  ],
})}
${callout(
  'Elektrotrolley: erst ab dem zweiten Jahr',
  '<p>400 bis 1.400 Euro sind viel Geld für ein Gerät, dessen Nutzen sich erst bei regelmäßigem 18-Loch-Spiel zeigt. Die Ausnahme sind gesundheitliche Gründe – bei Rücken-, Knie- oder Herzproblemen ist ein Elektrotrolley kein Luxus, sondern das, was dir den Sport überhaupt ermöglicht.</p>',
  'money'
)}

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Anfänger-Standard',
      title: 'Leichtes Standbag',
      forWhom: 'Erste Saison, 9-Loch-Runden, Halbsatz mit 7–9 Schlägern.',
      price: 'ca. 80 – 160 €',
      specs: [
        { k: 'Gewicht', v: 'Unter 2,5 kg' },
        { k: 'Gurt', v: 'Doppelgurt, gepolstert' },
        { k: 'Fächer', v: 'Mindestens 4, davon 1 isoliert' },
        { k: 'Extras', v: 'Regenhaube, Handtuchring' },
      ],
      pros: [
        'Tragen und Trolley beides möglich – hält dir alle Optionen offen',
        'Steht von allein, dadurch schneller Schlägerwechsel',
        'Passt in jeden Kofferraum',
      ],
      cons: ['Bei vollen 14 Schlägern wird es eng', 'Fußmechanik ist die typische Schwachstelle'],
      partner: 'amazon',
      url: shops.standbag,
      ctaLabel: 'Standbags ansehen',
    },
    {
      badge: 'Beste Wahl 18 Löcher',
      title: '3-Rad-Trolley',
      forWhom: 'Alle, die regelmäßig 18 Löcher spielen.',
      price: 'ca. 110 – 250 €',
      specs: [
        { k: 'Räder', v: '3, Vorderrad schwenkbar mit Feststellung' },
        { k: 'Faltmaß', v: 'Auf Kofferraumgröße prüfen' },
        { k: 'Bremse', v: 'Fußbremse ist Pflicht bei Hanglagen' },
      ],
      pros: [
        'Spart über 18 Löcher spürbar Kraft – und Kraft am Ende sind Schläge',
        'Sehr wendig, auch auf nassem Untergrund',
        'Ablage für Scorekarte, Getränk und Handy',
      ],
      cons: ['Zusätzliches Gepäckstück im Auto', 'Auf sehr engen Plätzen manchmal unhandlich'],
      partner: 'amazon',
      url: shops.trolley,
      ctaLabel: 'Trolleys ansehen',
    },
    {
      badge: 'Für die Range',
      title: 'Pencilbag',
      forWhom: 'Trainingseinheiten und schnelle Feierabend-Neuner.',
      price: 'ca. 30 – 80 €',
      specs: [
        { k: 'Gewicht', v: '1,0–1,6 kg' },
        { k: 'Kapazität', v: '5–8 Schläger' },
        { k: 'Einsatz', v: 'Range, Kurzplatz, Übungsgrün' },
      ],
      pros: [
        'Federleicht, ideal für gezieltes Training',
        'Zwingt dich zur Beschränkung – gut fürs Kurzspieltraining',
        'Günstig als Zweitbag',
      ],
      cons: ['Für eine 18-Loch-Runde zu klein', 'Kaum Stauraum für Regenkleidung'],
      partner: 'amazon',
      url: shops.pencilbag,
      ctaLabel: 'Pencilbags ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Was ins Bag gehört', 'inhalt')}
${checklist([
  '<strong>6–10 Bälle</strong>, markiert, plus 2 im Ersatzfach.',
  '<strong>Tees</strong> in zwei Längen – 70 mm und 83 mm.',
  '<strong>Pitchgabel und Ballmarker</strong> – gehören eigentlich in die Hosentasche, aber Ersatz ins Bag.',
  '<strong>Zwei Handschuhe</strong>, damit einer trocknen kann.',
  '<strong>Handtuch mit Karabiner</strong>, außen am Bag befestigt.',
  '<strong>Regenhaube und leichte Regenjacke</strong> – auch bei blauem Himmel.',
  '<strong>Wasser</strong>, mindestens 0,75 Liter für 18 Löcher.',
  '<strong>Sonnencreme</strong>: Vier Stunden ohne Schatten sind mehr Sonne, als die meisten einplanen.',
  '<strong>Ein Riegel</strong> – Konzentrationsverlust ab Loch 13 ist oft schlicht Unterzuckerung.',
  '<strong>Scorekarte und Bleistift</strong> – gibt es kostenlos im Sekretariat.',
])}
${callout(
  'Bag-Hygiene',
  '<p>Räume dein Bag alle vier bis sechs Wochen komplett aus. Anfängerbags sammeln erstaunlich schnell zwei Kilo an nassen Handtüchern, kaputten Bällen, alten Scorekarten und zerbrochenen Tees an. Das Gewicht merkst du erst, wenn es weg ist.</p>',
  'tip'
)}
`;

module.exports = article({
  href: '/ausruestung/bag-und-trolley.html',
  kicker: 'Ausrüstung · Transport',
  title: 'Bag, Trolley und Carry',
  metaTitle: 'Golfbag & Trolley für Anfänger: Standbag, Cartbag oder Trolley? | Fairway54',
  description:
    'Golfbag und Trolley richtig auswählen: Pencilbag, Standbag, Cartbag im Vergleich, 3-Rad gegen 4-Rad-Trolley, wann sich ein Elektrotrolley lohnt und eine vollständige Packliste fürs Bag.',
  lead:
    'Tragen oder ziehen? Drei Fragen entscheiden es – plus die vollständige Packliste für dein Bag.',
  meta: [
    { icon: 'clock', text: '7 Minuten Lesezeit' },
    { icon: 'bag', text: 'Mit Packliste' },
  ],
  toc: [
    { label: 'Die drei Fragen', id: 'fragen' },
    { label: 'Die vier Bag-Typen', id: 'typen' },
    { label: 'Trolley: drei oder vier Räder?', id: 'trolley' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Was ins Bag gehört', id: 'inhalt' },
  ],
  content,
  faq: [
    {
      q: 'Standbag oder Cartbag?',
      a: '<p>Für Anfänger das Standbag. Es lässt sich tragen <em>und</em> auf einen Trolley schnallen – damit hältst du dir beide Optionen offen, solange du noch nicht weißt, ob du überwiegend 9 oder 18 Löcher spielst. Cartbags sind schwerer und nur mit Trolley oder Cart sinnvoll.</p>',
    },
    {
      q: 'Lohnt sich ein Elektrotrolley für Anfänger?',
      a: '<p>Meist nicht – 400 bis 1.400 Euro für ein Gerät, dessen Nutzen sich erst bei regelmäßigem 18-Loch-Spiel zeigt. Die klare Ausnahme sind gesundheitliche Gründe: Bei Rücken-, Knie- oder Herzproblemen ermöglicht ein Elektrotrolley den Sport überhaupt erst.</p>',
    },
    {
      q: 'Wie schwer darf ein Tragebag sein?',
      a: '<p>Unter 2,5 Kilogramm leer. Voll gepackt kommst du dann auf 7 bis 9 Kilogramm – das lässt sich über 9 Löcher gut tragen und über 18 Löcher gerade noch. Alles über 2,5 Kilogramm Leergewicht ist trotz Gurten faktisch ein Trolley-Bag.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/erstausruestung-checkliste.html', label: 'Erstausrüstung: Die Checkliste' },
    { href: '/platz/erste-runde.html', label: 'Die erste Runde' },
    { href: '/ausruestung/zubehoer.html', label: 'Zubehör: Handschuh bis Laser' },
  ],
});
