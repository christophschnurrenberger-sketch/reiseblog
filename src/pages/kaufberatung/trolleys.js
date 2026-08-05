'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, stats } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Auf achtzehn Löchern gehst du sechs bis acht Kilometer, oft auf unebenem Gelände. Ein volles
  Bag wiegt sieben bis neun Kilogramm. Wer das trägt, ist auf Loch dreizehn müde – und Müdigkeit
  kostet mehr Schläge als jede Materialfrage. Deshalb ist der Trolley für viele Einsteiger die
  wirksamste Anschaffung der ersten Saison.
</p>

${stats([
  { value: '6–8 km', label: 'pro Runde', note: 'auf unebenem Gelände, oft bergauf und bergab.' },
  { value: '110–250 €', label: '3-Rad-Trolley', note: 'Die Allroundwahl für die meisten Spieler.' },
  { value: '400 €+', label: 'Elektrotrolley', note: 'Lohnt sich ab etwa 30 Runden im Jahr oder bei Beschwerden.' },
])}

${h2('Brauchst du überhaupt einen?', 'brauchst-du')}
${table({
  head: ['Deine Situation', 'Empfehlung'],
  rows: [
    ['Überwiegend 9-Loch-Runden, Bag unter 2,5 kg', '<strong>Nein</strong> – Standbag tragen genügt'],
    ['Regelmäßig 18 Löcher', '<strong>3-Rad-Trolley</strong>'],
    ['Sehr hügelige Heimatanlage', '4-Rad oder Elektro'],
    ['Rücken-, Knie- oder Schulterprobleme', '<strong>Elektrotrolley</strong> – hier ist er kein Luxus'],
    ['Über 30 Runden im Jahr', 'Elektrotrolley rechnet sich'],
    ['Du spielst überwiegend auswärts, kleiner Kofferraum', 'Faltmaß zum Hauptkriterium machen'],
  ],
})}

${h2('Drei Räder, vier Räder oder elektrisch', 'bauarten')}
${table({
  head: ['', '3-Rad', '4-Rad', 'Elektro'],
  rows: [
    ['Preis', '110 – 250 €', '90 – 200 €', '400 – 1.400 €'],
    ['Gewicht', '5 – 8 kg', '5 – 9 kg', '<strong>10 – 16 kg</strong>'],
    ['Wendigkeit', '<strong>Sehr gut</strong>', 'Gut', 'Sehr gut'],
    ['Auf nassem Gras', '<strong>Sehr gut</strong> – schmales Vorderrad schneidet durch', 'Kann einsinken'],
    ['Stabilität am Hang', 'Gut', '<strong>Sehr gut</strong>', 'Sehr gut'],
    ['Kraftaufwand', 'Gering', 'Gering', '<strong>Nahezu keiner</strong>'],
    ['Kofferraum', 'Mittleres Faltmaß', '<strong>Kompakt</strong>', 'Schwer, oft zweiteilig'],
    ['Wartung', 'Praktisch keine', 'Praktisch keine', 'Akku, Elektronik, Ersatzteile'],
    ['Empfehlung für', '<strong>Die meisten Spieler</strong>', 'Sehr hügelige Plätze', 'Vielspieler, Beschwerden'],
  ],
})}
${callout(
  'Warum 3 Räder meist die bessere Wahl sind',
  '<p>Das schmale, schwenkbare Vorderrad schneidet durch nasses Gras, statt darauf zu schwimmen. Bei deutschem Wetter – morgens fast immer Tau – ist das ein realer Vorteil. Vier Räder sind dafür am Hang etwas kippsicherer und falten meist kompakter zusammen.</p>',
  'tip'
)}

${h3('Wann ein Elektrotrolley sich rechnet', 'elektro')}
<p>
  Ein Elektrotrolley kostet das Drei- bis Zehnfache eines manuellen. Die Rechnung geht in drei
  Fällen auf:
