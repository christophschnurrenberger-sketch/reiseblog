'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, steps, stats } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Der Putter ist der Schläger, den du auf einer Runde am häufigsten benutzt – bei Handicap 54 sind
  das 36 bis 45 von rund 126 Schlägen. Und er ist der einzige, bei dem Gefühl mehr zählt als jede
  Spezifikation. Deshalb ist er auch der einzige, den du unbedingt vor dem Kauf ausprobieren
  solltest.
</p>

${stats([
  { value: '40 %', label: 'deiner Schläge', note: 'entfallen bei Anfängern auf den Putter.' },
  { value: '13', label: 'Schläge Potenzial', note: 'zwischen 45 und 32 Putts pro Runde.' },
  { value: '50–250 €', label: 'sinnvoller Rahmen', note: 'Darüber zahlst du für Optik, nicht für Ergebnis.' },
])}

${callout(
  'Der wichtigste Satz zum Putterkauf',
  '<p>Ein Putter, der dir liegt, ist besser als ein teurer Putter. Geh mit drei Modellen aufs Übungsgrün und putte je zwanzig Bälle aus vier Metern. Der, mit dem du am wenigsten nachdenkst, ist deiner. Das klingt unwissenschaftlich – ist aber beim Putten der belastbarste Test.</p>',
  'tip'
)}

${h2('Blade oder Mallet?', 'form')}
${table({
  head: ['', 'Blade', 'Mallet'],
  rows: [
    ['Form', 'Schmal, klassisch', 'Groß, halbrund oder eckig'],
    ['Trägheitsmoment', 'Niedriger', '<strong>Hoch</strong> – verzeiht Treffer außerhalb der Mitte'],
    ['Ausrichtungshilfe', 'Meist nur eine kurze Linie', '<strong>Große, deutliche Linien</strong>'],
    ['Passt zu', 'Bogenförmiger Puttbewegung', 'Gerader Puttbewegung'],
    ['Rückmeldung', 'Feiner', 'Gedämpfter'],
    ['Für Anfänger', 'Möglich', '<strong>Empfehlung</strong>'],
  ],
})}
<p>
  Für Anfänger spricht zweierlei für den Mallet: Er verzeiht Treffer außerhalb der Mitte besser,
  und – wichtiger – er hilft beim Zielen. Der häufigste Putt-Fehler ist nicht die falsche
  Schlagstärke, sondern falsches Ausrichten, und das merkt man selbst nicht.
</p>

${h3('Welche Bewegung hast du?', 'bewegung')}
<p>
  Es gibt zwei Grundtypen der Putt-Bewegung, und der Putter sollte dazu passen:
</p>
${table({
  head: ['Bewegung', 'Erkennbar an', 'Passender Putter', 'Fachbegriff'],
  rows: [
    [
      'Gerade zurück, gerade durch',
      'Der Putterkopf bleibt auf der Ziellinie',
      'Mallet mit Schaft in der Mitte',
      '<strong>Face Balanced</strong>',
    ],
    [
      'Leichter Bogen',
      'Der Kopf öffnet und schließt sich leicht',
      'Blade oder Mallet mit Hals-Versatz',
      '<strong>Toe Hang</strong>',
    ],
  ],
  note: 'Test: Lege den Putter waagerecht auf deinen ausgestreckten Zeigefinger. Zeigt die Schlagfläche nach oben, ist er Face Balanced. Kippt die Spitze nach unten, hat er Toe Hang.',
})}

${h2('Die Länge – häufigster Fehlkauf', 'laenge')}
<p>
  Beim Putten müssen deine Augen <strong>über dem Ball oder minimal innerhalb</strong> stehen.
  Ist der Putter zu lang, stehst du zu weit weg und siehst die Linie schräg – du puttest dann
  systematisch daneben, ohne es zu merken.
</p>
${table({
  head: ['Körpergröße', 'Putterlänge', 'Hinweis'],
  rows: [
    ['unter 165 cm', '32"', 'Im Handel selten – gezielt suchen'],
    ['165–175 cm', '33"', ''],
    ['175–185 cm', '34"', 'Die Standardlänge im Handel'],
    ['über 185 cm', '35"', ''],
  ],
  note: 'Standardputter sind fast immer 34 Zoll lang. Wer deutlich kleiner ist, kauft damit systematisch falsch – Kürzen kostet beim Pro etwa 20 bis 30 Euro.',
})}
${callout(
  'Der Fallentest',
  '<p>Nimm deine normale Putt-Position ein und lass einen Ball von deinem führenden Auge fallen. Er sollte auf dem Ball landen oder minimal innerhalb davon. Landet er deutlich außerhalb, ist der Putter zu lang oder du stehst zu weit weg.</p>',
  'tip'
)}

