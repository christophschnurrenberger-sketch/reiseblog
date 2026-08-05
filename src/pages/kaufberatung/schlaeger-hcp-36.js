'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, stats } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Handicap 36 ist der erste Punkt, an dem sich Aufrüsten tatsächlich lohnt. Nicht weil bessere
  Schläger dich plötzlich besser machen – sondern weil dein Schwung inzwischen konstant genug
  ist, dass Unterschiede überhaupt sichtbar werden. Ab hier limitiert das Material, nicht mehr
  die Streuung.
</p>

${stats([
  { value: '108', label: 'Schläge auf Par 72', note: 'Das entspricht Handicap 36 – zwei Vorgabenschläge pro Loch.' },
  { value: '10–12', label: 'Schläger sinnvoll', note: 'Jetzt schließen sich Lücken, die vorher egal waren.' },
  { value: '600–1.500 €', label: 'realistischer Rahmen', note: 'Für einen Satz, der bis Handicap 20 trägt.' },
])}

${h2('Woran du merkst, dass du bereit bist', 'bereit')}
<p>
  Aufrüsten lohnt sich nicht ab einer bestimmten Zahl, sondern ab einer bestimmten Konstanz.
  Diese vier Anzeichen sind verlässlicher als das Handicap selbst:
</p>
${checklist([
  '<strong>Du triffst sieben von zehn Eisenschlägen sauber.</strong> Erst dann spürst du überhaupt, was ein anderer Schläger anders macht.',
  '<strong>Du kennst deine Weiten.</strong> Nicht die Bestweite, sondern den Durchschnitt pro Schläger.',
  '<strong>Deine Streuung liegt unter 20 Metern.</strong> Vorher gehen Materialunterschiede darin unter.',
  '<strong>Du merkst konkrete Lücken.</strong> Etwa: „Zwischen Pitching Wedge und Sand Wedge fehlen mir 15 Meter.“',
])}
${callout(
  'Der ehrliche Test',
  '<p>Wenn du keine <em>konkrete</em> Lücke benennen kannst, die dich Schläge kostet, brauchst du keine neuen Schläger. „Die sind halt alt“ ist keine Lücke.</p>',
  'warn'
)}

${h2('Was sich gegenüber Handicap 54 ändert', 'unterschiede')}
${table({
  head: ['Bereich', 'Bei HCP 54', 'Bei HCP 36', 'Warum'],
  rows: [
    ['Anzahl Schläger', '7', '10–12', 'Weitenlücken werden jetzt spürbar'],
    ['Wedges', '1 (SW)', '2–3 (GW, SW, ggf. LW)', 'Kurzspiel wird zur Hauptbaustelle'],
    ['Lange Schläger', 'Holz 5 / Hybrid', 'Hybrid + Fairwayholz, evtl. Driver', 'Abschlagweite fängt an zu zählen'],
    ['Eisen', 'Super Game Improvement', 'Game Improvement', 'Etwas mehr Kontrolle wird nutzbar'],
    ['Putter', 'irgendeiner', '<strong>angepasst</strong>', 'Länge und Kopfform beeinflussen die Putt-Zahl messbar'],
    ['Fitting', 'unnötig', '<strong>sinnvoll</strong>', 'Der Schwung ist konstant genug für belastbare Messwerte'],
  ],
})}

${h3('Die Weitenlücken schließen', 'luecken')}
<p>
  Das häufigste konkrete Problem bei Handicap 36: Zwischen den vorhandenen Schlägern klaffen
  Lücken von 25 bis 35 Metern. Damit musst du entweder halbe Schwünge spielen – unzuverlässig –
  oder du landest systematisch zu kurz oder zu lang.
</p>
${table({
  head: ['Lücke', 'Typische Ursache', 'Lösung'],
  rows: [
    ['zwischen PW und SW', '46° auf 56° = 10° Sprung', '<strong>Gap Wedge 50–52°</strong> – der lohnendste Nachkauf'],
    ['zwischen Eisen 7 und 9', 'Eisen 8 fehlt im Halbsatz', 'Eisen 8 ergänzen (günstig einzeln zu bekommen)'],
    ['zwischen Hybrid und Eisen 7', 'zu großer Loftsprung', 'Eisen 6 oder zweites Hybrid'],
    ['über 170 m', 'kein Schläger für lange Abschläge', 'Fairwayholz 3 oder – jetzt sinnvoll – ein Driver'],
  ],
})}

${affNotice()}

