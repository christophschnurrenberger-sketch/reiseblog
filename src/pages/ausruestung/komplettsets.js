'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, doDont } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Ein Komplettset ist die bequemste Art, in Golf einzusteigen: Schläger, Bag und oft sogar Headcovers in
  einem Karton, aufeinander abgestimmt, zu einem Preis, der unter der Summe der Einzelteile liegt.
  Für viele Anfänger ist das genau richtig. Für manche ist es die teuerste Fehlentscheidung ihrer
  ersten Saison. Der Unterschied lässt sich an vier Fragen festmachen.
</p>

${h2('Die vier Fragen vor dem Kauf', 'fragen')}
${table({
  head: ['Frage', 'Wenn ja …', 'Wenn nein …'],
  rows: [
    ['Bist du zwischen 165 und 185 cm groß?', 'Set von der Stange passt', 'Einzelschläger oder Fitting nötig'],
    ['Willst du dich nicht mit Spezifikationen beschäftigen?', 'Set ist ideal', 'Halbsatz aus Einzelteilen ist besser'],
    ['Ist dein Budget unter 600 €?', 'Set oder Gebrauchtkauf', 'Einzelschläger werden interessant'],
    ['Spielst du voraussichtlich unter 20 Runden im Jahr?', 'Set reicht jahrelang', 'Du wächst schneller heraus'],
  ],
})}
${callout(
  'Faustregel',
  '<p>Drei- oder viermal „ja“: Kauf ein Komplettset und gib das gesparte Geld für Trainerstunden aus – die bringen dir mehr als jeder Schlägerunterschied. Zwei- oder weniger Mal „ja“: Bau dir einen Halbsatz aus Einzelschlägern.</p>',
  'tip'
)}

${h2('Was in einem Set steckt – und was fehlt', 'inhalt')}
<p>
  Typische Einsteigersets enthalten acht bis elf Schläger. Die Zusammenstellung ist über die Hersteller
  hinweg erstaunlich ähnlich:
</p>
${table({
  head: ['Bauteil', 'Meist enthalten', 'Qualität im Set', 'Nachkauf nötig?'],
  rows: [
    ['Driver', 'Ja', 'Ordentlich, oft mit viel Loft (angenehm für Anfänger)', 'Nein'],
    ['Fairwayholz 3 oder 5', 'Ja', 'Gut', 'Nein'],
    ['Hybrid', 'Meist', 'Gut – oft das beste Teil im Set', 'Nein'],
    ['Eisen 6–9', 'Ja', 'Solide, hohe Fehlerverzeihung', 'Nein'],
    ['Pitching Wedge', 'Ja', 'Solide', 'Nein'],
    ['Sand Wedge', 'Oft nicht', '–', '<strong>Ja, unbedingt</strong>'],
    ['Putter', 'Ja', '<strong>Schwächstes Teil</strong>', 'Meist ja, nach 1–2 Saisons'],
    ['Bag', 'Ja', 'Funktional, oft schwer (2,8–3,5 kg)', 'Bei Tragewunsch ja'],
  ],
})}
${callout(
  'Die zwei Lücken jedes Sets',
  '<p><strong>Sand Wedge und Putter.</strong> Das Sand Wedge fehlt in vielen Sets komplett – dabei ist es der Schläger, der dir am meisten Schläge spart. Der Putter ist enthalten, aber fast immer das billigste Bauteil, obwohl du ihn häufiger benutzt als jeden anderen Schläger. Plane 100 bis 200 Euro für diese beiden Nachkäufe ein.</p>',
  'warn'
)}

${h2('Preisklassen realistisch eingeordnet', 'preisklassen')}
${table({
  head: ['Preis', 'Was du bekommst', 'Für wen', 'Haltbarkeit'],
  rows: [
    ['unter 250 €', 'Sehr einfache Materialien, oft schwere Schäfte, dünnes Bag', 'Nur zum Ausprobieren', '1 Saison'],
    ['300–500 €', 'Solide Schläger, brauchbares Bag, Standardspezifikationen', '<strong>Der Standardbereich für Einsteiger</strong>', '2–4 Saisons'],
    ['550–900 €', 'Markenschläger, bessere Schäfte, Sand Wedge meist dabei', 'Wer sicher dabeibleibt', '4–6 Saisons'],
    ['über 900 €', 'Set mit Fitting-Option oder Premium-Marke', 'Selten sinnvoll – dann lieber Einzelschläger', 'lange, aber überdimensioniert'],
  ],
  note: 'Preise sind Orientierungswerte für den deutschen Markt und schwanken saisonal erheblich. Im Herbst und Winter sind Sets deutlich günstiger als im Frühjahr.',
})}