</p>
${checklist([
  '<strong>Gesundheitliche Gründe.</strong> Bei Rücken-, Knie- oder Herzproblemen ist er kein Luxus, sondern das, was dir den Sport überhaupt ermöglicht. Diese Rechnung stellt sich nicht.',
  '<strong>Sehr hügelige Anlage.</strong> Wer 80 Höhenmeter pro Runde schiebt, merkt den Unterschied ab Loch acht deutlich.',
  '<strong>Über 30 Runden im Jahr.</strong> Dann verteilen sich die Kosten auf genug Nutzung.',
])}
${callout(
  'Was viele unterschätzen',
  '<p>Ein Elektrotrolley wiegt 10 bis 16 Kilogramm und muss in den Kofferraum gehoben werden – oft zweiteilig, weil der Akku separat kommt. Wer wegen Rückenproblemen kauft, sollte genau das vorher ausprobieren: Das Heben kann anstrengender sein als das Schieben, das man sich sparen wollte.</p>',
  'warn'
)}

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Beste Allroundwahl',
      title: '3-Rad-Trolley',
      forWhom: 'Alle, die regelmäßig 18 Löcher spielen.',
      price: 'ca. 110 – 250 €',
      specs: [
        { k: 'Räder', v: '3, Vorderrad schwenkbar mit Feststellung' },
        { k: 'Bremse', v: 'Fußbremse – Pflicht bei Hanglagen' },
        { k: 'Faltmaß', v: 'Vor dem Kauf mit dem Kofferraum abgleichen' },
        { k: 'Gewicht', v: '5–8 kg' },
      ],
      pros: [
        'Spart über 18 Löcher spürbar Kraft – und Kraft am Ende sind Schläge',
        'Sehr wendig, auch auf nassem Untergrund',
        'Ablage für Scorekarte, Getränk und Schirm',
        'Praktisch wartungsfrei',
      ],
      cons: ['Zusätzliches Gepäckstück im Auto', 'Auf sehr engen Plätzen manchmal unhandlich'],
      partner: 'amazon',
      url: shops.trolley,
      ctaLabel: '3-Rad-Trolleys ansehen',
    },
    {
      badge: 'Für Hanglagen',
      title: '4-Rad-Trolley',
      forWhom: 'Sehr hügelige Anlagen, kleiner Kofferraum.',
      price: 'ca. 90 – 200 €',
      specs: [
        { k: 'Räder', v: '4, meist alle starr' },
        { k: 'Stärke', v: 'Kippsicherheit am Hang' },
        { k: 'Faltmaß', v: 'Meist kompakter als 3-Rad' },
      ],
      pros: [
        'Steht auch in Schräglagen sicher',
        'Faltet oft kompakter zusammen',
        'Häufig etwas günstiger',
      ],
      cons: [
        'Kann auf sehr nassem Gras einsinken',
        'Weniger wendig in engen Kurven',
      ],
      partner: 'amazon',
      url: shops.trolley4Rad,
      ctaLabel: '4-Rad-Trolleys ansehen',
    },
    {
      badge: 'Bei Beschwerden',
      title: 'Elektrotrolley',
      forWhom: 'Gesundheitliche Gründe, hügelige Plätze, Vielspieler.',
      price: 'ca. 400 – 1.400 €',
      specs: [
        { k: 'Akku', v: 'Für mindestens 27 Löcher auslegen' },
        { k: 'Gewicht', v: '10–16 kg – Transport bedenken' },
        { k: 'Bedienung', v: 'Handsteuerung oder Fernbedienung' },
        { k: 'Wichtig', v: 'Ersatzteilversorgung des Herstellers prüfen' },
      ],
      pros: [
        'Nahezu kein Kraftaufwand – am Ende der Runde deutlich frischer',
        'Bei Rücken- oder Knieproblemen oft die Voraussetzung fürs Spielen',
        'Hält das Spieltempo auch bergauf',
      ],
      cons: [
        '<strong>Muss ins Auto gehoben werden</strong> – bei Rückenproblemen vorher testen',
        'Akku altert und ist ein Verschleißteil',
        'Reparaturen sind teurer und dauern länger',
      ],
      partner: 'amazon',
      url: shops.trolleyElektro,
      ctaLabel: 'Elektrotrolleys ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Die Kauf-Checkliste', 'checkliste')}
