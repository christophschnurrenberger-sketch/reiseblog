'use strict';

const article = require('../_article');
const {
  h2, h3, callout, table, checklist, pickGrid, affNotice, methodNotice, steps, stats,
} = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Ein Golfsimulator ist kein Produkt, das man kauft, sondern eine Anlage, die man zusammenstellt:
  Launch Monitor, Netz oder Leinwand, Projektor, Abschlagmatte, Software und ein Rechner. Unter
  5.000 Euro ist das machbar – aber der entscheidende Faktor ist nicht das Budget, sondern
  <strong>der Raum</strong>. Wer den nicht hat, kauft am Problem vorbei.
</p>

${methodNotice()}

${stats([
  { value: '3,0 m', label: 'Deckenhöhe', note: 'absolutes Minimum für einen vollen Driverschwung.' },
  { value: '5–6', label: 'Komponenten', note: 'die zusammenpassen müssen.' },
  { value: '2.200 €', label: 'realistisches Minimum', note: 'für einen brauchbaren, vollständigen Aufbau.' },
])}

${h2('Zuerst der Raum – alles andere ist zweitrangig', 'raum')}
<p>
  Miss deinen Raum, bevor du irgendetwas anderes tust. Die häufigste Enttäuschung beim
  Simulatorbau ist nicht schlechte Technik, sondern eine Decke, die zwanzig Zentimeter zu niedrig ist.
</p>
${table({
  head: ['Maß', 'Minimum', 'Komfortabel', 'Wofür'],
  rows: [
    ['<strong>Deckenhöhe</strong>', '3,00 m', '3,20 m', 'Voller Driverschwung ohne Kontakt'],
    ['<strong>Breite</strong>', '3,00 m', '3,50 m', 'Ausschwingen zu beiden Seiten'],
    ['<strong>Tiefe gesamt</strong>', '4,50 m', '5,50 m', 'Spieler, Gerät, Abstand zur Leinwand'],
    ['Abstand Ball zur Leinwand', '2,50 m', '3,00 m', 'Sicherheitsabstand beim Aufprall'],
    ['Abstand hinter dem Spieler', '1,00 m', '1,50 m', 'Nur bei Radar-Geräten nötig'],
  ],
  note: 'Für Linkshänder und Rechtshänder gemeinsam nutzbar sollte die Breite eher am oberen Ende liegen.',
})}
${callout(
  'Der Deckentest, den du in zwei Minuten machst',
  '<p>Nimm deinen Driver, stell dich an die geplante Position und mach einen langsamen, vollen Rückschwung – und dann einen vollen Durchschwung bis ins Finish. Berührst du irgendwo die Decke, brauchst du entweder einen anderen Raum oder musst auf Eisen beschränkt planen. <strong>Mach diesen Test, bevor du etwas bestellst.</strong></p>',
  'warn'
)}