${h2('Empfehlungen für Handicap 36', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Lohnendster Nachkauf',
      title: 'Gap Wedge 50–52°',
      forWhom: 'Schließt die größte und teuerste Lücke im Anfängerbag.',
      price: 'ca. 60 – 150 €',
      specs: [
        { k: 'Loft', v: '50–52°' },
        { k: 'Bounce', v: '8–12° (universell)' },
        { k: 'Deckt ab', v: '50–80 m' },
      ],
      pros: [
        'Löst das häufigste Distanzproblem bei Handicap 36',
        'Einzeln günstig, auch gebraucht gut zu finden',
        'Wirkt sich direkt auf die Zahl der Grüntreffer aus',
      ],
      cons: ['Rillen prüfen – Wedges verschleißen schneller als Eisen'],
      partner: 'amazon',
      url: shops.gapWedge,
      ctaLabel: 'Gap Wedges ansehen',
    },
    {
      badge: 'Größter Sprung',
      title: 'Game-Improvement-Eisensatz',
      forWhom: 'Wenn dein aktueller Satz aus einem Billig-Komplettset stammt.',
      price: 'ca. 450 – 900 €',
      specs: [
        { k: 'Umfang', v: 'Eisen 5 oder 6 bis PW' },
        { k: 'Bauart', v: 'Cavity Back, mittlere Sohlenbreite' },
        { k: 'Schaft', v: 'Graphit oder Stahl – jetzt beides möglich' },
        { k: 'Fitting', v: 'jetzt sinnvoll' },
      ],
      pros: [
        'Konsistente Weitenabstände über den ganzen Satz',
        'Deutlich besseres Feedback als Set-Eisen',
        'Trägt dich bis etwa Handicap 15',
      ],
      cons: [
        'Der Sprung ist kleiner, als der Preis vermuten lässt',
        'Ohne konstanten Treffpunkt merkst du kaum einen Unterschied',
      ],
      partner: 'amazon',
      url: shops.eisenGameImprovement,
      ctaLabel: 'Eisensätze ansehen',
    },
    {
      badge: 'Jetzt sinnvoll',
      title: 'Driver mit hohem Loft',
      forWhom: 'Ab Handicap 36 der erste Zeitpunkt, an dem ein Driver Sinn ergibt.',
      price: 'ca. 200 – 500 €',
      specs: [
        { k: 'Loft', v: '10,5–12°' },
        { k: 'Kopf', v: '460 cm³, hohe Fehlerverzeihung' },
        { k: 'Schaft', v: 'Graphit, Flex R, 45–45,5"' },
        { k: 'Einstellbar', v: 'Loft-Hülse ist ein echter Vorteil' },
      ],
      pros: [
        'Auf breiten Bahnen 20–35 m mehr als das Fairwayholz',
        'Einstellbare Modelle wachsen mit deinem Schwung mit',
        'Gebrauchtmarkt gut bestückt',
      ],
      cons: [
        'Auf engen Bahnen bleibt das Hybrid die bessere Wahl',
        'Bei Gebrauchtkauf: Haarrisse in der Schlagfläche sind schwer erkennbar',
      ],
      partner: 'amazon',
      url: shops.driverHoherLoft,
      ctaLabel: 'Driver ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Die Reihenfolge des Aufrüstens', 'reihenfolge')}
<p>
  Wenn du nicht alles auf einmal kaufen willst – und das solltest du nicht –, ist diese
  Reihenfolge nach Wirkung pro Euro sortiert:
</p>
${table({
  head: ['#', 'Anschaffung', 'Kosten', 'Wirkung'],
  rows: [
    ['1', 'Gap Wedge', '60–150 €', 'Schließt die teuerste Lücke'],
    ['2', 'Angepasster Putter', '90–250 €', '40 % aller Schläge, direkt messbar'],
    ['3', 'Neue Griffe auf allen Schlägern', '80–150 €', 'Spürbar besseres Gefühl, oft unterschätzt'],
    ['4', 'Eisen 8 ergänzen', '40–90 €', 'Schließt die zweite Lücke'],
    ['5', 'Fitting', '60–120 €', 'Jetzt aussagekräftig – Lie-Winkel prüfen lassen'],
    ['6', 'Eisensatz', '450–900 €', 'Größter Posten, kleinster Effekt pro Euro'],
    ['7', 'Driver', '200–500 €', 'Nur wenn du breite Bahnen spielst'],
  ],
})}
${callout(
  'Der Lie-Winkel-Check',
  '<p>Vor jedem größeren Kauf: Lass beim Pro den <strong>Lie-Winkel</strong> prüfen. Ein Aufkleber auf der Sohle zeigt beim Schlag auf eine Platte, ob der Schläger zu aufrecht oder zu flach steht. Die Korrektur kostet oft nur 10 bis 15 Euro pro Schläger und richtet systematische Fehlschläge nach links oder rechts. Deutlich wirksamer als ein neuer Satz.</p>',
  'tip'
)}

