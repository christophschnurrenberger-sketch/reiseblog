'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, doDont, stats } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Der Driver ist der Schläger, den Anfänger zuerst kaufen wollen und zuletzt brauchen. Er ist der
  längste, hat das wenigste Loft und wird vom Tee gespielt – drei Eigenschaften, die zusammen den
  schwierigsten Schlag im Bag ergeben. Wer trotzdem einen will, sollte wenigstens den richtigen
  wählen: mit viel Loft, einstellbar und nicht zu lang.
</p>

${stats([
  { value: '10,5–12°', label: 'Loft für Anfänger', note: 'Mehr Loft heißt weniger Seitendrall und mehr Höhe.' },
  { value: '460 cm³', label: 'Kopfgröße', note: 'Das erlaubte Maximum – und für dich das Richtige.' },
  { value: '3 von 10', label: 'typische Trefferquote', note: 'Deshalb kommt der Driver zuletzt.' },
])}

${callout(
  'Wann der Driver wirklich sinnvoll wird',
  '<p>Wenn du auf der Range <strong>sieben von zehn Bällen mit dem Holz 5 sauber triffst</strong>. Das ist typischerweise ab Handicap 36 der Fall. Vorher kostet dich der Driver mehr Schläge, als er dir Meter bringt.</p>',
  'warn'
)}

${h2('Warum der Driver so schwer ist', 'schwierigkeit')}
${table({
  head: ['Eigenschaft', 'Folge', 'Konsequenz für dich'],
  rows: [
    ['<strong>Längster Schaft</strong> (44–46")', 'Größter Schwungradius', 'Kleine Fehler wirken sich am Treffpunkt am stärksten aus'],
    ['<strong>Wenig Loft</strong> (9–12°)', 'Seitendrall wird kaum abgefangen', 'Dein Slice fliegt weiter ins Aus als mit dem Eisen 7'],
    ['<strong>Ball auf dem Tee</strong>', 'Ballposition weit vorn im Stand', 'Verlangt eine andere Bewegung als alle anderen Schläger'],
    ['<strong>Aufwärts treffen</strong>', 'Einziger Schläger, der so gespielt wird', 'Ein zusätzlicher Bewegungsablauf, den du separat lernen musst'],
  ],
})}
<p>
  Die praktische Konsequenz: Ein Anfänger, der mit dem Driver 200 Meter schlägt, aber nur in drei
  von zehn Fällen trifft, kommt im Schnitt schlechter voran als einer, der mit Holz 5 zuverlässig
  150 Meter aufs Fairway legt. Weite nützt nichts, wenn der Ball im Aus liegt.
</p>

${h2('Die vier Kaufkriterien', 'kriterien')}

${h3('1. Loft – das wichtigste Kriterium', 'loft')}
<p>
  Mehr Loft erzeugt mehr Rückwärtsdrall und weniger Seitwärtsdrall. Ein Slice wird dadurch spürbar
  kleiner. Zusätzlich steigt der Ball leichter, was bei geringerer Schlägerkopfgeschwindigkeit
  sogar zu <em>mehr</em> Weite führt.
</p>
${table({
  head: ['Dein Schwungtempo', 'Empfohlener Loft', 'Erkennbar an'],
  rows: [
    ['Ruhig', '<strong>12° oder mehr</strong>', 'Eisen 7 unter 105 m'],
    ['Mittel', '<strong>10,5–12°</strong>', 'Eisen 7 zwischen 105 und 125 m'],
    ['Kraftvoll', '10,5°', 'Eisen 7 über 125 m'],
    ['Sehr schnell', '9–10,5°', 'Für Anfänger praktisch nie zutreffend'],
  ],
  note: 'Der verbreitete Irrtum: Weniger Loft bedeutet mehr Weite. Das gilt nur oberhalb einer Schlägerkopfgeschwindigkeit, die Anfänger nicht erreichen.',
})}

${h3('2. Einstellbare Loft-Hülse', 'einstellbar')}
<p>
  Viele Driver lassen sich am Schaftanschluss um ein bis zwei Grad verstellen. Für Anfänger ist das
  ein unterschätzter Vorteil: Der Schläger wächst mit deinem Schwung mit. Du startest mit maximalem
  Loft und nimmst ihn zurück, sobald dein Tempo steigt – ohne neu zu kaufen.
</p>

${h3('3. Schaftlänge – kürzer ist besser', 'laenge')}
<p>
  Serienmäßig sind Driver oft 45,5 bis 46 Zoll lang, weil das auf dem Papier mehr Weite verspricht.
  Für Anfänger ist das kontraproduktiv: Je länger der Schaft, desto schwerer der zentrale Treffer.