${checklist([
  '<strong>Faltmaß mit dem Kofferraum abgleichen.</strong> Der häufigste Ärgernis-Punkt nach dem Kauf – vorher nachmessen.',
  '<strong>Fußbremse vorhanden?</strong> Auf Hanglagen unverzichtbar, wird bei günstigen Modellen gern weggelassen.',
  '<strong>Passt dein Bag?</strong> Ober- und Unterhalterung müssen zur Bagform passen; Cartbags sitzen sicherer als Standbags.',
  '<strong>Griffhöhe verstellbar?</strong> Bei über 185 cm Körpergröße sonst unangenehm.',
  '<strong>Räder abnehmbar?</strong> Verkleinert das Packmaß erheblich.',
  '<strong>Bei Elektro: Akkukapazität</strong> für mindestens 27 Löcher – Akkus verlieren über die Jahre Kapazität.',
  '<strong>Bei Elektro: Ersatzteile.</strong> Gibt es den Akku in drei Jahren noch? Bei No-Name-Anbietern oft nicht.',
])}
${callout(
  'Gebraucht kaufen lohnt sich hier besonders',
  '<p>Manuelle Trolleys sind mechanisch simpel und halten praktisch ewig. Ein gebrauchtes Markenmodell für 50 bis 90 Euro ist oft die bessere Wahl als ein neuer Billigtrolley zum selben Preis. Prüfe nur die Faltmechanik und ob die Räder rund laufen. Bei <strong>Elektro</strong>trolleys ist Gebrauchtkauf dagegen riskant: Der Akku ist das teuerste Verschleißteil, und sein Zustand lässt sich von außen nicht beurteilen.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/kaufberatung/trolleys.html',
  kicker: 'Kaufberatung · Zubehör',
  title: 'Beste Golf-Trolleys',
  metaTitle: 'Golf-Trolley kaufen: 3-Rad, 4-Rad oder elektrisch? | Fairway54',
  description:
    'Golf-Trolleys im Vergleich: 3-Rad gegen 4-Rad gegen Elektrotrolley, wann sich welche Bauart lohnt, die Kauf-Checkliste mit Faltmaß und Bremse und warum sich Gebrauchtkauf bei manuellen Modellen besonders lohnt.',
  lead:
    'Sechs bis acht Kilometer pro Runde mit acht Kilo auf dem Rücken – Müdigkeit kostet mehr Schläge als jede Materialfrage.',
  meta: [
    { icon: 'clock', text: '7 Minuten Lesezeit' },
    { icon: 'wallet', text: '90–1.400 €' },
    { icon: 'check', text: 'Mit Kauf-Checkliste' },
  ],
  toc: [
    { label: 'Brauchst du überhaupt einen?', id: 'brauchst-du' },
    { label: 'Drei, vier Räder oder elektrisch', id: 'bauarten' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Die Kauf-Checkliste', id: 'checkliste' },
  ],
  content,
  faq: [
    {
      q: 'Welcher Golf-Trolley ist der beste für Anfänger?',
      a: '<p>Ein 3-Rad-Trolley für 110 bis 250 Euro. Das schmale, schwenkbare Vorderrad schneidet durch nasses Gras statt darauf zu schwimmen – bei deutschem Wetter ein realer Vorteil. Achte auf eine Fußbremse und gleiche das Faltmaß mit deinem Kofferraum ab.</p>',
    },
    {
      q: 'Lohnt sich ein Elektrotrolley?',
      a: '<p>In drei Fällen: bei gesundheitlichen Gründen wie Rücken-, Knie- oder Herzproblemen, auf sehr hügeligen Anlagen und ab etwa 30 Runden im Jahr. Bedenke aber, dass ein Elektrotrolley 10 bis 16 Kilogramm wiegt und ins Auto gehoben werden muss – wer wegen Rückenproblemen kauft, sollte genau das vorher testen.</p>',
    },
    {
      q: '3-Rad oder 4-Rad?',
      a: '<p>Drei Räder für die meisten: wendiger und besser auf nassem Gras. Vier Räder sind am Hang kippsicherer und falten meist kompakter zusammen – die bessere Wahl auf sehr hügeligen Plätzen oder bei kleinem Kofferraum.</p>',
    },
    {
      q: 'Kann man einen Golf-Trolley gebraucht kaufen?',
      a: '<p>Manuelle Trolleys ja, sehr gut sogar – sie sind mechanisch simpel und praktisch unverwüstlich. Prüfe die Faltmechanik und ob die Räder rund laufen. Bei Elektrotrolleys ist Gebrauchtkauf riskant: Der Akku ist das teuerste Verschleißteil, und sein Zustand lässt sich von außen nicht beurteilen.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/golfbags.html', label: 'Beste Golfbags' },
    { href: '/ausruestung/bag-und-trolley.html', label: 'Bag, Trolley & Carry: die Grundlagen' },
    { href: '/ausruestung/erstausruestung-checkliste.html', label: 'Erstausrüstung: Die Checkliste' },
  ],
});
