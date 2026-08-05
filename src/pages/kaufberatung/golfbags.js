'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, stats } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Beim Golfbag entscheidet nicht die Optik, sondern eine einzige Zahl: das Leergewicht. Alles unter
  2,5 Kilogramm lässt sich über achtzehn Löcher tragen, alles darüber ist trotz Gurten faktisch ein
  Trolley-Bag. Danach kommen Fächeraufteilung, Halterungen und Regenschutz – und erst ganz zum
  Schluss die Marke.
</p>

${stats([
  { value: '2,5 kg', label: 'die entscheidende Grenze', note: 'Leergewicht. Darüber ist Tragen keine echte Option mehr.' },
  { value: '7–9 kg', label: 'voll gepackt', note: 'Das trägst du über sechs bis acht Kilometer.' },
  { value: '80–220 €', label: 'sinnvoller Rahmen', note: 'für ein Standbag, das mehrere Saisons hält.' },
])}

${h2('Die vier Bauformen', 'bauformen')}
${table({
  head: ['', 'Pencilbag', 'Standbag', 'Cartbag', 'Tourbag'],
  rows: [
    ['Leergewicht', '1,0 – 1,6 kg', '<strong>1,8 – 2,8 kg</strong>', '2,5 – 4,0 kg', '5 – 8 kg'],
    ['Schläger', '5 – 8', '10 – 14', '14', '14'],
    ['Standfüße', 'Teils', '<strong>Ja</strong>', 'Nein', 'Nein'],
    ['Tragegurt', 'Einzeln', '<strong>Doppelgurt</strong>', 'Nur behelfsmäßig', 'Nein'],
    ['Trolley-tauglich', 'Bedingt', '<strong>Ja</strong>', '<strong>Ja, optimal</strong>', 'Ja'],
    ['Preis', '30 – 80 €', '80 – 220 €', '120 – 300 €', '250 – 600 €'],
    ['Für wen', 'Range, kurze Neuner', '<strong>Der Anfänger-Standard</strong>', 'Feste Trolley-Nutzer', 'Nur mit Cart oder Caddie'],
  ],
})}
${callout(
  'Warum das Standbag der Standard ist',
  '<p>Es ist die einzige Bauform, die dir <strong>beide Wege offenlässt</strong>: Du kannst es tragen und du kannst es auf einen Trolley schnallen. Im ersten Jahr weißt du noch nicht, ob du überwiegend neun oder achtzehn Löcher spielen wirst – das Standbag entscheidet das nicht für dich.</p>',
  'tip'
)}

${h2('Die sechs Kaufkriterien', 'kriterien')}

${h3('1. Leergewicht – das wichtigste Merkmal', 'gewicht')}
<p>
  Unter 2,5 Kilogramm. Voll gepackt landest du dann bei sieben bis neun Kilogramm, und das lässt
  sich über achtzehn Löcher tragen. Hersteller bewerben schwerere Bags gern mit „Tragesystem“ –
  das ändert nichts an der Physik.
</p>

${h3('2. Doppelgurt statt Einzelgurt', 'gurt')}
<p>
  Ein Einzelgurt belastet eine Schulter einseitig und zieht das Bag schräg. Ein Doppelgurt verteilt
  das Gewicht auf beide Schultern wie ein Rucksack. Achte darauf, dass die Gurte gepolstert und in
  der Länge verstellbar sind.
</p>

${h3('3. Fächeraufteilung am Schlägerhals', 'faecher')}
${table({
  head: ['Aufteilung', 'Vorteil', 'Nachteil'],
  rows: [
    ['<strong>4–5 Fächer</strong>', 'Gute Ordnung, leichter', 'Schläger können sich verhaken'],
    ['<strong>14 Einzelfächer</strong>', 'Jeder Schläger einzeln, keine Reibung', 'Schwerer, meist nur bei Cartbags'],
    ['Durchgehendes Fach', 'Sehr leicht', 'Griffe verheddern sich ständig'],
  ],
  note: 'Für einen Halbsatz mit sieben Schlägern reichen vier bis fünf Fächer vollkommen aus.',
})}

