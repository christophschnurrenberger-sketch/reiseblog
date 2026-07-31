'use strict';

const article = require('../_article');
const {
  h2, h3, callout, table, checklist, stats, pickGrid, affNotice, doDont,
} = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Golfläden verkaufen dir gern ein Rundum-sorglos-Paket. Tatsächlich brauchst du für deine ersten
  Monate elf Dinge – und drei davon leihst du dir besser, statt sie zu kaufen. Diese Checkliste trennt
  Pflicht, sinnvoll und überflüssig, und sie tut es nach Budget gestaffelt: sparsam, solide, komfortabel.
</p>

${stats([
  { value: '4', label: 'echte Pflichtteile', note: 'Alles andere ist Komfort oder kann warten.' },
  { value: '250 €', label: 'Minimum sinnvoll', note: 'Gebrauchter Halbsatz, Handschuh, Bälle, Schuhe.' },
  { value: '0 €', label: 'für Schläger', note: 'solange du in der Platzreife-Ausbildung bist – Leihmaterial ist meist inklusive.' },
])}

${callout(
  'Die wichtigste Regel',
  '<p>Kaufe nichts, bevor du die Platzreife hast. In der Ausbildung sind Leihschläger fast immer enthalten, und erst danach weißt du, wie du schwingst – und damit, welcher Schaftflex und welche Länge zu dir passen. Wer vorher kauft, kauft zweimal.</p>',
  'warn'
)}

${h2('Die Checkliste im Überblick', 'uebersicht')}
${table({
  head: ['Position', 'Wann?', 'Sparsam', 'Solide', 'Komfortabel'],
  rows: [
    ['<strong>Handschuh</strong>', 'sofort', '15 €', '22 €', '30 €'],
    ['<strong>Schuhe</strong>', 'ab 2. Stunde', '60 €', '110 €', '180 €'],
    ['<strong>Bälle</strong>', 'ab Platzstart', '20 € (Lakeballs)', '35 €', '55 €'],
    ['<strong>Tees, Pitchgabel, Marker</strong>', 'ab Platzstart', '10 €', '18 €', '30 €'],
    ['Schläger (Halbsatz)', 'nach Platzreife', '180 € gebraucht', '450 € Komplettset', '1.100 € einzeln'],
    ['Bag', 'mit den Schlägern', '30 € gebraucht', '110 € Standbag', '220 €'],
    ['Trolley', 'ab 18-Loch-Runden', '0 € (tragen)', '120 € 3-Rad', '400 € elektrisch'],
    ['Polo / Oberteil', 'ab Platzstart', '25 €', '55 €', '90 €'],
    ['Golfhose', 'ab Platzstart', '35 €', '70 €', '120 €'],
    ['Regenjacke', 'ab 2. Monat', '45 €', '110 €', '250 €'],
    ['Entfernungsmesser', 'optional, später', '0 € (App)', '110 €', '350 €'],
    ['<strong>Summe realistisch</strong>', '', '<strong>ca. 420 €</strong>', '<strong>ca. 1.000 €</strong>', '<strong>ca. 2.250 €</strong>'],
  ],
  note: 'Die Summen setzen voraus, dass du alles auf einmal kaufst. Praktisch verteilt sich das über drei bis sechs Monate.',
})}

${h2('Die vier echten Pflichtteile', 'pflicht')}
<p>
  Ohne diese vier kommst du nicht sinnvoll auf den Platz. Alles andere lässt sich verschieben, leihen
  oder improvisieren.
</p>

${h3('1. Golfhandschuh', 'handschuh')}
<p>
  Der einzige Ausrüstungsgegenstand, den du wirklich von Anfang an selbst besitzen solltest – aus
  Hygienegründen und weil die Passform entscheidend ist. Getragen wird er an der <strong>Führungshand</strong>:
  Rechtshänder tragen ihn links, Linkshänder rechts.
</p>
${checklist([
  'Er muss <strong>eng</strong> sitzen, fast wie eine zweite Haut. Ein zu weiter Handschuh verrutscht und erzeugt Blasen.',
  'Cabretta-Leder bietet das beste Gefühl, hält aber bei Nässe schlechter. Synthetik ist robuster und günstiger.',
  'Kaufe zwei: Einer trocknet, während der andere im Einsatz ist. Ein feuchter Handschuh ist der häufigste Grund für Blasen.',
  'Lebensdauer: 15 bis 25 Runden, dann wird das Leder glatt und rutschig.',
])}