</p>
${checklist([
  '<strong>44,5 bis 45 Zoll</strong> ist für die meisten Anfänger die bessere Wahl.',
  'Kürzen lassen kostet beim Pro etwa 20 bis 40 Euro inklusive neuem Griff.',
  'Der Weitenverlust beträgt wenige Meter – der Gewinn an Trefferquote deutlich mehr.',
])}

${h3('4. Kopfgröße und Schwerpunkt', 'kopf')}
<p>
  Nimm die erlaubten <strong>460 cm³</strong>. Ein großer Kopf hat ein höheres Trägheitsmoment,
  verdreht sich bei Fehltreffern also weniger. Achte zusätzlich auf einen tiefen, hinten liegenden
  Schwerpunkt – erkennbar an Herstellerangaben wie „Draw Bias“ oder „High Launch“. Modelle mit
  Draw-Bias korrigieren einen Slice zusätzlich.
</p>

${affNotice()}

${h2('Empfehlungen nach Situation', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Für die meisten',
      title: 'Driver 10,5–12°, einstellbar',
      forWhom: 'Ab Handicap 36, wenn Holz 5 sicher sitzt.',
      price: 'ca. 200 – 500 €',
      specs: [
        { k: 'Loft', v: '10,5–12°, verstellbar' },
        { k: 'Kopf', v: '460 cm³' },
        { k: 'Schaft', v: 'Graphit, Flex R, 44,5–45"' },
        { k: 'Merkmal', v: 'Draw Bias hilft gegen Slice' },
      ],
      pros: [
        'Wächst durch die Loft-Hülse mit deinem Schwung mit',
        'Gute Modelle des Vorjahres kosten oft die Hälfte',
        'Auf breiten Bahnen 20–35 m mehr als das Fairwayholz',
      ],
      cons: [
        'Auf engen Bahnen bleibt das Hybrid die klügere Wahl',
        'Braucht eigene Übungszeit – der Schlag unterscheidet sich von allen anderen',
      ],
      partner: 'amazon',
      url: shops.driverHoherLoft,
      ctaLabel: 'Driver mit hohem Loft ansehen',
    },
    {
      badge: 'Die bessere Alternative',
      title: 'Fairwayholz 5 statt Driver',
      forWhom: 'Handicap 54 bis 40 – also die meisten Leser dieser Seite.',
      price: 'ca. 90 – 250 €',
      specs: [
        { k: 'Loft', v: '18–19°' },
        { k: 'Länge', v: 'ca. 42–43" – deutlich leichter zu treffen' },
        { k: 'Einsatz', v: 'Vom Tee und vom Fairway' },
      ],
      pros: [
        'Deutlich höhere Trefferquote als der Driver',
        'Auch vom Fairway spielbar – doppelter Nutzen',
        'Im Schnitt kommst du damit weiter als mit einem verzogenen Drive',
      ],
      cons: ['Auf sehr langen Par 5 fehlen dir 20–30 m'],
      partner: 'amazon',
      url: shops.fairwayholz,
      ctaLabel: 'Fairwayhölzer ansehen',
    },
    {
      badge: 'Sparvariante',
      title: 'Driver aus dem Vorjahr, gebraucht',
      forWhom: 'Wer den Driver ausprobieren will, ohne viel zu investieren.',
      price: 'ca. 80 – 200 €',
      specs: [
        { k: 'Modelljahr', v: '2 bis 5 Jahre alt' },
        { k: 'Prüfen', v: 'Klopftest auf Haarrisse' },
        { k: 'Ersparnis', v: 'rund 60 % gegenüber Neupreis' },
      ],
      pros: [
        'Technisch für dich gleichwertig zum aktuellen Modell',
        'Geringes finanzielles Risiko beim Ausprobieren',
      ],
      cons: [
        '<strong>Haarrisse in der dünnen Schlagfläche sind von außen kaum sichtbar.</strong> Klingt der Treffer dumpf statt hell, ist der Kopf defekt und regelwidrig.',
        'Ältere Modelle haben oft keine verstellbare Hülse',
      ],
      partner: 'amazon',
      url: shops.driver,
      ctaLabel: 'Driver-Angebote ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Die häufigsten Fehler beim Driverkauf', 'fehler')}
