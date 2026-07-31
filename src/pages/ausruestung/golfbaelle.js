'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, stats } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Golfbälle sind das einzige Ausrüstungsteil, das du dauerhaft nachkaufst – und dasjenige, bei dem
  Anfänger am zuverlässigsten das Falsche tun. Die verbreitete Annahme lautet: Der Ball, den Profis
  spielen, ist der beste Ball. Für Handicap 54 bis 36 stimmt das nicht nur nicht, es ist sogar
  nachweislich kontraproduktiv.
</p>

${stats([
  { value: '100–200', label: 'Bälle im ersten Jahr', note: 'realistischer Verlust bei regelmäßigem Spiel.' },
  { value: '0,50 €', label: 'pro Lakeball', note: 'statt 4–5 € für einen Premium-Tourball.' },
  { value: '0', label: 'Meter Nachteil', note: 'durch günstige Bälle bei Anfänger-Schlägerkopfgeschwindigkeit.' },
])}

${h2('Warum der teuerste Ball dich schlechter macht', 'premium-problem')}
<p>
  Premium-Tourbälle haben eine weiche Urethan-Hülle und einen mehrschichtigen Aufbau. Ihr Vorteil:
  extrem viel Spin bei kurzen Schlägen, dadurch stoppt der Ball auf dem Grün. Ihre Voraussetzung:
  eine hohe Schlägerkopfgeschwindigkeit, damit die Schichten überhaupt komprimiert werden.
</p>
<p>
  Bei einer typischen Anfänger-Geschwindigkeit passiert Folgendes:
</p>
${checklist(
  [
    'Der Ball wird nicht ausreichend komprimiert – du verlierst Weite statt zu gewinnen.',
    'Der hohe Spin verstärkt deinen <strong>Seitendrall</strong>. Ein Slice mit Tourball fliegt weiter ins Aus als derselbe Slice mit einem Distance-Ball.',
    'Die weiche Hülle bekommt bei Fehltreffern und Bunkerschlägen schnell Schnitte („Smiles“) – bei 4 Euro pro Stück ein teurer Spaß.',
    'Du verlierst ihn genauso oft wie jeden anderen Ball. Nur schmerzt es zwanzigmal mehr.',
  ],
  { tone: 'dont' }
)}
${callout(
  'Die Rechnung',
  '<p>150 verlorene Bälle im ersten Jahr kosten dich mit Premium-Tourbällen rund 650 Euro. Mit Lakeballs sind es 75 Euro. Die Differenz entspricht drei bis vier Trainerstunden – und die verbessern dein Spiel garantiert mehr als jeder Ball.</p>',
  'money'
)}

${h2('Die drei Balltypen', 'typen')}
${table({
  head: ['Typ', 'Aufbau', 'Eigenschaften', 'Preis / Dutzend', 'Für dich?'],
  rows: [
    ['<strong>Distance / 2-Piece</strong>', 'Kern + harte Ionomer-Hülle', 'Wenig Spin, viel Rollstrecke, sehr haltbar', '15–30 €', '<strong>Ja</strong>'],
    ['Soft / Low Compression', 'Weicher Kern + Ionomer', 'Angenehmes Gefühl, gute Weite bei ruhigem Tempo', '20–35 €', '<strong>Ja</strong>'],
    ['Tour / 3–5-Piece', 'Mehrschichtig + Urethan', 'Sehr viel Spin, stoppt auf dem Grün, teuer, empfindlich', '40–60 €', 'Später'],
  ],
})}
${h3('Was „Compression“ bedeutet', 'compression')}
<p>
  Die Compression beschreibt, wie stark sich ein Ball beim Treffen verformt. Niedrige Werte (30 bis 60)
  brauchen wenig Kraft, um komprimiert zu werden – genau richtig für ruhigere Schwünge. Hohe Werte (90+)
  setzen viel Schlägerkopfgeschwindigkeit voraus.
</p>
${table({
  head: ['Dein Schwungtempo', 'Passende Compression', 'Erkennbar an'],
  rows: [
    ['Ruhig', '30–50 (sehr weich)', 'Eisen 7 fliegt unter 105 m'],
    ['Mittel', '50–70 (weich bis mittel)', 'Eisen 7 fliegt 105–125 m'],
    ['Kraftvoll', '70–90', 'Eisen 7 fliegt über 125 m'],
  ],
  note: 'Für Handicap 54 bis 36 liegt die richtige Wahl praktisch immer im Bereich 30 bis 70. Bälle mit „Soft“ im Namen treffen das meist.',
})}