${h3('2. Golfschuhe', 'schuhe')}
<p>
  Der Golfschwung erzeugt seitliche Kräfte. In Turnschuhen rutschst du weg – und du korrigierst diesen
  Rutsch unbewusst durch eine schlechtere Bewegung. Das ist der Grund, warum Schuhe früh auf der Liste
  stehen und nicht erst irgendwann.
</p>
<p>
  Für Anfänger sind <strong>Spikeless-Modelle</strong> die richtige Wahl: Sie sehen aus wie Sneaker, sind
  auf der Range wie auf dem Platz tragbar und können auch im Clubhaus anbehalten werden. Details unter
  <a href="/ausruestung/golfschuhe.html">Golfschuhe</a>.
</p>

${h3('3. Bälle – aber die richtigen', 'baelle')}
<p>
  Im ersten Jahr verlierst du realistisch 100 bis 200 Bälle. Mit Premium-Tourbällen zu je 4 Euro wären
  das 400 bis 800 Euro – für Bälle, deren Vorteile du bei Handicap 54 gar nicht abrufen kannst.
  <strong>Lakeballs</strong> (aufbereitete Bälle aus Wasserhindernissen) kosten rund 50 Cent pro Stück und
  spielen sich für dich identisch.
</p>

${h3('4. Kleinteile: Tees, Pitchgabel, Marker', 'kleinteile')}
<p>
  Zusammen unter 15 Euro, aber ohne sie fällst du unangenehm auf. Die Pitchgabel ist dabei keine Kür,
  sondern Etikette-Pflicht: Wer sein Einschlagloch auf dem Grün nicht repariert, gilt sofort als
  rücksichtslos.
</p>
${checklist([
  'Holztees in 70 mm (für Eisen und Hölzer) und 83 mm (für den Driver) – 50 Stück kosten ca. 6 €.',
  'Pitchgabel, am besten mit integriertem Ballmarker – ca. 5 €.',
  'Ein Ballmarker (jede flache Münze tut es).',
  'Ein Handtuch mit Karabiner am Bag – für Schlägerköpfe und Hände.',
])}

${affNotice()}

${h2('Empfehlungen nach Budget', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Sparsam',
      title: 'Der Leihstart',
      forWhom: 'Für die Platzreife-Ausbildung und die ersten Wochen danach.',
      price: 'ca. 120 – 250 €',
      specs: [
        { k: 'Schläger', v: 'Leihmaterial der Golfschule' },
        { k: 'Schuhe', v: 'Spikeless, Einstiegsmodell' },
        { k: 'Bälle', v: 'Lakeballs, 50 Stück' },
        { k: 'Bag', v: 'noch nicht nötig' },
      ],
      pros: [
        'Kein Fehlkauf möglich, weil du dich auf nichts festlegst',
        'Du lernst verschiedene Schlägertypen kennen',
        'Volle Flexibilität für die spätere Kaufentscheidung',
      ],
      cons: ['Leihschläger passen selten perfekt', 'Auf Dauer unpraktisch für spontane Runden'],
      partner: 'amazon',
      url: shops.schuheSpikeless,
      ctaLabel: 'Spikeless-Schuhe ansehen',
    },
    {
      badge: 'Empfehlung',
      title: 'Der solide Halbsatz',
      forWhom: 'Nach bestandener Platzreife, für die erste eigene Saison.',
      price: 'ca. 450 – 900 €',
      specs: [
        { k: 'Schläger', v: 'Komplettset 8–11 Teile oder gebrauchter Halbsatz' },
        { k: 'Schaft', v: 'Graphit, Flex R (bzw. A/L bei ruhigem Tempo)' },
        { k: 'Bag', v: 'Standbag, unter 2,5 kg' },
        { k: 'Schuhe', v: 'Spikeless, wasserabweisend' },
      ],
      pros: [
        'Deckt jede Situation ab, die du als Anfänger spielst',
        'Aufeinander abgestimmte Längen und Lofts',
        'Leichtes Bag lässt sich noch tragen – spart den Trolley',
      ],
      cons: [
        'Set-Putter passt selten wirklich – häufig der erste Nachkauf',
        'Ab Handicap 30 wird das Set zum limitierenden Faktor',
      ],
      partner: 'amazon',
      url: shops.komplettsetHerren,
      ctaLabel: 'Komplettsets ansehen',
      note: 'Damenmodelle und Linkshänder-Sets sind separat gelistet – auf die Kennzeichnung „LH“ achten.',
    },
    {
      badge: 'Komfortabel',
      title: 'Einzelschläger mit Fitting',
      forWhom: 'Wer sicher dabeibleibt und einmal richtig kaufen will.',
      price: 'ca. 1.100 – 2.200 €',
      specs: [
        { k: 'Vorab', v: 'Fitting-Termin, 60–120 € (oft verrechnet)' },
        { k: 'Schläger', v: 'Hybrid 4, Holz 5, Eisen 6–PW, Wedges 52°/56°, Putter' },
        { k: 'Bag', v: 'Cartbag + 3-Rad-Trolley' },
        { k: 'Extras', v: 'Entfernungsmesser, Regenausrüstung' },
      ],
      pros: [
        'Länge, Lie-Winkel und Flex passen exakt',
        'Wedges und Putter in Qualität, die dich Jahre begleitet',
        'Kein Nachkauf nötig, wenn dein Handicap fällt',
      ],
      cons: [
        'Deutlich teurer, ohne dass du im ersten Jahr besser spielst',
        'Fitting ist bei sehr instabilem Schwung nur begrenzt aussagekräftig',
      ],
      partner: 'amazon',
      url: shops.eisensatz,
      ctaLabel: 'Eisensätze ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Was du dir sparen kannst', 'ueberfluessig')}
