'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont } = require('../../components');

const content = `
<p class="lead-p">
  Die erste richtige Runde ist für die meisten Anfänger aufregender als die Platzreife-Prüfung. Nicht
  wegen des Golfs – sondern wegen der ungeschriebenen Abläufe: Wo melde ich mich an? Wann darf ich
  losspielen? Was mache ich, wenn ich einen Ball verliere? Dieser Artikel geht die Runde Minute für
  Minute durch, damit du nichts davon zum ersten Mal auf dem Platz herausfinden musst.
</p>

${callout(
  'Die wichtigste Erwartung vorweg',
  '<p>Du wirst auf deiner ersten 18-Loch-Runde zwischen <strong>120 und 140 Schläge</strong> brauchen. Das ist völlig normal und liegt nicht an dir: Auf dem Platz gibt es Hanglagen, Wind, schlechte Lagen und Druck – alles Dinge, die es auf der Range nicht gibt. Wer das weiß, spielt entspannter und damit besser.</p>',
  'tip'
)}

${h2('Zwei Tage vorher: buchen', 'buchen')}
${checklist([
  '<strong>Startzeit reservieren.</strong> Telefonisch, per App oder online. Auf beliebten Anlagen am Wochenende zwei bis sieben Tage im Voraus.',
  '<strong>Als Anfänger 9 Löcher buchen.</strong> Nach zwölf Löchern lassen bei den meisten Einsteigern Konzentration und Technik deutlich nach – die letzten sechs sind dann teuer bezahlter Frust.',
  '<strong>Werktags oder nachmittags wählen.</strong> Günstiger, leerer, entspannter – niemand drängelt hinter dir.',
  '<strong>Nachfragen, was du mitbringen musst:</strong> DGV-Ausweis, Platzreife-Nachweis, Mitgliedsnachweis.',
])}

${h2('Der Ablauf am Spieltag', 'ablauf')}
${steps([
  {
    title: 'Ankunft',
    meta: '45 Minuten vor der Startzeit',
    text: 'Klingt viel, ist aber genau richtig. Du brauchst Zeit für Anmeldung, Umziehen und – am wichtigsten – das Aufwärmen. Wer fünf Minuten vor dem Start ankommt, spielt die ersten drei Löcher als verlängertes Aufwärmen und verliert dabei sechs bis zehn Schläge.',
  },
  {
    title: 'Im Sekretariat anmelden',
    meta: '40 Minuten vorher',
    text: 'Hier zahlst du das Greenfee und bekommst deine Scorekarte sowie oft einen Greenfee-Bag-Anhänger, der sichtbar am Bag befestigt wird. Nenne deinen Namen und die gebuchte Startzeit. Sag ruhig, dass es deine erste Runde ist – die Reaktion ist fast immer hilfsbereit.',
    list: [
      'DGV-Ausweis bereithalten',
      'Nach lokalen Platzregeln fragen (stehen meist auf der Scorekarte)',
      'Nach dem Weg zum ersten Abschlag fragen – klingt banal, spart Stress',
    ],
  },
  {
    title: 'Aufwärmen',
    meta: '30 bis 10 Minuten vorher',
    text: 'Die 20 Minuten, die den größten Unterschied machen – und die Anfänger am häufigsten weglassen.',
    list: [
      '<strong>5 Min:</strong> Locker bewegen, Schultern kreisen, zwei Schläger zusammen durchschwingen',
      '<strong>10 Min Range:</strong> 15 Bälle, beginnend mit Wedge, endend mit Holz 5 – nicht mehr',
      '<strong>5 Min Übungsgrün:</strong> Nicht üben, sondern das <strong>Grüntempo</strong> spüren. Ein paar lange Putts genügen',
    ],
  },
  {
    title: 'Am ersten Abschlag',
    meta: '10 Minuten vorher',
    text: 'Sei pünktlich da – Startzeiten werden ernst genommen. Begrüße deine Mitspieler, stell dich vor und sag, dass du Anfänger bist. Das ist kein Eingeständnis von Schwäche, sondern praktische Information: Deine Mitspieler wissen dann, dass sie dir helfen können, und niemand wundert sich über dein Tempo.',
    list: [
      'Handschlag, Namen austauschen',
      'Klären, wer für wen die Schläge zählt',
      'Bälle vergleichen, damit später klar ist, wem welcher gehört',
    ],
  },
  {
    title: 'Der erste Schlag',
    meta: 'Startzeit',
    text: 'Der nervöseste Schlag der Runde. Zwei Tipps: Nimm nicht den Driver, sondern das Holz 5 oder ein Eisen 7 – Hauptsache, der Ball kommt ins Spiel. Und nimm nur eine kurze Routine; je länger du über dem Ball stehst, desto schlimmer wird es.',
  },
  {
    title: 'Auf der Runde',
    meta: '2 Stunden (9 Löcher) bzw. 4–4,5 Stunden (18 Löcher)',
    text: 'Jetzt gilt vor allem eins: Anschluss an die Gruppe vor dir halten. Alles Weitere ergibt sich.',
  },
  {
    title: 'Nach der Runde',
    meta: 'Direkt am 9. bzw. 18. Grün',
    text: 'Handschlag mit allen Mitspielern, Cap abnehmen – das ist feste Tradition. Danach Scorekarte prüfen, unterschreiben und, falls die Runde vorgabenwirksam war, im Sekretariat abgeben. Anschließend gehört das gemeinsame Getränk im Clubhaus dazu.',
  },
])}

${h2('Die Scorekarte lesen', 'scorekarte')}
<p>
  Die Scorekarte wirkt beim ersten Mal wie ein Formular aus der Steuererklärung. Tatsächlich brauchst
  du nur vier Spalten:
</p>
${table({
  head: ['Spalte', 'Bedeutung', 'Was du damit machst'],
  rows: [
    ['<strong>Loch</strong>', 'Nummer 1 bis 18', 'Orientierung'],
    ['<strong>Par</strong>', 'Vorgesehene Schlagzahl', 'Dein Maßstab pro Loch'],
    ['<strong>Länge</strong>', 'Meter je nach Abschlagfarbe', 'Schlägerwahl'],
    ['<strong>Vorgabe / SI</strong>', 'Stroke Index 1–18: Schwierigkeitsrangfolge', 'Bestimmt, wo du Vorgabenschläge bekommst'],
    ['Handicap-Tabelle', 'Umrechnung Index → Course Handicap', 'Einmal vor der Runde ablesen'],
  ],
  note: 'Auf der Rückseite stehen meist die lokalen Platzregeln. Ein Blick darauf lohnt sich – dort steht etwa, ob ein bestimmter Bereich als Boden in Ausbesserung gilt.',
})}
${h3('Wer schreibt was auf', 'zaehlen')}
<p>
  Auf gewerteten Runden schreibst du nicht deinen eigenen Score, sondern den eines Mitspielers – und
  jemand anderes schreibt deinen. Am Ende kontrolliert jeder seine eigene Karte und unterschreibt.
  Auf reinen Freizeitrunden ist das lockerer; trotzdem ist es gute Gewohnheit, es von Anfang an so zu
  handhaben.
</p>
${callout(
  'Der Anfängertrick zum Zählen',
  '<p>Notiere die Schläge am <strong>nächsten Abschlag</strong>, nicht auf dem Grün. Auf dem Grün stehenzubleiben und zu rechnen, während die Gruppe hinter dir wartet, ist der häufigste Etikette-Fehler von Einsteigern.</p>',
  'tip'
)}

${h2('Die fünf Situationen, die garantiert kommen', 'situationen')}
${steps([
  {
    title: 'Du verlierst einen Ball',
    text: 'Du hast <strong>drei Minuten</strong> Suchzeit. Wenn du schon beim Schlag ahnst, dass der Ball weg sein könnte, spiele sofort einen <strong>provisorischen Ball</strong> – das musst du vorher laut ankündigen. Findest du den ersten Ball nicht, spielst du mit dem provisorischen weiter. Das spart enorm viel Zeit.',
    list: ['Ankündigung: „Ich spiele einen provisorischen Ball“', 'Ohne diese Ankündigung ist der zweite Ball automatisch im Spiel'],
  },
  {
    title: 'Du triffst mehrmals hintereinander schlecht',
    text: 'Passiert jedem Anfänger auf jeder Runde. Praktische Lösung: Nimm den Ball auf und leg ihn weiter vorn hin, wenn du das Loch ohnehin nicht mehr wertend spielst. Auf Freizeitrunden ist das völlig üblich und für das Spieltempo besser als sechs Versuche aus dem Rough.',
  },
  {
    title: 'Die Gruppe hinter dir holt auf',
    text: 'Wenn zwischen dir und der Gruppe vor dir ein ganzes Loch frei ist, lässt du durchspielen. Winke die Gruppe hinter dir heran, tritt zur Seite und warte, bis sie durch ist. Das ist kein Eingeständnis, sondern gute Etikette – und es nimmt dir selbst den Druck.',
  },
  {
    title: 'Dein Ball landet im Wasser',
    text: 'Bei einer Penalty Area (rote oder gelbe Pfähle) nimmst du einen Strafschlag und droppst nach Regel. Für die erste Runde reicht die einfache Variante: einen Strafschlag zählen und in Höhe der Stelle, an der der Ball die Grenze überquert hat, seitlich zwei Schlägerlängen droppen – nicht näher zum Loch.',
  },
  {
    title: 'Du weißt nicht weiter',
    text: 'Frag deine Mitspieler. Golfer helfen Anfängern gern – vorausgesetzt, das Spieltempo leidet nicht. Ein „Wie mache ich das jetzt richtig?“ kommt deutlich besser an als drei Minuten ratloses Herumstehen.',
  },
])}

${h2('Die Packliste', 'packliste')}
${checklist([
  '<strong>Schläger</strong> (Halbsatz genügt), Bag, ggf. Trolley',
  '<strong>8–10 Bälle</strong>, mit Stift markiert',
  '<strong>Tees</strong> in zwei Längen',
  '<strong>Pitchgabel und Ballmarker</strong> – in der Hosentasche, nicht im Bag',
  '<strong>Zwei Handschuhe</strong>',
  '<strong>Handtuch</strong> am Bag',
  '<strong>Wasser</strong> (mind. 0,75 l) und ein Riegel',
  '<strong>Regenjacke</strong>, auch bei blauem Himmel',
  '<strong>Sonnencreme</strong> – vier Stunden ohne Schatten',
  '<strong>DGV-Ausweis</strong> und Geld für Greenfee und Getränk',
  '<strong>Bleistift</strong> – Scorekarte gibt es vor Ort',
])}

${h2('Die häufigsten Anfängerfehler auf der ersten Runde', 'fehler')}
${doDont({
  doTitle: 'So läuft die Runde gut',
  doItems: [
    'Neun statt achtzehn Löcher buchen.',
    '45 Minuten vorher da sein und richtig aufwärmen.',
    'Den Mitspielern sagen, dass du Anfänger bist.',
    'Zügig gehen, zügig entscheiden – „Ready Golf“ spielen.',
    'Ball aufnehmen, wenn ein Loch verloren ist.',
    'Provisorischen Ball spielen, wenn der erste weg sein könnte.',
  ],
  dontTitle: 'Das macht die Runde anstrengend',
  dontItems: [
    'Fünf Minuten vor dem Start ankommen.',
    'Mit dem Driver vom ersten Tee starten.',
    'Jeden Ball bis zum bitteren Ende suchen.',
    'Auf dem Grün stehen bleiben und die Karte schreiben.',
    'Sich für schlechte Schläge entschuldigen – niemand erwartet gute.',
    'Das Ergebnis ernster nehmen als den Spaß.',
  ],
})}
${callout(
  'Der Satz, den du dir merken solltest',
  '<p>Auf dem Platz interessiert niemanden, wie gut du spielst. Es interessiert, ob du <strong>zügig spielst, den Platz pflegst und niemanden gefährdest</strong>. Wer diese drei Dinge einhält, ist in jedem Flight willkommen – unabhängig vom Handicap.</p>',
  'info'
)}
`;