${h2('Lakeballs: die vernünftigste Wahl', 'lakeballs')}
<p>
  Lakeballs sind aus Wasserhindernissen geborgene, gereinigte und nach Zustand sortierte Bälle. Sie sind
  der offene Geheimtipp für Anfänger – und werden trotzdem selten empfohlen, weil daran kaum jemand
  verdient.
</p>
${table({
  head: ['Qualitätsstufe', 'Zustand', 'Preis / Stück', 'Empfehlung'],
  rows: [
    ['AAAA / Perlweiß', 'Wie neu, kaum Gebrauchsspuren', '0,80–1,20 €', 'Für Turnierrunden'],
    ['AAA', 'Leichte Gebrauchsspuren, voll spielbar', '0,50–0,80 €', '<strong>Der Standard für Anfänger</strong>'],
    ['AA / Practice', 'Deutliche Spuren, teils verfärbt', '0,25–0,45 €', 'Für Range und Übungsrunden'],
  ],
})}
${callout(
  'Ein Vorbehalt, offen benannt',
  '<p>Bälle, die sehr lange im Wasser lagen, können Feuchtigkeit aufnehmen und dadurch minimal an Weite verlieren. Bei Qualitätsstufe AAA und besser ist der Effekt so klein, dass er innerhalb deiner natürlichen Streuung untergeht. Wer ganz sichergehen will, nimmt Perlweiß-Qualität – immer noch ein Viertel des Neupreises.</p>',
  'info'
)}

${affNotice()}

${h2('Konkrete Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Bester Start',
      title: 'Lakeballs, Qualität AAA',
      forWhom: 'Alle, die pro Runde mehr als drei Bälle verlieren – also praktisch jeder Anfänger.',
      price: 'ca. 25 – 45 € für 50 Stück',
      specs: [
        { k: 'Menge', v: '50–100 Stück auf einmal kaufen' },
        { k: 'Zustand', v: 'AAA oder besser' },
        { k: 'Marke', v: 'Egal – gemischte Marken sind normal' },
      ],
      pros: [
        'Rund ein Fünftel des Neupreises',
        'Der Ballverlust tut nicht mehr weh – du spielst entspannter',
        'Ökologisch sinnvoll: Bälle werden aus Gewässern geholt statt neu produziert',
      ],
      cons: ['Gemischte Marken bedeuten leicht unterschiedliches Gefühl', 'Optisch nicht makellos'],
      partner: 'amazon',
      url: shops.lakeballs,
      ctaLabel: 'Lakeballs ansehen',
    },
    {
      badge: 'Wenn neu, dann so',
      title: 'Soft-Bälle mit niedriger Compression',
      forWhom: 'Wer neue Bälle möchte und ein ruhiges bis mittleres Schwungtempo hat.',
      price: 'ca. 20 – 35 € pro Dutzend',
      specs: [
        { k: 'Aufbau', v: '2-Piece' },
        { k: 'Compression', v: '30–60' },
        { k: 'Erkennungsmerkmal', v: '„Soft“, „Supersoft“, „Soft Feel“ im Namen' },
      ],
      pros: [
        'Angenehmes, weiches Gefühl am Schläger',
        'Gute Weite auch bei geringerer Schlägerkopfgeschwindigkeit',
        'Sehr haltbar – übersteht Bunker und Bäume',
      ],
      cons: ['Weniger Stoppwirkung auf dem Grün als Tourbälle – als Anfänger kein Nachteil'],
      partner: 'amazon',
      url: shops.baelleWeich,
      ctaLabel: 'Soft-Bälle ansehen',
    },
    {
      badge: 'Für die Range',
      title: 'Günstige Distance-Bälle',
      forWhom: 'Übungsrunden, Chipping- und Puttingtraining im Garten.',
      price: 'ca. 15 – 25 € pro Dutzend',
      specs: [
        { k: 'Aufbau', v: '2-Piece, harte Ionomer-Hülle' },
        { k: 'Eigenschaft', v: 'Wenig Spin, viel Rollstrecke' },
        { k: 'Haltbarkeit', v: 'Sehr hoch' },
      ],
      pros: [
        'Kaum kaputtzukriegen',
        'Ideal, um Weiten zu kalibrieren',
        'Der geringe Spin verzeiht seitliche Fehler',
      ],
      cons: ['Härteres Gefühl beim Putten', 'Auf dem Grün rollt der Ball weiter aus'],
      partner: 'amazon',
      url: shops.baelleAnfaenger,
      ctaLabel: 'Distance-Bälle ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Praktische Ball-Regeln für die Runde', 'praxis')}
