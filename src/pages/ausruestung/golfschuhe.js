'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, doDont } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Golfschuhe wirken wie Zubehör und sind in Wahrheit Ausrüstung. Der Golfschwung erzeugt erhebliche
  seitliche Kräfte – wenn deine Füße dabei wegrutschen, kompensiert dein Körper das automatisch mit
  einer schlechteren Bewegung. Du merkst das nicht als Rutschen, sondern als Fehlschlag. Deshalb
  stehen Schuhe früh auf der Kaufliste, noch vor den eigenen Schlägern.
</p>

${h2('Spikes oder Spikeless?', 'spikes')}
${table({
  head: ['', 'Spikeless', 'Softspikes (wechselbar)'],
  rows: [
    ['Sohle', 'Noppen aus Gummi, fest integriert', 'Kunststoff-Spikes, austauschbar'],
    ['Halt', 'Gut bis sehr gut', 'Sehr gut, auch bei Nässe und Hanglagen'],
    ['Komfort', '<strong>Sehr hoch</strong>, wie ein Sneaker', 'Etwas härter, spürbare Spikes'],
    ['Clubhaus / Auto', '<strong>Anbehalten möglich</strong>', 'Ausziehen üblich'],
    ['Haltbarkeit Sohle', '1–3 Saisons, dann nutzen die Noppen ab', 'Länger – Spikes einzeln tauschbar (ca. 15 €)'],
    ['Preis', '60–180 €', '80–220 €'],
    ['Für Anfänger', '<strong>Empfehlung</strong>', 'Ab regelmäßigem Spiel bei jedem Wetter'],
  ],
})}
${callout(
  'Die klare Empfehlung für den Start',
  '<p><strong>Spikeless.</strong> Du kannst damit von der Range aufs Grün und ins Clubhaus, ohne umzuziehen, und sie fühlen sich auf 18 Löchern angenehmer an. Erst wenn du regelmäßig bei Nässe oder auf hügeligen Plätzen spielst, werden Softspikes zum echten Vorteil.</p>',
  'tip'
)}

${h2('Wasserdicht: worauf es ankommt', 'wasserdicht')}
<p>
  In Deutschland ist Nässe kein Ausnahmefall, sondern die Regel – morgens liegt fast immer Tau auf dem
  Gras. Nasse Füße auf Loch 4 machen die restlichen vierzehn Löcher zur Qual. Deshalb ist Wasserdichtigkeit
  das Kriterium, an dem du am wenigsten sparen solltest.
</p>
${table({
  head: ['Bezeichnung', 'Bedeutung', 'Taugt für'],
  rows: [
    ['<strong>Wasserdicht mit Garantie</strong>', 'Hersteller garantiert 1–2 Jahre Dichtigkeit', 'Ganzjähriges Spiel, Herbst und Frühjahr'],
    ['Wasserdichte Membran', 'Membran verbaut, aber ohne Garantiezusage', 'Normale Bedingungen, morgendlicher Tau'],
    ['Wasserabweisend', 'Imprägnierte Oberfläche, hält kurz', 'Trockene Sommerrunden'],
    ['Ohne Angabe', 'Nicht wasserdicht', 'Nur Range und Hochsommer'],
  ],
  note: 'Eine Wasserdichtigkeits-Garantie ist ein starkes Signal: Hersteller geben sie nur, wenn die Konstruktion es hergibt.',
})}

${h2('Passform – der wichtigste Punkt', 'passform')}
<p>
  Auf 18 Löchern gehst du sechs bis acht Kilometer, oft auf unebenem Gelände. Schuhe, die im Laden nach
  fünf Minuten „gerade so“ passen, werden auf Loch 12 zum Problem.
</p>
${checklist([
  '<strong>Probiere nachmittags.</strong> Füße sind abends bis zu einer halben Größe größer als morgens.',
  '<strong>Mit Golfsocken anprobieren</strong>, nicht mit dünnen Businesssocken.',
  '<strong>Eine Daumenbreite Platz</strong> vor der längsten Zehe – beim Bergabgehen rutscht der Fuß nach vorn.',
  '<strong>Die Ferse darf nicht wandern.</strong> Bewegt sie sich beim Gehen, bekommst du Blasen.',
  '<strong>Seitlicher Halt zählt.</strong> Steh im Schuh in Ansprechposition und mach eine Schwungbewegung: Der Fuß darf nicht im Schuh kippen.',
  '<strong>Weite beachten.</strong> Viele Hersteller bieten Wide-Varianten – bei breiten Füßen ein Muss.',
])}
${callout(
  'Ein Fehler mit Folgen',
  '<p>Golfschuhe eine halbe Nummer zu klein zu kaufen, weil sie sich „ausweiten“. Moderne Golfschuhe mit Membran weiten sich kaum – die Membran gibt nicht nach. Was du im Laden spürst, spürst du nach fünfzig Runden immer noch.</p>',
  'warn'
)}

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Für den Einstieg',
      title: 'Spikeless, wasserabweisend',
      forWhom: 'Erste Saison, überwiegend Sommer- und Schönwetterrunden.',
      price: 'ca. 60 – 110 €',
      specs: [
        { k: 'Sohle', v: 'Gummi-Noppen, spikeless' },
        { k: 'Nässeschutz', v: 'Wasserabweisend bis wasserdicht' },
        { k: 'Einsatz', v: 'Range, Platz, Clubhaus' },
      ],
      pros: [
        'Bequem wie ein Sneaker, sofort einlaufbar',
        'Ein Schuh für Range, Platz und Clubhaus',
        'Günstigster sinnvoller Einstieg',
      ],
      cons: ['Bei starkem Regen und in Hanglagen weniger Grip', 'Noppen nutzen sich nach 1–3 Saisons ab'],
      partner: 'amazon',
      url: shops.schuheSpikeless,
      ctaLabel: 'Spikeless-Modelle ansehen',
    },
    {
      badge: 'Empfehlung',
      title: 'Wasserdicht mit Garantie',
      forWhom: 'Wer von März bis Oktober spielt – also fast jeder, der dabeibleibt.',
      price: 'ca. 110 – 180 €',
      specs: [
        { k: 'Nässeschutz', v: 'Membran mit Herstellergarantie' },
        { k: 'Sohle', v: 'Spikeless oder Softspikes' },
        { k: 'Gewicht', v: 'Unter 400 g pro Schuh ist angenehm' },
      ],
      pros: [
        'Morgens auf taunassem Gras bleiben die Füße trocken',
        'Deutlich längere Lebensdauer als Einstiegsmodelle',
        'Garantie gibt dir im Zweifel ein Umtauschrecht',
      ],
      cons: ['Membran macht den Schuh im Hochsommer wärmer', 'Höherer Preis'],
      partner: 'amazon',
      url: shops.schuheWasserdicht,
      ctaLabel: 'Wasserdichte Modelle ansehen',
      note: 'Zwei Paar im Wechsel halten deutlich länger als ein Paar doppelt so oft getragen – Leder und Membran brauchen 24 Stunden zum Durchtrocknen.',
    },
  ],
  { columns: 2 }
)}