${doDont({
  doTitle: 'Investiere hier',
  doItems: [
    '<strong>Putter.</strong> Du benutzt ihn auf 30 bis 40 Prozent aller Schläge. Er muss dir liegen, nicht teuer sein.',
    '<strong>Sand Wedge.</strong> Der Schläger, mit dem du die meisten Schläge sparst – und der aus schlechten Lagen rettet.',
    '<strong>Schuhe.</strong> Rutschen ruiniert deine Bewegung und lässt sich mit Technik nicht kompensieren.',
    '<strong>Ein zweiter Handschuh.</strong> Kostet 20 Euro, verhindert Blasen zuverlässig.',
  ],
  dontTitle: 'Spar dir das (vorerst)',
  dontItems: [
    '<strong>Driver.</strong> Der schwierigste Schläger im Bag. Als Anfänger schlägst du mit Holz 5 weiter, weil du ihn triffst.',
    '<strong>Voller 14er-Satz.</strong> Du wirst sechs davon nie benutzen – aber alle mitschleppen.',
    '<strong>Premium-Tourbälle.</strong> Ihre Vorteile setzen Schlägerkopfgeschwindigkeiten voraus, die du noch nicht hast.',
    '<strong>Elektrotrolley.</strong> 400 bis 1.200 Euro, bevor klar ist, ob du 18 Löcher regelmäßig spielst.',
    '<strong>Entfernungsmesser.</strong> Als Anfänger ist deine Streuung größer als jede Messungenauigkeit. Eine Gratis-App genügt.',
  ],
})}
${callout(
  'Der teuerste Anfängerfehler',
  '<p>Ein komplettes 14er-Markenset im ersten Monat zu kaufen, weil es 40 Prozent reduziert war. Du zahlst für sechs Schläger, die du nie benutzt, bekommst einen Schaftflex, der zu deinem damaligen Schwung passte, und verkaufst das Ganze zwei Jahre später mit 60 Prozent Verlust. Ein Halbsatz kostet ein Drittel und spielt sich für dich identisch.</p>',
  'money'
)}