${checklist([
  '<strong>Markiere jeden Ball.</strong> Ein Punktmuster mit wasserfestem Stift genügt. Ohne Markierung kannst du deinen Ball nicht sicher identifizieren – regeltechnisch ist das ein Problem.',
  '<strong>Nimm sechs Bälle mit auf die Runde.</strong> Nachschub aus dem Auto zu holen kostet Zeit und nervt deine Mitspieler.',
  '<strong>Spiele auf einer Runde denselben Balltyp.</strong> Unterschiedliche Bälle rollen auf dem Grün unterschiedlich weit – das macht Distanzkontrolle unmöglich.',
  '<strong>Sortiere aus.</strong> Bälle mit sichtbaren Schnitten oder Rissen fliegen unvorhersehbar. Ab in den Übungssack.',
  '<strong>Wechsle auf bessere Bälle erst</strong>, wenn du weniger als zwei Bälle pro Runde verlierst. Das ist der ehrliche Indikator.',
])}
${callout(
  'Wann der Wechsel auf Premium sinnvoll wird',
  '<p>Wenn drei Dinge gleichzeitig zutreffen: Du verlierst unter zwei Bälle pro Runde, du erreichst Grüns regelmäßig mit dem zweiten oder dritten Schlag, und du willst, dass der Ball dort auch liegen bleibt. Das ist typischerweise ab Handicap 20 bis 24 der Fall – also weit hinter dem Ziel dieser Seite.</p>',
  'tip'
)}
`;

module.exports = article({
  href: '/ausruestung/golfbaelle.html',
  kicker: 'Ausrüstung · Bälle',
  title: 'Golfbälle für Anfänger',
  metaTitle: 'Golfbälle für Anfänger: Welcher Ball passt wirklich? | Fairway54',
  description:
    'Welche Golfbälle Anfänger spielen sollten: warum Premium-Tourbälle bei Handicap 54 schaden, was Compression bedeutet, Lakeballs im Qualitätsvergleich und wann sich der Wechsel auf teure Bälle lohnt.',
  lead:
    'Warum der teuerste Ball dein Spiel als Anfänger verschlechtert, was Compression wirklich bedeutet – und weshalb Lakeballs die vernünftigste Wahl sind.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'wallet', text: 'Spart bis zu 570 € im Jahr' },
    { icon: 'target', text: 'Mit Compression-Tabelle' },
  ],
  toc: [
    { label: 'Warum der teuerste Ball schadet', id: 'premium-problem' },
    { label: 'Die drei Balltypen', id: 'typen' },
    { label: 'Lakeballs: die vernünftigste Wahl', id: 'lakeballs' },
    { label: 'Konkrete Empfehlungen', id: 'empfehlungen' },
    { label: 'Ball-Regeln für die Runde', id: 'praxis' },
  ],
  content,
  faq: [
    {
      q: 'Welche Golfbälle für Anfänger?',
      a: '<p>2-Piece-Bälle mit niedriger Compression (30–60) oder – noch günstiger – Lakeballs in Qualität AAA. Beide spielen sich für dich identisch zu teuren Bällen, kosten aber einen Bruchteil. Premium-Tourbälle bringen erst ab etwa Handicap 20 einen spürbaren Vorteil.</p>',
    },
    {
      q: 'Sind Lakeballs wirklich gut?',
      a: '<p>Ab Qualitätsstufe AAA ja. Sie wurden aus Wasserhindernissen geborgen, gereinigt und nach Zustand sortiert. Sehr lange gewässerte Bälle können minimal an Weite verlieren, aber der Effekt liegt bei guter Qualitätsstufe weit innerhalb deiner natürlichen Streuung.</p>',
    },
    {
      q: 'Wie viele Bälle brauche ich pro Runde?',
      a: '<p>Als Anfänger sechs bis zehn. Im ersten Jahr verlierst du realistisch 100 bis 200 Bälle insgesamt. Das ist normal und kein Zeichen von Unfähigkeit – kalkuliere es einfach ein und spiele entsprechend günstige Bälle.</p>',
    },
    {
      q: 'Macht die Ballfarbe einen Unterschied?',
      a: '<p>Für die Flugeigenschaften nicht, für die Auffindbarkeit sehr. Gelbe und grellgrüne Bälle sind im Rough und bei diffusem Licht deutlich besser zu sehen als weiße. Als Anfänger, der öfter im hohen Gras sucht, ist das ein echter Zeitgewinn – und Zeitgewinn ist auf dem Platz Etikette.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/erstausruestung-checkliste.html', label: 'Erstausrüstung: Die Checkliste' },
    { href: '/platz/course-management.html', label: 'Course Management' },
    { href: '/ausruestung/zubehoer.html', label: 'Zubehör: Handschuh bis Laser' },
  ],
});