${h2('Was du auch bei Handicap 36 nicht brauchst', 'unnoetig')}
${checklist(
  [
    '<strong>Geschmiedete Blade-Eisen.</strong> Sie verzeihen kaum Fehltreffer. Relevant ab etwa Handicap 10.',
    '<strong>Ein Lob Wedge mit 60°.</strong> Der schwierigste Wedge-Typ. Erst sinnvoll, wenn Sand Wedge und Gap Wedge sicher sitzen.',
    '<strong>Premium-Tourbälle.</strong> Ihr Vorteil zeigt sich ab etwa Handicap 20 bis 24.',
    '<strong>Ein zweiter Driver „für enge Bahnen“.</strong> Dafür hast du das Hybrid.',
    '<strong>Ein Launch Monitor.</strong> Interessant, aber zwei Trainerstunden bringen dir mehr.',
  ],
  { tone: 'dont' }
)}
`;

module.exports = article({
  href: '/kaufberatung/schlaeger-hcp-36.html',
  kicker: 'Kaufberatung · Schläger',
  title: 'Beste Schläger für Handicap 36',
  metaTitle: 'Golfschläger für HCP 36: Wann sich Aufrüsten lohnt | Fairway54',
  description:
    'Golfschläger für Handicap 36: woran du erkennst, dass Aufrüsten sinnvoll ist, welche Weitenlücken du schließen solltest, die richtige Reihenfolge der Anschaffungen und was auch jetzt noch überflüssig ist.',
  lead:
    'Handicap 36 ist der erste Punkt, an dem Material tatsächlich limitiert. Hier steht, welche Lücken du schließen solltest – und in welcher Reihenfolge.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'trend', text: 'Nach Wirkung sortiert' },
    { icon: 'wallet', text: '600–1.500 €' },
  ],
  toc: [
    { label: 'Woran du merkst, dass du bereit bist', id: 'bereit' },
    { label: 'Was sich gegenüber HCP 54 ändert', id: 'unterschiede' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Reihenfolge des Aufrüstens', id: 'reihenfolge' },
    { label: 'Was du trotzdem nicht brauchst', id: 'unnoetig' },
  ],
  content,
  faq: [
    {
      q: 'Ab wann lohnen sich bessere Golfschläger?',
      a: '<p>Nicht ab einer bestimmten Handicap-Zahl, sondern ab einer bestimmten Konstanz: wenn du sieben von zehn Eisenschlägen sauber triffst, deine Durchschnittsweiten kennst und deine Streuung unter 20 Metern liegt. Vorher gehen Materialunterschiede in der Streuung unter.</p>',
    },
    {
      q: 'Was ist der lohnendste Nachkauf bei Handicap 36?',
      a: '<p>Ein Gap Wedge mit 50 bis 52 Grad für 60 bis 150 Euro. Zwischen Pitching Wedge (etwa 46°) und Sand Wedge (etwa 56°) klafft im Standardbag eine Lücke von 10 Grad, was 20 bis 30 Metern entspricht. Diese Lücke kostet regelmäßig Schläge.</p>',
    },
    {
      q: 'Brauche ich bei Handicap 36 einen Driver?',
      a: '<p>Jetzt wird er sinnvoll – vorher nicht. Wähle 10,5 bis 12 Grad Loft und einen 460-cm³-Kopf. Auf engen Bahnen bleibt das Hybrid trotzdem die klügere Wahl: Zwanzig Meter weniger Weite kosten fast nichts, ein Ball im Aus kostet zwei Schläge.</p>',
    },
    {
      q: 'Lohnt sich jetzt ein Fitting?',
      a: '<p>Ja. Ab Handicap 36 ist dein Schwung konstant genug für belastbare Messwerte. Besonders lohnend ist die Prüfung des Lie-Winkels – die Korrektur kostet oft nur 10 bis 15 Euro pro Schläger und behebt systematische Fehlschläge nach links oder rechts.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/schlaeger-hcp-54.html', label: 'Beste Golfschläger für Handicap 54' },
    { href: '/kaufberatung/eisen-high-handicapper.html', label: 'Beste Eisen für High Handicapper' },
    { href: '/kaufberatung/driver-anfaenger.html', label: 'Driver für Anfänger' },
    { href: '/training/kurzspiel-chippen-pitchen.html', label: 'Kurzspiel: Chippen & Pitchen' },
  ],
});