${h3('4. Taschen – Anzahl und Lage', 'taschen')}
${checklist([
  '<strong>Eine große Tasche</strong> für Regenjacke und Pullover.',
  '<strong>Eine isolierte Tasche</strong> für Getränke – im Sommer wichtiger, als man denkt.',
  '<strong>Eine Wertfachtasche</strong>, gefüttert, für Schlüssel und Handy.',
  '<strong>Eine leicht erreichbare Balltasche</strong>, die sich auch mit Handschuh öffnen lässt.',
  '<strong>Handtuchring und Schirmhalterung</strong> außen – Standard, fehlt aber bei Billigmodellen.',
])}

${h3('5. Regenhaube im Lieferumfang', 'regen')}
<p>
  Fehlt sie, wird sie zum 25- bis 40-Euro-Nachkauf. Prüfe das vor dem Kauf – gerade bei
  reduzierten Modellen wird gern daran gespart.
</p>

${h3('6. Stabile Standfüße', 'fuesse')}
<p>
  Die Fußmechanik klappt bei jedem Abstellen aus – über eine Saison mehrere hundert Mal. Billige
  Mechaniken sind der typische erste Defekt. Achte auf metallverstärkte Gelenke statt reinem
  Kunststoff.
</p>

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Anfänger-Standard',
      title: 'Leichtes Standbag',
      forWhom: 'Erste Saison, Halbsatz, gemischte Runden.',
      price: 'ca. 80 – 200 €',
      specs: [
        { k: 'Leergewicht', v: 'Unter 2,5 kg' },
        { k: 'Gurt', v: 'Doppelgurt, gepolstert' },
        { k: 'Fächer', v: 'Mindestens 4, davon 1 isoliert' },
        { k: 'Extras', v: 'Regenhaube, Handtuchring' },
      ],
      pros: [
        'Tragen und Trolley beides möglich – hält alle Optionen offen',
        'Steht von allein, dadurch schneller Schlägerwechsel',
        'Passt in jeden Kofferraum',
      ],
      cons: [
        'Bei vollen 14 Schlägern wird es eng',
        'Fußmechanik ist die typische Schwachstelle',
      ],
      partner: 'amazon',
      url: shops.standbag,
      ctaLabel: 'Standbags ansehen',
    },
    {
      badge: 'Für Trolley-Nutzer',
      title: 'Cartbag',
      forWhom: 'Wer sicher weiß, dass er immer mit Trolley spielt.',
      price: 'ca. 120 – 300 €',
      specs: [
        { k: 'Fächer', v: 'Oft 14 Einzelfächer' },
        { k: 'Taschenzugang', v: 'Alle Taschen von vorn erreichbar' },
        { k: 'Wichtig', v: 'Durchgehender Kanal für den Trolleygurt' },
      ],
      pros: [
        'Deutlich mehr Stauraum und bessere Ordnung',
        'Taschen bleiben im Trolley zugänglich',
        'Rutschfeste Basis sitzt sicher im Trolley',
      ],
      cons: [
        '<strong>Nicht tragbar</strong> – du legst dich damit auf den Trolley fest',
        'Keine Standfüße, kippt ohne Trolley um',
      ],
      partner: 'amazon',
      url: shops.cartbag,
      ctaLabel: 'Cartbags ansehen',
    },
    {
      badge: 'Zweitbag',
      title: 'Pencilbag',
      forWhom: 'Range, Kurzplatz, schnelle Feierabend-Neuner.',
      price: 'ca. 30 – 80 €',
      specs: [
        { k: 'Gewicht', v: '1,0–1,6 kg' },
        { k: 'Kapazität', v: '5–8 Schläger' },
        { k: 'Einsatz', v: 'Übungsgrün, Range, Kurzplatz' },
      ],
      pros: [
        'Federleicht, ideal für gezieltes Kurzspieltraining',
        'Zwingt zur Beschränkung – gut für strukturiertes Üben',
        'Günstig als Ergänzung',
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
  '<strong>6–10 markierte Bälle</strong> plus zwei im Ersatzfach.',
  '<strong>Tees in zwei Längen</strong> – 70 mm und 83 mm.',
  '<strong>Zwei Handschuhe</strong>, damit einer trocknen kann.',
  '<strong>Handtuch mit Karabiner</strong>, außen befestigt.',
  '<strong>Regenhaube und leichte Regenjacke</strong> – auch bei blauem Himmel.',
  '<strong>Wasser</strong>, mindestens 0,75 Liter für 18 Löcher.',
  '<strong>Sonnencreme</strong> und ein Riegel gegen den Konzentrationsabfall ab Loch 13.',
  '<strong>Ersatz-Pitchgabel</strong> – die Haupt-Pitchgabel gehört in die Hosentasche.',
])}
${callout(
  'Bag-Hygiene',
  '<p>Räume dein Bag alle vier bis sechs Wochen komplett aus. Anfängerbags sammeln erstaunlich schnell zwei Kilogramm an feuchten Handtüchern, kaputten Bällen, alten Scorekarten und zerbrochenen Tees an. Das Gewicht merkst du erst, wenn es weg ist – und zwei Kilo weniger sind auf achtzehn Löchern spürbar.</p>',
  'tip'
)}
`;

module.exports = article({
  href: '/kaufberatung/golfbags.html',
  kicker: 'Kaufberatung · Zubehör',
  title: 'Beste Golfbags',
  metaTitle: 'Golfbag kaufen: Standbag, Cartbag oder Pencilbag? | Fairway54',
  description:
    'Golfbags im Vergleich: die vier Bauformen mit Gewichten und Preisen, warum das Leergewicht das wichtigste Kriterium ist, sechs Kaufkriterien von Doppelgurt bis Fußmechanik und eine vollständige Packliste.',
  lead:
    'Eine Zahl entscheidet: das Leergewicht. Unter 2,5 Kilogramm ist ein Bag tragbar, darüber ist es trotz Gurten ein Trolley-Bag.',
  meta: [
    { icon: 'clock', text: '7 Minuten Lesezeit' },
    { icon: 'bag', text: '4 Bauformen' },
    { icon: 'check', text: 'Mit Packliste' },
  ],
  toc: [
    { label: 'Die vier Bauformen', id: 'bauformen' },
    { label: 'Die sechs Kaufkriterien', id: 'kriterien' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Was ins Bag gehört', id: 'inhalt' },
  ],
  content,
  faq: [
    {
      q: 'Welches Golfbag ist das beste für Anfänger?',
      a: '<p>Ein Standbag unter 2,5 Kilogramm Leergewicht mit Doppelgurt. Es ist die einzige Bauform, die sich sowohl tragen als auch auf einen Trolley schnallen lässt – im ersten Jahr hältst du dir damit beide Optionen offen.</p>',
    },
    {
      q: 'Wie schwer darf ein Golfbag sein?',
      a: '<p>Unter 2,5 Kilogramm leer. Voll gepackt landest du dann bei sieben bis neun Kilogramm, was sich über achtzehn Löcher tragen lässt. Alles über 2,5 Kilogramm Leergewicht ist trotz beworbener Tragesysteme faktisch ein Trolley-Bag.</p>',
    },
    {
      q: 'Standbag oder Cartbag?',
      a: '<p>Standbag, solange du nicht sicher weißt, dass du immer mit Trolley spielst. Das Cartbag bietet mehr Stauraum und bessere Ordnung, hat aber keine Standfüße und lässt sich nicht tragen – du legst dich damit auf den Trolley fest.</p>',
    },
    {
      q: 'Was kostet ein gutes Golfbag?',
      a: '<p>80 bis 220 Euro für ein Standbag, das mehrere Saisons hält. Darunter leidet meist die Fußmechanik, die bei jedem Abstellen beansprucht wird und der typische erste Defekt ist. Achte außerdem darauf, ob eine Regenhaube im Lieferumfang enthalten ist – sonst kommen 25 bis 40 Euro dazu.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/trolleys.html', label: 'Beste Golf-Trolleys' },
    { href: '/ausruestung/bag-und-trolley.html', label: 'Bag, Trolley & Carry: die Grundlagen' },
    { href: '/ausruestung/zubehoer.html', label: 'Zubehör: Handschuh bis Laser' },
  ],
});
