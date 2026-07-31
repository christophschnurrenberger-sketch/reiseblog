'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Zubehör klingt nach Nebensache. Tatsächlich stecken hier die günstigsten Verbesserungen deines
  Golfalltags: Für unter 60 Euro deckst du alles ab, was du auf der Runde wirklich brauchst – und
  vermeidest gleichzeitig die drei Anschaffungen, die Anfängern am häufigsten aufgeschwatzt werden.
</p>

${h2('Die Pflichtliste: unter 60 Euro komplett', 'pflicht')}
${table({
  head: ['Teil', 'Preis', 'Warum es zählt'],
  rows: [
    ['Golfhandschuh (2 Stück)', '30–45 €', 'Griffsicherheit, verhindert Blasen. Zwei, damit einer trocknet.'],
    ['Holztees 70 mm (50 Stück)', '5–8 €', 'Für Eisen und Fairwayhölzer'],
    ['Holztees 83 mm (25 Stück)', '4–6 €', 'Für Driver und hohe Abschläge'],
    ['Pitchgabel mit Marker', '4–8 €', '<strong>Etikette-Pflicht</strong> – Einschlaglöcher reparieren'],
    ['Handtuch mit Karabiner', '8–15 €', 'Schlägerköpfe reinigen, Hände trocknen'],
    ['Wasserfester Stift', '2 €', 'Ball markieren – regeltechnisch relevant'],
    ['<strong>Summe</strong>', '<strong>53–84 €</strong>', ''],
  ],
})}
${callout(
  'Der eine Gegenstand, den du nie vergessen darfst',
  '<p>Die <strong>Pitchgabel</strong>. Wer sein Einschlagloch auf dem Grün nicht repariert, fällt unter Golfern sofort negativ auf – stärker als jeder schlechte Schlag. Ein nicht reparierter Pitchmark braucht bis zu drei Wochen zum Ausheilen, ein sofort reparierter 24 Stunden. Sie kostet fünf Euro und gehört in die Hosentasche, nicht ins Bag.</p>',
  'warn'
)}

${h2('Der Handschuh im Detail', 'handschuh')}
<p>
  Der Handschuh wird an der <strong>Führungshand</strong> getragen: Rechtshänder links, Linkshänder
  rechts. Er verhindert, dass der Griff in der Hand rutscht – was besonders bei feuchtem Wetter oder
  schwitzigen Händen sonst permanent passiert.
</p>
${table({
  head: ['Material', 'Griffgefühl', 'Haltbarkeit', 'Nässe', 'Preis'],
  rows: [
    ['Cabretta-Leder', '<strong>Sehr gut</strong>', '15–25 Runden', 'Wird hart beim Trocknen', '18–30 €'],
    ['Synthetik', 'Gut', '30–50 Runden', 'Robuster', '10–20 €'],
    ['Hybrid (Leder + Synthetik)', 'Sehr gut', '25–40 Runden', 'Guter Kompromiss', '15–25 €'],
    ['Allwetter / Regen', 'Griffiger bei Nässe', '20–40 Runden', '<strong>Beste Wahl im Regen</strong>', '15–28 €'],
  ],
})}
${checklist([
  'Er muss <strong>eng</strong> sitzen – kein Stoff über den Fingerkuppen, keine Falten in der Handfläche.',
  'Kaufe <strong>zwei</strong> und wechsle nach jeder Runde. Ein feuchter Handschuh wird beim Trocknen hart.',
  'Zum Trocknen flach ausbreiten, nicht knüllen und nicht auf die Heizung legen.',
  'Ausgetauscht wird, wenn die Handfläche glatt glänzt – dann greift er nicht mehr.',
])}

${h2('Entfernungsmesser: brauchst du (noch) nicht', 'entfernungsmesser')}
<p>
  Laser-Entfernungsmesser kosten 100 bis 400 Euro und werden Anfängern gern als Fortschrittshelfer
  verkauft. Die ehrliche Einordnung: Ein Entfernungsmesser liefert dir eine Zahl auf den Meter genau –
  aber deine Streuung bei Handicap 54 bis 36 beträgt 20 bis 30 Meter. Du misst also mit dem Mikrometer,
  was du mit der Axt schlägst.