${h2('Pflege: so halten sie doppelt so lange', 'pflege')}
${doDont({
  doTitle: 'Das verlängert die Lebensdauer',
  doItems: [
    'Nach jeder Runde Gras und Erde abbürsten, solange es noch feucht ist.',
    'Bei Nässe mit Zeitungspapier ausstopfen und bei Raumtemperatur trocknen.',
    'Schuhspanner oder wenigstens Papier gegen Verformung nutzen.',
    'Lederschuhe zweimal pro Saison imprägnieren.',
    'Bei Softspikes: Spikes tauschen, sobald die Kanten rund sind (ca. jede zweite Saison).',
  ],
  dontTitle: 'Das ruiniert sie',
  dontItems: [
    'Auf der Heizung oder mit dem Föhn trocknen – die Membran verklebt und das Leder wird brüchig.',
    'In der Waschmaschine waschen.',
    'Nass im Kofferraum oder im Bag liegen lassen.',
    'Auf Asphalt oder Beton laufen – Noppen und Spikes verschleißen um ein Vielfaches schneller.',
  ],
})}
`;

module.exports = article({
  href: '/ausruestung/golfschuhe.html',
  kicker: 'Ausrüstung · Schuhe',
  title: 'Golfschuhe für Anfänger',
  metaTitle: 'Golfschuhe für Anfänger: Spikes oder Spikeless? Kaufberatung | Fairway54',
  description:
    'Golfschuhe richtig auswählen: Spikeless oder Softspikes im Vergleich, was Wasserdichtigkeit wirklich bedeutet, die sechs Punkte für die richtige Passform und wie du die Lebensdauer verdoppelst.',
  lead:
    'Warum Schuhe vor den eigenen Schlägern kommen, wieso Spikeless für Anfänger die richtige Wahl ist – und die sechs Punkte, die über die Passform entscheiden.',
  meta: [
    { icon: 'clock', text: '7 Minuten Lesezeit' },
    { icon: 'shield', text: 'Mit Pflegeanleitung' },
  ],
  toc: [
    { label: 'Spikes oder Spikeless?', id: 'spikes' },
    { label: 'Wasserdicht: worauf es ankommt', id: 'wasserdicht' },
    { label: 'Passform – der wichtigste Punkt', id: 'passform' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Pflege', id: 'pflege' },
  ],
  content,
  faq: [
    {
      q: 'Kann ich mit Turnschuhen Golf spielen?',
      a: '<p>Auf der Driving Range ja. Auf dem Platz ist es aus zwei Gründen schlecht: Du rutschst bei der Schwungbewegung weg und kompensierst das unbewusst mit einer schlechteren Bewegung, und viele Clubs verlangen ausdrücklich Golfschuhe. Ein Einstiegsmodell kostet ab etwa 60 Euro.</p>',
    },
    {
      q: 'Spikeless oder Softspikes für Anfänger?',
      a: '<p>Spikeless. Sie sind bequemer, lassen sich im Clubhaus anbehalten und bieten für normale Bedingungen ausreichend Halt. Softspikes lohnen sich, wenn du regelmäßig bei Nässe oder auf hügeligen Plätzen spielst.</p>',
    },
    {
      q: 'Wie lange halten Golfschuhe?',
      a: '<p>Einstiegsmodelle etwa ein bis zwei Saisons bei regelmäßigem Spiel, gute Schuhe drei bis fünf. Der Verschleiß trifft zuerst die Noppen bzw. Spikes und danach die Wasserdichtigkeit. Zwei Paar im Wechsel halten zusammen deutlich länger als ein Paar doppelt so oft getragen.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/kleidung-dresscode.html', label: 'Kleidung & Dresscode' },
    { href: '/ausruestung/erstausruestung-checkliste.html', label: 'Erstausrüstung: Die Checkliste' },
  ],
});