module.exports = article({
  href: '/platz/erste-runde.html',
  kicker: 'Auf dem Platz · Ablauf',
  title: 'Die erste Runde',
  metaTitle: 'Erste Golfrunde: Ablauf, Packliste & Tipps für Anfänger | Fairway54',
  description:
    'Die erste Golfrunde Schritt für Schritt: von der Buchung über Anmeldung und Aufwärmen bis zum Handschlag am 18. Grün – mit Scorekarte-Erklärung, Packliste und den fünf Situationen, die garantiert kommen.',
  lead:
    'Minute für Minute durch deine erste Runde – vom Buchen bis zum Handschlag am letzten Grün. Mit Packliste und Lösungen für die typischen Situationen.',
  meta: [
    { icon: 'clock', text: '10 Minuten Lesezeit' },
    { icon: 'check', text: 'Mit Packliste' },
    { icon: 'users', text: 'Für die erste Runde' },
  ],
  toc: [
    { label: 'Zwei Tage vorher: buchen', id: 'buchen' },
    { label: 'Der Ablauf am Spieltag', id: 'ablauf' },
    { label: 'Die Scorekarte lesen', id: 'scorekarte' },
    { label: 'Fünf Situationen, die kommen', id: 'situationen' },
    { label: 'Die Packliste', id: 'packliste' },
    { label: 'Die häufigsten Fehler', id: 'fehler' },
  ],
  content,
  faq: [
    {
      q: 'Wie viele Schläge braucht man als Anfänger?',
      a: '<p>Auf der ersten 18-Loch-Runde sind 120 bis 140 Schläge normal. Handicap 54 entspricht rechnerisch 126 Schlägen auf einem Par-72-Platz. Wer darunter bleibt, hat gut gespielt – wer darüber liegt, ist einfach Anfänger und liegt völlig im Rahmen.</p>',
    },
    {
      q: 'Wie früh soll ich vor der Startzeit da sein?',
      a: '<p>45 Minuten. Das klingt viel, verteilt sich aber auf Anmeldung, Umziehen und 20 Minuten Aufwärmen. Wer knapp ankommt, nutzt die ersten drei Löcher als verlängertes Aufwärmprogramm und verliert dabei sechs bis zehn Schläge.</p>',
    },
    {
      q: 'Was mache ich, wenn ich einen Ball verliere?',
      a: '<p>Du hast drei Minuten Suchzeit. Ahnst du schon beim Schlag, dass der Ball verloren oder im Aus sein könnte, kündige laut einen provisorischen Ball an und spiele ihn sofort – das spart viel Zeit. Ohne diese Ankündigung ist der zweite Ball automatisch im Spiel.</p>',
    },
    {
      q: 'Muss ich jedes Loch zu Ende spielen?',
      a: '<p>Auf Freizeitrunden nicht. Wenn ein Loch aus dem Ruder läuft, nimm den Ball auf und geh zum nächsten Abschlag – das ist besser fürs Spieltempo und für deine Laune. Auf vorgabenwirksamen Runden gilt in der Stableford-Zählweise ohnehin: Sobald kein Punkt mehr möglich ist, hebst du auf.</p>',
    },
    {
      q: 'Soll ich 9 oder 18 Löcher spielen?',
      a: '<p>Als Anfänger neun. Nach etwa zwölf Löchern lassen Konzentration und Technik bei den meisten Einsteigern deutlich nach, und die Runde wird anstrengend statt schön. Neun Löcher kosten außerdem nur etwa halb so viel Greenfee.</p>',
    },
  ],
  related: [
    { href: '/platz/etikette.html', label: 'Etikette & Knigge' },
    { href: '/platz/golfregeln-kompakt.html', label: 'Golfregeln kompakt' },
    { href: '/platz/zaehlweisen-stableford.html', label: 'Zählweisen & Stableford' },
    { href: '/ausruestung/kleidung-dresscode.html', label: 'Kleidung & Dresscode' },
  ],
});