${doDont({
  doTitle: 'So kaufst du richtig',
  doItems: [
    'Loft großzügig wählen: 12° sind für Anfänger kein Nachteil.',
    'Verstellbare Hülse bevorzugen – sie ersetzt einen späteren Neukauf.',
    'Schaft auf 44,5 bis 45 Zoll kürzen lassen.',
    'Vorjahresmodelle kaufen: technisch gleich, oft halber Preis.',
    'Draw-Bias-Modelle prüfen, wenn du zum Slice neigst.',
  ],
  dontTitle: 'Das kostet dich Geld und Schläge',
  dontItems: [
    '<strong>Wenig Loft „für mehr Weite“.</strong> Unter deiner Schlägerkopfgeschwindigkeit wird der Ball dadurch kürzer, nicht länger.',
    '<strong>Stiff-Schaft, weil er sportlicher klingt.</strong> Er bestraft jeden unsauberen Treffer.',
    '<strong>Den längsten verfügbaren Schaft.</strong> Papierweite gegen reale Trefferquote.',
    '<strong>Kaufen, bevor Holz 5 sitzt.</strong> Der häufigste Fehler überhaupt.',
    '<strong>Auf jedem Loch den Driver ziehen.</strong> Auf engen Bahnen kostet er zwei Schläge.',
  ],
})}

${callout(
  'Course Management schlägt Ausrüstung',
  '<p>Selbst mit dem perfekten Driver gilt: Auf engen Bahnen, bei Wasser oder Aus auf einer Seite ist das Hybrid die richtige Wahl. Zwanzig Meter weniger Weite kosten dich fast nichts – ein Ball im Aus kostet zwei Schläge. Diese eine Regel spart mehr als jeder Schlägerkauf.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/kaufberatung/driver-anfaenger.html',
  kicker: 'Kaufberatung · Schläger',
  title: 'Driver für Anfänger',
  metaTitle: 'Driver für Anfänger: Loft, Schaft & Kaufberatung 2026 | Fairway54',
  description:
    'Driver für Golfanfänger richtig auswählen: warum 10,5 bis 12 Grad Loft die richtige Wahl sind, weshalb ein kürzerer Schaft mehr bringt, wann der Driver überhaupt sinnvoll wird und was das Fairwayholz besser kann.',
  lead:
    'Der Schläger, den Anfänger zuerst kaufen wollen und zuletzt brauchen. Wenn schon, dann richtig: viel Loft, einstellbar, nicht zu lang.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'target', text: 'Loft-Tabelle nach Tempo' },
    { icon: 'wallet', text: '80–500 €' },
  ],
  toc: [
    { label: 'Warum der Driver so schwer ist', id: 'schwierigkeit' },
    { label: 'Die vier Kaufkriterien', id: 'kriterien' },
    { label: 'Empfehlungen nach Situation', id: 'empfehlungen' },
    { label: 'Die häufigsten Fehler', id: 'fehler' },
  ],
  content,
  faq: [
    {
      q: 'Welchen Loft sollte ein Anfänger-Driver haben?',
      a: '<p>10,5 bis 12 Grad, bei ruhigem Schwungtempo auch mehr. Mehr Loft erzeugt mehr Rückwärts- und weniger Seitwärtsdrall, wodurch ein Slice kleiner ausfällt. Der verbreitete Irrtum, weniger Loft bringe mehr Weite, gilt erst oberhalb einer Schlägerkopfgeschwindigkeit, die Anfänger nicht erreichen.</p>',
    },
    {
      q: 'Ab wann brauche ich einen Driver?',
      a: '<p>Wenn du auf der Range sieben von zehn Bällen mit dem Holz 5 sauber triffst – typischerweise ab Handicap 36. Vorher kostet der Driver mehr Schläge, als er Meter bringt, weil seine Trefferquote bei Anfängern oft nur bei drei von zehn liegt.</p>',
    },
    {
      q: 'Was kostet ein guter Anfänger-Driver?',
      a: '<p>200 bis 500 Euro neu, 80 bis 200 Euro gebraucht. Vorjahresmodelle sind technisch gleichwertig und oft halb so teuer. Beim Gebrauchtkauf unbedingt den Klopftest machen: Klingt der Treffer dumpf statt hell, hat die dünne Schlagfläche Haarrisse und der Schläger ist regelwidrig.</p>',
    },
    {
      q: 'Sollte ich den Driverschaft kürzen lassen?',
      a: '<p>Für die meisten Anfänger ja. Serienmäßig sind Driver oft 45,5 bis 46 Zoll lang; 44,5 bis 45 Zoll machen den zentralen Treffer deutlich leichter. Das Kürzen kostet beim Pro etwa 20 bis 40 Euro inklusive neuem Griff, der Weitenverlust liegt bei wenigen Metern.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/schlaeger-hcp-36.html', label: 'Beste Schläger für Handicap 36' },
    { href: '/platz/course-management.html', label: 'Course Management' },
    { href: '/ausruestung/golfschlaeger-anfaenger.html', label: 'Golfschläger für Anfänger' },
  ],
});