${h2('Die Komponenten und was sie kosten', 'komponenten')}
${steps([
  {
    title: 'Launch Monitor',
    meta: '500 – 1.000 € · der teuerste Einzelposten',
    text: 'Das Herzstück. Bei begrenzter Raumtiefe sind kamerabasierte Geräte im Vorteil, weil sie am Treffpunkt messen statt den Ballflug zu verfolgen. Radar-Geräte brauchen zusätzlich Platz hinter dem Spieler.',
    list: [
      'Prüfen: Welche Werte werden gemessen, welche berechnet?',
      'Prüfen: Fällt ein Abo für die Simulation an?',
      'Prüfen: Reicht deine Raumtiefe für das gewählte Prinzip?',
    ],
  },
  {
    title: 'Netz oder Leinwand',
    meta: '150 – 900 €',
    text: 'Ein reines Abschlagnetz ist die günstige Variante, du siehst dann aber keine Projektion. Eine Impact-Leinwand ist gleichzeitig Aufprallfläche und Projektionsfläche – deutlich teurer, aber der eigentliche Simulator-Effekt.',
    list: [
      'Netz allein: 150–350 €, kein Bild',
      'Impact-Leinwand mit Rahmen: 400–900 €',
      'Auf Nahtfreiheit und Aufpralldämpfung achten',
    ],
  },
  {
    title: 'Projektor',
    meta: '400 – 900 €',
    text: 'Ein Kurzdistanz-Projektor ist praktisch Pflicht: Ein normaler Beamer bräuchte so viel Abstand, dass du selbst im Strahlengang stehst und einen Schatten wirfst.',
    list: [
      'Kurzdistanz oder Ultrakurzdistanz',
      'Mindestens Full HD, ausreichende Helligkeit für den Raum',
      'Deckenmontage einplanen – der Schwungbereich muss frei bleiben',
    ],
  },
  {
    title: 'Abschlagmatte',
    meta: '150 – 600 €',
    text: 'Der am häufigsten unterschätzte Posten. Dünne Matten übertragen den Aufprall direkt auf Handgelenke und Ellenbogen – bei regelmäßiger Nutzung ein echtes Verletzungsrisiko.',
    list: [
      'Dicke Dämpfungsschicht statt dünnem Kunstrasen',
      'Möglichst bodengleich einlassen, damit die Ballposition realistisch bleibt',
      'Größe so wählen, dass beide Füße darauf stehen',
    ],
  },
  {
    title: 'Software',
    meta: '0 – 700 € oder Abo',
    text: 'Von der kostenlosen Hersteller-App bis zu vollwertigen Simulationsplattformen mit hunderten Plätzen. Wichtig: Prüfe die Kompatibilität mit deinem Launch Monitor, bevor du dich festlegst.',
  },
  {
    title: 'Rechner oder Tablet',
    meta: '0 – 800 €',
    text: 'Manche Geräte laufen komplett über ein Tablet, andere brauchen einen Windows-Rechner mit ordentlicher Grafikleistung. Das kann ein erheblicher versteckter Posten sein.',
  },
])}

${h2('Drei realistische Aufbauten', 'aufbauten')}
${table({
  head: ['Komponente', 'Sparsam ~2.200 €', 'Solide ~3.500 €', 'Komfortabel ~5.000 €'],
  rows: [
    ['Launch Monitor', '550 €', '700 €', '950 €'],
    ['Netz / Leinwand', '250 € (Netz)', '600 € (Leinwand)', '900 € (Leinwand + Rahmen)'],
    ['Projektor', '– (kein Bild)', '550 €', '850 €'],
    ['Abschlagmatte', '200 €', '350 €', '550 €'],
    ['Software', '150 €/Jahr', '250 €/Jahr', '400 €/Jahr'],
    ['Rechner', 'vorhandenes Tablet', '600 €', '1.000 €'],
    ['Kleinteile, Montage', '100 €', '150 €', '250 €'],
    ['<strong>Summe</strong>', '<strong>ca. 1.250 € + Abo</strong>', '<strong>ca. 3.200 € + Abo</strong>', '<strong>ca. 4.900 € + Abo</strong>'],
  ],
  note: 'Preise sind Orientierungswerte und schwanken erheblich. Die Softwarekosten fallen jährlich erneut an und sind in den Summen nicht enthalten.',
})}
${callout(
  'Die Variante, die viele übersehen',
  '<p>Der sparsame Aufbau <strong>ohne Projektion</strong> – Launch Monitor, Netz, gute Matte – kostet rund ein Drittel und deckt den eigentlichen Trainingsnutzen bereits ab: Weiten kalibrieren, Treffpunkt kontrollieren, im Winter in Bewegung bleiben. Die Projektion ist Spielspaß, kein Trainingswert. Wenn das Budget knapp ist, spar an der Leinwand, nicht an der Matte.</p>',
  'money'
)}

${affNotice()}