${h2('Die Reihenfolge des Kaufens', 'reihenfolge')}
${checklist([
  '<strong>Woche 1:</strong> Handschuh. Sonst nichts.',
  '<strong>Woche 2–3:</strong> Schuhe, sobald klar ist, dass du dabeibleibst.',
  '<strong>Nach der Platzreife:</strong> Schläger und Bag – jetzt weißt du, was zu dir passt.',
  '<strong>Mit der ersten Platzrunde:</strong> Bälle, Tees, Pitchgabel, Handtuch.',
  '<strong>Vor der ersten nassen Runde:</strong> Regenjacke. In Deutschland kommt sie schneller als gedacht.',
  '<strong>Ab Handicap 40:</strong> Ein Putter, der wirklich passt – der erste sinnvolle Nachkauf.',
  '<strong>Ab Handicap 30:</strong> Alles Weitere. Vorher bringt es nichts.',
])}
`;

module.exports = article({
  href: '/ausruestung/erstausruestung-checkliste.html',
  kicker: 'Ausrüstung · Grundlagen',
  title: 'Erstausrüstung: Die Checkliste',
  metaTitle: 'Golf Erstausrüstung für Anfänger: Checkliste & Kosten 2026 | Fairway54',
  description:
    'Was Golfanfänger wirklich brauchen: 11 Positionen, getrennt in Pflicht, sinnvoll und überflüssig – mit Preisen für drei Budgetstufen, Kaufreihenfolge und den Dingen, die du dir sparen kannst.',
  lead:
    'Elf Positionen, drei Budgetstufen, eine klare Reihenfolge – und die fünf Anschaffungen, die du dir als Anfänger getrost sparen kannst.',
  meta: [
    { icon: 'clock', text: '10 Minuten Lesezeit' },
    { icon: 'wallet', text: 'Ab 420 € komplett' },
    { icon: 'check', text: 'Mit Kaufreihenfolge' },
  ],
  toc: [
    { label: 'Die Checkliste im Überblick', id: 'uebersicht' },
    { label: 'Die vier echten Pflichtteile', id: 'pflicht' },
    { label: 'Empfehlungen nach Budget', id: 'empfehlungen' },
    { label: 'Was du dir sparen kannst', id: 'ueberfluessig' },
    { label: 'Die Reihenfolge des Kaufens', id: 'reihenfolge' },
  ],
  content,
  faq: [
    {
      q: 'Was brauche ich als Allererstes?',
      a: '<p>Einen Golfhandschuh. Er kostet 15 bis 25 Euro, ist aus Hygienegründen persönlich und beeinflusst deinen Griff spürbar. Alles andere – Schläger, Bälle, Bag – ist in der Platzreife-Ausbildung meist gestellt.</p>',
    },
    {
      q: 'Reicht ein Komplettset für Anfänger?',
      a: '<p>Ja, für die ersten ein bis zwei Jahre absolut. Wichtig ist nur, dass Schaftflex und Länge zu dir passen – die Marke ist zweitrangig. Der Set-Putter ist erfahrungsgemäß das schwächste Teil und häufig der erste sinnvolle Nachkauf. Details unter <a href="/ausruestung/komplettsets.html">Komplettsets im Vergleich</a>.</p>',
    },
    {
      q: 'Kann ich mit Turnschuhen spielen?',
      a: '<p>Auf der Driving Range ja, auf dem Platz solltest du es nicht. Der Golfschwung erzeugt seitliche Kräfte; wenn du wegrutschst, korrigierst du das unbewusst mit einer schlechteren Bewegung. Manche Clubs verlangen zudem ausdrücklich Golfschuhe. Ein Einstiegsmodell kostet ab etwa 60 Euro.</p>',
    },
    {
      q: 'Brauche ich einen Trolley?',
      a: '<p>Nicht sofort. Solange du 9-Loch-Runden spielst und dein Bag unter 2,5 Kilogramm wiegt, reicht ein Standbag zum Tragen. Ab regelmäßigen 18-Loch-Runden – oder bei Rücken- und Schulterproblemen – wird ein 3-Rad-Trolley ab etwa 120 Euro schnell zur besten Investition der Saison.</p>',
    },
    {
      q: 'Lohnt sich ein Fitting für Anfänger?',
      a: '<p>Bedingt. Ein Fitting misst deinen aktuellen Schwung – und der verändert sich in den ersten zwölf Monaten stark. Sinnvoll ist es bei sehr großer oder sehr kleiner Körpergröße, weil Standardlängen dann objektiv nicht passen. Ansonsten lohnt es sich eher ab Handicap 30.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/golfschlaeger-anfaenger.html', label: 'Golfschläger für Anfänger' },
    { href: '/ausruestung/gebraucht-kaufen.html', label: 'Gebraucht kaufen ohne Reinfall' },
    { href: '/tools/schlaeger-finder.html', label: 'Schläger-Finder: Empfehlung in 7 Fragen' },
    { href: '/einstieg/was-kostet-golf.html', label: 'Was Golf wirklich kostet' },
  ],
});