</p>
${table({
  head: ['Variante', 'Preis', 'Genauigkeit', 'Für dich sinnvoll ab'],
  rows: [
    ['Kostenlose Golf-App', '0 €', 'GPS, ±3–5 m', '<strong>Sofort – reicht völlig</strong>'],
    ['Bezahl-App / Golf-Uhr', '30–250 €', 'GPS, ±2–4 m', 'Ab Handicap 30'],
    ['Laser-Entfernungsmesser', '100–400 €', 'Laser, ±1 m', 'Ab Handicap 24'],
  ],
  note: 'Bei vorgabenwirksamen Runden und Turnieren ist zu prüfen, was die jeweilige Platzregel erlaubt: Entfernungsmessgeräte sind heute meist zugelassen, Geräte mit Gefälle- oder Windmessung dagegen nicht.',
})}
${callout(
  'Was stattdessen wirklich hilft',
  '<p>Kalibriere deine eigenen Weiten. Schlag auf der Range mit jedem Schläger zehn Bälle und notiere die durchschnittliche Weite – nicht die beste. Diese Tabelle im Bag bringt dir mehr als jeder Laser, weil das eigentliche Problem nicht die Entfernung zum Grün ist, sondern die Unkenntnis der eigenen Schlagweiten.</p>',
  'tip'
)}

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Pflicht',
      title: 'Golfhandschuh, Cabretta oder Hybrid',
      forWhom: 'Jeder Golfer, ab der ersten Stunde.',
      price: 'ca. 15 – 28 € pro Stück',
      specs: [
        { k: 'Hand', v: 'Rechtshänder → links, Linkshänder → rechts' },
        { k: 'Passform', v: 'Eng, keine Falten in der Handfläche' },
        { k: 'Menge', v: 'Zwei zum Wechseln' },
      ],
      pros: ['Sofort spürbar mehr Griffsicherheit', 'Verhindert Blasen zuverlässig', 'Günstigste Verbesserung überhaupt'],
      cons: ['Leder wird beim Trocknen hart', 'Verschleißteil: alle 15–25 Runden neu'],
      partner: 'amazon',
      url: shops.handschuh,
      ctaLabel: 'Handschuhe ansehen',
    },
    {
      badge: 'Etikette',
      title: 'Pitchgabel mit Ballmarker',
      forWhom: 'Gehört in die Hosentasche, nicht ins Bag.',
      price: 'ca. 4 – 12 €',
      specs: [
        { k: 'Bauform', v: 'Zwei Zinken, klappbar oder starr' },
        { k: 'Extra', v: 'Magnetischer Ballmarker integriert' },
        { k: 'Ort', v: 'Hosentasche – im Bag nützt sie nichts' },
      ],
      pros: [
        'Signalisiert sofort, dass du die Etikette kennst',
        'Kostet fast nichts, ist aber Grundausstattung',
        'Marker ist gleich mit dabei',
      ],
      cons: ['Geht leicht verloren – zwei kaufen'],
      partner: 'amazon',
      url: shops.pitchgabel,
      ctaLabel: 'Pitchgabeln ansehen',
    },
    {
      badge: 'Unterschätzt',
      title: 'Sturmfester Golfschirm',
      forWhom: 'Wer nicht nach dem ersten Schauer abbrechen will.',
      price: 'ca. 25 – 70 €',
      specs: [
        { k: 'Durchmesser', v: '130–160 cm' },
        { k: 'Konstruktion', v: 'Doppelte Bespannung (windschlüpfrig)' },
        { k: 'Gestell', v: 'Fiberglas, nicht Metall (Blitzschutz)' },
      ],
      pros: [
        'Schützt auch Bag und Schläger vor Nässe',
        'Doppelte Bespannung hält Böen stand, die normale Schirme umklappen',
        'Im Sommer als Sonnenschirm nutzbar',
      ],
      cons: ['Sperrig', 'Billige Modelle brechen beim ersten Sturm'],
      partner: 'amazon',
      url: shops.regenschirm,
      ctaLabel: 'Golfschirme ansehen',
    },
  ],
  { columns: 3 }
)}