${h2('Die Komponenten im Einzelnen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Wichtigster Posten',
      title: 'Abschlagmatte mit Dämpfung',
      forWhom: 'Der Posten, an dem am wenigsten gespart werden sollte.',
      price: 'ca. 150 – 600 €',
      specs: [
        { k: 'Aufbau', v: 'Dicke Dämpfungsschicht unter dem Kunstrasen' },
        { k: 'Größe', v: 'Beide Füße müssen darauf stehen' },
        { k: 'Einbau', v: 'Möglichst bodengleich' },
      ],
      pros: [
        'Schützt Handgelenke und Ellenbogen bei regelmäßiger Nutzung',
        'Realistischeres Gefühl beim Durchschwingen',
        'Hält deutlich länger als Billigmatten',
      ],
      cons: ['Gute Matten sind schwer und sperrig'],
      partner: 'amazon',
      url: shops.abschlagmatte,
      ctaLabel: 'Abschlagmatten ansehen',
    },
    {
      badge: 'Aufprall & Bild',
      title: 'Netz oder Impact-Leinwand',
      forWhom: 'Netz für reines Training, Leinwand für Simulation.',
      price: 'ca. 150 – 900 €',
      specs: [
        { k: 'Netz', v: 'Günstig, kein Bild, sehr robust' },
        { k: 'Leinwand', v: 'Aufprallfläche und Projektionsfläche in einem' },
        { k: 'Abstand', v: 'Mindestens 2,5 m zum Ball' },
      ],
      pros: [
        'Leinwand liefert den eigentlichen Simulator-Effekt',
        'Netz reicht für Weiten- und Treffpunkttraining völlig aus',
      ],
      cons: [
        'Billige Netze verschleißen an den Aufprallstellen schnell',
        'Leinwände brauchen einen stabilen Rahmen',
      ],
      partner: 'amazon',
      url: shops.simulatorNetz,
      ctaLabel: 'Netze & Leinwände ansehen',
    },
    {
      badge: 'Nur mit Leinwand',
      title: 'Kurzdistanz-Projektor',
      forWhom: 'Wer projizieren will, ohne im Strahlengang zu stehen.',
      price: 'ca. 400 – 900 €',
      specs: [
        { k: 'Typ', v: 'Kurz- oder Ultrakurzdistanz' },
        { k: 'Auflösung', v: 'Mindestens Full HD' },
        { k: 'Montage', v: 'Decke, außerhalb des Schwungbereichs' },
      ],
      pros: [
        'Projiziert aus geringem Abstand – kein Schattenwurf',
        'Deckenmontage hält den Schwungbereich frei',
      ],
      cons: [
        'Deutlich teurer als normale Projektoren',
        'Montage und Kabelführung sind Aufwand',
        '<strong>Reiner Spielspaß – kein Trainingswert</strong>',
      ],
      partner: 'amazon',
      url: shops.beamerKurzdistanz,
      ctaLabel: 'Kurzdistanz-Projektoren ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Sicherheit und Nebenwirkungen', 'sicherheit')}
${checklist([
  '<strong>Abpraller sind real.</strong> Ein Ball kann vom Netzrahmen oder von der Leinwandkante zurückkommen. Nichts Zerbrechliches in Reichweite, und niemand steht seitlich daneben.',
  '<strong>Lärm nicht unterschätzen.</strong> Der Aufprall auf die Leinwand ist laut. In Mehrfamilienhäusern führt das zuverlässig zu Konflikten – Ruhezeiten einplanen.',
  '<strong>Boden schützen.</strong> Unter der Matte eine zusätzliche Schutzschicht, sonst überträgt sich der Schlag auf den Estrich.',
  '<strong>Beleuchtung prüfen.</strong> Kamerabasierte Geräte reagieren empfindlich auf Licht – weder zu dunkel noch direktes Gegenlicht.',
  '<strong>Versicherung klären.</strong> Schäden durch Golfbälle in Innenräumen sind nicht automatisch abgedeckt.',
])}