${affNotice()}

${h2('Empfehlungen nach Zielgruppe', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Herren',
      title: 'Komplettset Herren, Graphit',
      forWhom: 'Körpergröße 170–188 cm, durchschnittliches Schwungtempo.',
      price: 'ca. 350 – 700 €',
      specs: [
        { k: 'Umfang', v: '9–11 Schläger inkl. Bag' },
        { k: 'Schaft', v: 'Graphit, Flex R' },
        { k: 'Achte auf', v: 'Sand Wedge enthalten? Bag-Gewicht unter 2,5 kg?' },
      ],
      pros: [
        'Alles aufeinander abgestimmt, sofort spielbereit',
        'Deutlich günstiger als die Summe der Einzelteile',
        'Wiederverkaufswert im Set höher als einzeln',
      ],
      cons: ['Putter meist schwach', 'Sand Wedge häufig nicht dabei'],
      partner: 'amazon',
      url: shops.komplettsetHerren,
      ctaLabel: 'Herren-Sets ansehen',
    },
    {
      badge: 'Damen',
      title: 'Komplettset Damen, Graphit',
      forWhom: 'Körpergröße 158–175 cm, ruhigeres Schwungtempo.',
      price: 'ca. 350 – 700 €',
      specs: [
        { k: 'Umfang', v: '9–11 Schläger inkl. Bag' },
        { k: 'Schaft', v: 'Graphit, Flex L' },
        { k: 'Besonderheit', v: 'Kürzere Schäfte, leichtere Köpfe, mehr Loft' },
      ],
      pros: [
        'Lofts sind höher – der Ball fliegt leichter hoch',
        'Geringeres Gesamtgewicht, angenehmer über 18 Löcher',
        'Griffstärke passt zu kleineren Händen',
      ],
      cons: [
        'Bei über 175 cm Körpergröße oft zu kurz – dann Herrenset mit weichem Flex prüfen',
        'Auswahl kleiner als bei Herrensets',
      ],
      partner: 'amazon',
      url: shops.komplettsetDamen,
      ctaLabel: 'Damen-Sets ansehen',
    },
    {
      badge: 'Linkshand',
      title: 'Komplettset Linkshand (LH)',
      forWhom: 'Linkshänder – etwa 10 Prozent aller Golfer.',
      price: 'ca. 400 – 750 €',
      specs: [
        { k: 'Kennzeichnung', v: 'LH oder „left handed“' },
        { k: 'Auswahl', v: 'Deutlich kleiner, seltener rabattiert' },
        { k: 'Gebrauchtmarkt', v: 'Dünn – längere Suche einplanen' },
      ],
      pros: [
        'Endlich Schläger, die zur natürlichen Seite passen',
        'Sets sind fast immer als Ganzes verfügbar, einzeln wird es schwer',
      ],
      cons: [
        'Rund 10–15 % teurer als vergleichbare Rechtshand-Sets',
        'Weniger Rabattaktionen',
      ],
      partner: 'amazon',
      url: shops.komplettsetLinks,
      ctaLabel: 'Linkshand-Sets ansehen',
      note: 'Manche Linkshänder spielen bewusst rechts, weil die Auswahl größer ist. Wenn du noch gar nicht gespielt hast, probiere beides im Schnupperkurs aus – die Entscheidung fällt dann leicht.',
    },
  ],
  { columns: 3 }
)}

${h2('Set oder Halbsatz – der direkte Vergleich', 'vergleich')}
${doDont({
  doTitle: 'Dafür spricht das Komplettset',
  doItems: [
    'Eine Entscheidung statt sieben – gerade am Anfang enorm entlastend.',
    'Preis pro Schläger deutlich niedriger als bei Einzelkauf.',
    'Bag ist dabei, Längen und Lofts sind aufeinander abgestimmt.',
    'Als Ganzes leicht wiederzuverkaufen, wenn du aufhörst oder aufrüstest.',
  ],
  dontTitle: 'Dafür spricht der Halbsatz',
  dontItems: [
    'Du bezahlst nicht für Schläger, die du nie benutzt.',
    'Du kannst gezielt in Sand Wedge und Putter investieren – die zwei mit dem größten Effekt.',
    'Gebraucht zusammengestellt kostet er ein Drittel eines neuen Sets.',
    'Leichteres Bag, weil weniger drin ist.',
  ],
})}