${h3('Was du dir sparen kannst', 'unnoetig')}
${checklist(
  [
    '<strong>Laser-Entfernungsmesser</strong> im ersten Jahr. Eine Gratis-App genügt, solange deine Streuung 25 Meter beträgt.',
    '<strong>Elektronische Schwunganalyse-Sensoren</strong> für 150 bis 400 Euro. Zwei Trainerstunden bringen dir mehr.',
    '<strong>Schlägerkopf-Reiniger mit Bürstenaufsatz</strong> in Sonderform. Ein Handtuch tut es.',
    '<strong>Beheizte Handwärmer, Ballwärmer und ähnliches Zubehör.</strong> Nette Geschenke, kein Einfluss auf dein Spiel.',
    '<strong>Ein zweiter Putter „für kurze Putts“.</strong> Es gibt keinen zweiten Putter.',
  ],
  { tone: 'dont' }
)}
`;

module.exports = article({
  href: '/ausruestung/zubehoer.html',
  kicker: 'Ausrüstung · Zubehör',
  title: 'Zubehör: Handschuh bis Laser',
  metaTitle: 'Golf Zubehör für Anfänger: Was brauchst du wirklich? | Fairway54',
  description:
    'Golf-Zubehör für Anfänger: die Pflichtliste für unter 60 Euro, Handschuh-Materialien im Vergleich, warum ein Laser-Entfernungsmesser noch nichts bringt und fünf Anschaffungen, die du dir sparen kannst.',
  lead:
    'Komplett ausgestattet für unter 60 Euro – plus die ehrliche Einordnung, warum der Laser-Entfernungsmesser bei Handicap 54 keine Schläge spart.',
  meta: [
    { icon: 'clock', text: '6 Minuten Lesezeit' },
    { icon: 'wallet', text: 'Pflichtliste ab 53 €' },
  ],
  toc: [
    { label: 'Die Pflichtliste', id: 'pflicht' },
    { label: 'Der Handschuh im Detail', id: 'handschuh' },
    { label: 'Entfernungsmesser: nötig?', id: 'entfernungsmesser' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
  ],
  content,
  faq: [
    {
      q: 'An welcher Hand trägt man den Golfhandschuh?',
      a: '<p>An der Führungshand – Rechtshänder tragen ihn links, Linkshänder rechts. Die andere Hand bleibt frei, damit das Gefühl für den Schläger erhalten bleibt. Nur bei sehr kaltem Wetter greifen manche zu Handschuhen an beiden Händen.</p>',
    },
    {
      q: 'Brauche ich einen Entfernungsmesser?',
      a: '<p>Als Anfänger nicht. Deine Schlagstreuung beträgt bei Handicap 54 bis 36 rund 20 bis 30 Meter – eine metergenaue Messung ändert daran nichts. Eine kostenlose Golf-App mit GPS reicht völlig. Sinnvoll wird ein Laser etwa ab Handicap 24.</p>',
    },
    {
      q: 'Wie oft muss ich den Handschuh wechseln?',
      a: '<p>Alle 15 bis 25 Runden, je nach Material und Wetter. Das Signal: Die Handfläche glänzt glatt und greift nicht mehr. Mit zwei Handschuhen im Wechsel halten beide zusammen deutlich länger als einer allein.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/erstausruestung-checkliste.html', label: 'Erstausrüstung: Die Checkliste' },
    { href: '/platz/etikette.html', label: 'Etikette & Knigge' },
    { href: '/ausruestung/bag-und-trolley.html', label: 'Bag, Trolley & Carry' },
  ],
});