${h2('Griffstärke und Gewicht', 'griff')}
${checklist([
  '<strong>Dicke Griffe</strong> (Oversize, Jumbo) reduzieren unbewusste Handgelenksbewegung. Für Anfänger, die zum „Schubsen“ neigen, oft eine spürbare Verbesserung – und mit 25 bis 40 Euro der günstigste Umbau überhaupt.',
  '<strong>Schwerere Köpfe</strong> (ab etwa 350 g) laufen ruhiger und helfen bei nervösen Händen.',
  '<strong>Einsatz aus weichem Kunststoff</strong> („Insert“) dämpft und fühlt sich weicher an – Geschmackssache, kein Leistungsmerkmal.',
  '<strong>Counterbalance</strong> (Gewicht im Griffende) beruhigt die Bewegung zusätzlich.',
])}

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Empfehlung',
      title: 'Mallet-Putter mit klarer Ziellinie',
      forWhom: 'Der Standardfall für Handicap 54 bis 36.',
      price: 'ca. 80 – 200 €',
      specs: [
        { k: 'Form', v: 'Mallet, Face Balanced' },
        { k: 'Länge', v: 'Nach Körpergröße (siehe Tabelle)' },
        { k: 'Kopfgewicht', v: '340–370 g' },
        { k: 'Merkmal', v: 'Deutliche Ausrichtungslinie auf der Oberseite' },
      ],
      pros: [
        'Hohes Trägheitsmoment – verzeiht außermittige Treffer',
        'Die Ausrichtungshilfe behebt den häufigsten Putt-Fehler',
        'Ruhiger Lauf durch das höhere Kopfgewicht',
      ],
      cons: [
        'Passt weniger gut zu einer stark bogenförmigen Bewegung',
        'Optisch für manche gewöhnungsbedürftig',
      ],
      partner: 'amazon',
      url: shops.putterMallet,
      ctaLabel: 'Mallet-Putter ansehen',
    },
    {
      badge: 'Bei Bogenbewegung',
      title: 'Blade-Putter mit Toe Hang',
      forWhom: 'Wenn sich der Putterkopf bei dir natürlich öffnet und schließt.',
      price: 'ca. 60 – 180 €',
      specs: [
        { k: 'Form', v: 'Blade, Toe Hang' },
        { k: 'Länge', v: 'Nach Körpergröße' },
        { k: 'Kopfgewicht', v: '330–350 g' },
      ],
      pros: [
        'Feinere Rückmeldung über den Treffpunkt',
        'Passt zur natürlichen Bogenbewegung vieler Spieler',
        'Sehr großes Gebrauchtangebot',
      ],
      cons: [
        'Verzeiht außermittige Treffer schlechter',
        'Kleinere Ausrichtungshilfe',
      ],
      partner: 'amazon',
      url: shops.putterBlade,
      ctaLabel: 'Blade-Putter ansehen',
    },
    {
      badge: 'Günstigster Hebel',
      title: 'Dicker Puttergriff nachrüsten',
      forWhom: 'Wer schon einen Putter hat, dem die Ruhe fehlt.',
      price: 'ca. 25 – 45 €',
      specs: [
        { k: 'Typ', v: 'Oversize oder Jumbo' },
        { k: 'Montage', v: 'Beim Pro, ca. 10 € Aufpreis' },
        { k: 'Wirkung', v: 'Weniger Handgelenkseinsatz' },
      ],
      pros: [
        'Verändert das Puttgefühl mehr als ein neuer Putter derselben Klasse',
        'Mit Abstand günstigste Verbesserung',
        'Jederzeit rückgängig zu machen',
      ],
      cons: ['Wer sehr gefühlvoll puttet, empfindet dicke Griffe als taub'],
      partner: 'amazon',
      url: shops.putter,
      ctaLabel: 'Putter & Griffe ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('So testest du einen Putter richtig', 'testen')}
${steps([
  {
    title: 'Drei Modelle, nicht zehn',
    meta: 'Auswahl eingrenzen',
    text: 'Nimm einen Mallet, einen Blade und ein drittes Modell nach Sympathie. Mehr Auswahl macht die Entscheidung nur schwerer, nicht besser.',
  },
  {
    title: 'Zwanzig Putts aus vier Metern',
    meta: 'Der Kernbereich',
    text: 'Nicht aus einem Meter – da fällt alles. Nicht aus zwölf – da fällt fast nichts. Vier Meter ist die Distanz, auf der sich Unterschiede zeigen.',
  },
  {
    title: 'Auf die Ausrichtung achten, nicht auf die Treffer',
    meta: 'Der eigentliche Test',
    text: 'Lass jemanden von hinten prüfen, ob der Putter beim Ansprechen tatsächlich zum Ziel zeigt. Bei welchem Modell stimmt das ohne Nachjustieren? Das ist deiner.',
  },
  {
    title: 'Zehn lange Putts über zwölf Meter',
    meta: 'Distanzgefühl',
    text: 'Ziel ist nicht das Loch, sondern eine Zone von einem Meter. Mit welchem Modell landest du am häufigsten darin?',
  },
])}
${callout(
  'Der ehrlichste Hinweis',
  '<p>Ein neuer Putter ersetzt kein Puttingtraining. Zehn Minuten täglich auf einer Puttingmatte für 25 bis 90 Euro senken deine Putt-Zahl zuverlässiger als jeder Modellwechsel – und zwar deutlich. Wenn du zwischen neuem Putter und Puttingmatte wählen musst, nimm die Matte.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/kaufberatung/putter-anfaenger.html',
  kicker: 'Kaufberatung · Schläger',
  title: 'Welcher Putter für Anfänger?',
  metaTitle: 'Putter für Anfänger: Blade oder Mallet? Kaufberatung | Fairway54',
  description:
    'Den richtigen Putter für Anfänger finden: Blade gegen Mallet, Face Balanced oder Toe Hang, die richtige Länge nach Körpergröße, Griffstärke und eine Anleitung zum Testen auf dem Übungsgrün.',
  lead:
    'Rund 40 Prozent deiner Schläge – und der einzige Schläger, bei dem Gefühl mehr zählt als jede Spezifikation.',
  meta: [
    { icon: 'clock', text: '7 Minuten Lesezeit' },
    { icon: 'target', text: 'Mit Testanleitung' },
    { icon: 'wallet', text: '50–250 €' },
  ],
  toc: [
    { label: 'Blade oder Mallet?', id: 'form' },
    { label: 'Die richtige Länge', id: 'laenge' },
    { label: 'Griffstärke und Gewicht', id: 'griff' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'So testest du richtig', id: 'testen' },
  ],
  content,
  faq: [
    {
      q: 'Blade oder Mallet für Anfänger?',
      a: '<p>In den meisten Fällen Mallet. Er hat ein höheres Trägheitsmoment, verzeiht also Treffer außerhalb der Mitte besser, und bietet deutlich größere Ausrichtungshilfen. Der häufigste Putt-Fehler ist falsches Zielen – und genau da hilft der Mallet.</p>',
    },
    {
      q: 'Wie lang sollte ein Putter sein?',
      a: '<p>34 Zoll bei 175 bis 185 cm Körpergröße, 33 Zoll bei 165 bis 175 cm, 32 Zoll darunter, 35 Zoll darüber. Da Standardputter fast immer 34 Zoll haben, kaufen kleinere Spieler systematisch zu lang – Kürzen kostet beim Pro etwa 20 bis 30 Euro.</p>',
    },
    {
      q: 'Was kostet ein guter Anfänger-Putter?',
      a: '<p>80 bis 200 Euro. Darüber zahlst du überwiegend für Optik und Markenname, nicht für Ergebnis. Putter sind zudem praktisch unverwüstlich, weshalb sich der Gebrauchtkauf hier besonders lohnt.</p>',
    },
    {
      q: 'Was ist Face Balanced und Toe Hang?',
      a: '<p>Lege den Putter waagerecht auf deinen ausgestreckten Zeigefinger. Zeigt die Schlagfläche nach oben, ist er Face Balanced – passend zu einer geraden Puttbewegung. Kippt die Spitze nach unten, hat er Toe Hang und passt zu einer leicht bogenförmigen Bewegung.</p>',
    },
    {
      q: 'Bringt ein dicker Putter-Griff etwas?',
      a: '<p>Für viele Anfänger ja. Dicke Griffe reduzieren unbewusste Handgelenksbewegung, was das häufige „Schubsen“ des Balls verringert. Mit 25 bis 45 Euro plus Montage ist das die günstigste spürbare Verbesserung am Putter überhaupt.</p>',
    },
  ],
  related: [
    { href: '/training/putten.html', label: 'Putten: Technik und Übungen' },
    { href: '/ausruestung/trainingshilfen.html', label: 'Trainingshilfen für zu Hause' },
    { href: '/kaufberatung/schlaeger-hcp-54.html', label: 'Beste Golfschläger für Handicap 54' },
  ],
});