${h2('Die Checkliste vor dem Klick auf „Kaufen“', 'checkliste')}
${checklist([
  'Ist der <strong>Schaftflex</strong> angegeben und passt er zu deinem Tempo? (Im Zweifel weicher wählen.)',
  'Ist ein <strong>Sand Wedge</strong> enthalten? Wenn nicht: 50–120 € zusätzlich einplanen.',
  'Wie schwer ist das <strong>Bag</strong>? Über 2,5 kg ist es kein Tragebag mehr, auch wenn Gurte dran sind.',
  'Sind die Schläger für <strong>Rechts- oder Linkshänder</strong>? Steht überraschend oft nur im Kleingedruckten.',
  'Passt die <strong>Länge</strong> zu deiner Körpergröße? Unter 165 cm oder über 188 cm wird es kritisch.',
  'Gibt es ein <strong>Rückgaberecht</strong>, wenn dir die Länge nicht passt?',
  'Ist ein <strong>Driver</strong> mit mindestens 10,5° Loft dabei? Weniger Loft ist für Anfänger unspielbar.',
])}
`;

module.exports = article({
  href: '/ausruestung/komplettsets.html',
  kicker: 'Ausrüstung · Sets',
  title: 'Komplettsets im Vergleich',
  metaTitle: 'Golf Komplettset für Anfänger: Vergleich & Kaufberatung 2026 | Fairway54',
  description:
    'Lohnt sich ein Golf-Komplettset für Anfänger? Vier Fragen vor dem Kauf, was in Sets steckt und was fehlt, Preisklassen realistisch eingeordnet, Empfehlungen für Herren, Damen und Linkshänder.',
  lead:
    'Wann ein Komplettset die beste Entscheidung deiner ersten Saison ist – und woran du erkennst, dass du besser einen Halbsatz zusammenstellst.',
  meta: [
    { icon: 'clock', text: '9 Minuten Lesezeit' },
    { icon: 'bag', text: 'Herren, Damen, Linkshand' },
    { icon: 'check', text: 'Mit Kauf-Checkliste' },
  ],
  toc: [
    { label: 'Die vier Fragen vor dem Kauf', id: 'fragen' },
    { label: 'Was in einem Set steckt', id: 'inhalt' },
    { label: 'Preisklassen eingeordnet', id: 'preisklassen' },
    { label: 'Empfehlungen nach Zielgruppe', id: 'empfehlungen' },
    { label: 'Set oder Halbsatz?', id: 'vergleich' },
    { label: 'Checkliste vor dem Kauf', id: 'checkliste' },
  ],
  content,
  faq: [
    {
      q: 'Wie viel sollte ein Anfänger-Komplettset kosten?',
      a: '<p>300 bis 500 Euro sind der sinnvolle Standardbereich. Darunter leidet die Materialqualität spürbar, darüber zahlst du für Eigenschaften, die du als Anfänger nicht abrufen kannst. Rechne 100 bis 200 Euro zusätzlich für Sand Wedge und später einen besseren Putter ein.</p>',
    },
    {
      q: 'Ist im Set wirklich alles drin, was ich brauche?',
      a: '<p>Fast. Zwei Lücken sind typisch: Das Sand Wedge fehlt in vielen Sets, und der mitgelieferte Putter ist meist das schwächste Teil. Beides sind ausgerechnet die Schläger mit dem größten Einfluss auf deinen Score.</p>',
    },
    {
      q: 'Wann wachse ich aus einem Komplettset heraus?',
      a: '<p>Meist zwischen Handicap 30 und 24 – also deutlich nach dem Ziel dieser Website. Für den Weg von 54 auf 36 ist ein solides Set in keiner Weise limitierend. Wer sagt, du bräuchtest bei Handicap 45 bessere Schläger, verkauft dir etwas.</p>',
    },
    {
      q: 'Herrenset oder Damenset – was zählt wirklich?',
      a: '<p>Nicht das Geschlecht, sondern Länge, Gewicht und Flex. Damensets sind kürzer, leichter und weicher – das passt vielen kleineren oder weniger kräftigen Spielern unabhängig vom Geschlecht. Umgekehrt greifen große, kräftige Spielerinnen oft besser zum Herrenset mit weichem Flex.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/golfschlaeger-anfaenger.html', label: 'Golfschläger für Anfänger' },
    { href: '/ausruestung/gebraucht-kaufen.html', label: 'Gebraucht kaufen ohne Reinfall' },
    { href: '/tools/schlaeger-finder.html', label: 'Schläger-Finder' },
  ],
});