${h2('Lohnt sich das?', 'lohnt')}
${table({
  head: ['Deine Situation', 'Einschätzung'],
  rows: [
    ['Handicap 54, erste Saison', '<strong>Nein.</strong> Erst spielen lernen. Das Geld in Trainerstunden und Greenfees.'],
    ['Winterpause von vier bis fünf Monaten, Handicap unter 36', 'Kann sich lohnen – Netz plus Matte plus Launch Monitor genügen'],
    ['Raum unter 3 m Deckenhöhe', '<strong>Nein.</strong> Geht schlicht nicht mit vollem Schwung.'],
    ['Du fährst über 30 Minuten zur Range', 'Rechnet sich schneller, als man denkt'],
    ['Du willst hauptsächlich Plätze spielen', 'Das ist Unterhaltung, kein Training – budgetiere ehrlich'],
  ],
})}
${callout(
  'Die Rechnung gegen die Range',
  '<p>Ein Aufbau für 3.200 Euro plus 250 Euro Software jährlich entspricht bei 4 Euro pro Ballkorb etwa <strong>800 Körben</strong> – bei zwei Körben pro Woche also rund acht Jahre Range. Der Simulator lohnt sich vor allem dann, wenn die Range weit weg ist, im Winter schließt oder wenn du sonst gar nicht trainieren würdest. Für reines „mehr Bälle schlagen“ ist er die teuerste Lösung.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/kaufberatung/golfsimulator-unter-5000.html',
  kicker: 'Kaufberatung · Technik',
  title: 'Golfsimulator unter 5.000 Euro',
  metaTitle: 'Golfsimulator unter 5.000 €: Komponenten, Platzbedarf, Kosten | Fairway54',
  description:
    'Golfsimulator selbst zusammenstellen: realistischer Platzbedarf mit Deckenhöhe und Tiefe, alle Komponenten von Launch Monitor bis Projektor, drei durchgerechnete Aufbauten von 1.250 bis 4.900 Euro und die Sicherheitsfragen.',
  lead:
    'Kein Produkt, sondern eine Anlage aus fünf bis sechs Komponenten. Der begrenzende Faktor ist nicht das Budget, sondern die Deckenhöhe.',
  meta: [
    { icon: 'clock', text: '10 Minuten Lesezeit' },
    { icon: 'alert', text: 'Platzbedarf zuerst' },
    { icon: 'wallet', text: '3 Aufbauten gerechnet' },
  ],
  toc: [
    { label: 'Zuerst der Raum', id: 'raum' },
    { label: 'Die Komponenten', id: 'komponenten' },
    { label: 'Drei Aufbauten gerechnet', id: 'aufbauten' },
    { label: 'Komponenten im Einzelnen', id: 'empfehlungen' },
    { label: 'Sicherheit', id: 'sicherheit' },
    { label: 'Lohnt sich das?', id: 'lohnt' },
  ],
  content,
  faq: [
    {
      q: 'Wie viel Platz braucht ein Golfsimulator?',
      a: '<p>Mindestens 3,00 Meter Deckenhöhe, 3,00 Meter Breite und 4,50 Meter Tiefe. Komfortabel wird es ab 3,20 × 3,50 × 5,50 Meter. Der Ball sollte mindestens 2,50 Meter Abstand zur Leinwand haben. Radar-Geräte brauchen zusätzlich rund einen Meter hinter dem Spieler.</p>',
    },
    {
      q: 'Was kostet ein Golfsimulator für zu Hause?',
      a: '<p>Ein sparsamer Aufbau ohne Projektion liegt bei rund 1.250 Euro, ein solider mit Leinwand und Projektor bei etwa 3.200 Euro, ein komfortabler bei knapp 4.900 Euro. Dazu kommen jährliche Softwarekosten von 150 bis 400 Euro, die viele bei der Planung übersehen.</p>',
    },
    {
      q: 'Woran sollte man beim Simulator nicht sparen?',
      a: '<p>An der Abschlagmatte. Dünne Matten übertragen den Aufprall direkt auf Handgelenke und Ellenbogen – bei regelmäßiger Nutzung ein echtes Verletzungsrisiko. Sparen kannst du dagegen an der Projektion: Sie ist Spielspaß, aber kein Trainingswert.</p>',
    },
    {
      q: 'Brauche ich einen speziellen Beamer?',
      a: '<p>Ja, einen Kurzdistanz- oder Ultrakurzdistanz-Projektor. Ein normaler Beamer bräuchte so viel Abstand, dass du selbst im Strahlengang stehst und deinen Schatten auf die Leinwand wirfst. Die Deckenmontage muss außerhalb des Schwungbereichs liegen.</p>',
    },
    {
      q: 'Lohnt sich ein Simulator für Anfänger?',
      a: '<p>Bei Handicap 54 in der ersten Saison selten – das Geld ist in Trainerstunden und Greenfees besser angelegt. Interessant wird es bei langer Winterpause, weiter Anfahrt zur Range oder wenn du sonst gar nicht trainieren würdest. Ein Aufbau für 3.200 Euro entspricht etwa acht Jahren Range-Nutzung bei zwei Körben pro Woche.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/launch-monitor-unter-1000.html', label: 'Launch Monitor unter 1.000 €' },
    { href: '/kaufberatung/garmin-r10-vs-rapsodo.html', label: 'Garmin R10 vs. Rapsodo MLM2PRO' },
    { href: '/ausruestung/trainingshilfen.html', label: 'Trainingshilfen für zu Hause' },
  ],
});
