'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps } = require('../../components');

const content = `
<p class="lead-p">
  Netto, Brutto, Stableford, Zählspiel, Maximum Score – die Begriffsvielfalt ist einer der Gründe,
  warum Anfänger sich vor Turnieren scheuen. Dabei ist die Sache übersichtlich: Es gibt im Wesentlichen
  vier Zählweisen, und als Anfänger begegnet dir vor allem eine davon. Genau diese ist auch die, die
  für dich am besten funktioniert.
</p>

${callout(
  'Die Kurzfassung',
  '<p><strong>Stableford ist die Zählweise für Anfänger.</strong> Sie begrenzt Katastrophenlöcher, hält das Spieltempo hoch und macht das Ergebnis vergleichbar. 36 Punkte bedeuten: exakt nach deinem Handicap gespielt.</p>',
  'tip'
)}

${h2('Netto und Brutto – die Grundunterscheidung', 'netto-brutto')}
${table({
  head: ['', 'Brutto', 'Netto'],
  rows: [
    ['Bedeutung', 'Die tatsächlich gespielten Schläge', 'Schläge abzüglich deiner Vorgabenschläge'],
    ['Beispiel Par 4, HCP-Schläge 2', '7 Schläge gespielt → Brutto 7', '7 − 2 = <strong>Netto 5</strong>'],
    ['Wer gewinnt', 'Der objektiv beste Spieler', 'Der Spieler, der am besten <em>relativ zu seinem Handicap</em> spielt'],
    ['Relevant für dich', 'Kaum – Brutto-Wertungen gewinnen niedrige Handicaps', '<strong>Ja</strong> – hier hast du echte Chancen'],
  ],
})}
<p>
  Bei Turnieren gibt es meist beide Wertungen. Als Anfänger interessiert dich die Netto-Wertung: Sie
  ist der ganze Sinn des Handicap-Systems – sie macht dich mit einem Clubmeister vergleichbar.
</p>

${h2('Stableford: die Zählweise für Anfänger', 'stableford')}
<p>
  Bei Stableford zählst du keine Schläge, sondern <strong>Punkte pro Loch</strong>. Die Punkte richten
  sich nach deinem Nettoergebnis auf dem jeweiligen Loch.
</p>
${table({
  head: ['Nettoergebnis', 'Bezeichnung', 'Punkte'],
  rows: [
    ['2 über Par', 'Netto-Doppelbogey', '0'],
    ['1 über Par', 'Netto-Bogey', '<strong>1</strong>'],
    ['Par', 'Netto-Par', '<strong>2</strong>'],
    ['1 unter Par', 'Netto-Birdie', '<strong>3</strong>'],
    ['2 unter Par', 'Netto-Eagle', '<strong>4</strong>'],
    ['3 unter Par', 'Netto-Albatros', '5'],
  ],
})}
${callout(
  'Der entscheidende Vorteil',
  '<p>Ein Loch mit 12 Schlägen gibt dir <strong>null Punkte</strong> – aber es ruiniert nicht deine Runde. Beim Zählspiel würden dich diese 12 Schläge durch die gesamte Wertung ziehen. Bei Stableford hebst du den Ball auf, sobald kein Punkt mehr möglich ist, gehst zum nächsten Loch und fängst bei null an. Für Anfänger, deren Runden von einzelnen Katastrophenlöchern geprägt sind, ist das der ganze Unterschied.</p>',
  'tip'
)}

${h3('Ein Rechenbeispiel', 'beispiel')}
<p>
  Du hast Course Handicap 36, spielst also <strong>zwei Vorgabenschläge auf jedem Loch</strong>.
</p>
${table({
  head: ['Loch', 'Par', 'Vorgabenschläge', 'Deine Schläge', 'Netto', 'Punkte'],
  rows: [
    ['1', '4', '2', '6', '4 (Par)', '<strong>2</strong>'],
    ['2', '5', '2', '9', '7 (2 über)', '0'],
    ['3', '3', '2', '4', '2 (1 unter)', '<strong>3</strong>'],
    ['4', '4', '2', '7', '5 (1 über)', '<strong>1</strong>'],
    ['5', '4', '2', '5', '3 (1 unter)', '<strong>3</strong>'],
    ['<strong>Summe</strong>', '20', '10', '31', '', '<strong>9</strong>'],
  ],
  note: 'Auf fünf Löchern wären 10 Punkte „nach Vorgabe“. Mit 9 Punkten liegst du also einen Punkt darunter – eine völlig normale Runde.',
})}
<p>
  Ausprobieren kannst du das direkt im <a href="/tools/stableford-rechner.html">Stableford- und
  Handicap-Rechner</a> – dort trägst du deine Schläge Loch für Loch ein und siehst die Punkte sofort.
</p>

${h3('Was 36 Punkte bedeuten', 'punkte-36')}
<p>
  36 Punkte auf 18 Löchern heißen: Du hast <strong>exakt nach deiner Vorgabe gespielt</strong> – im
  Schnitt zwei Punkte pro Loch, also jedes Loch netto auf Par. Daraus ergibt sich die Einordnung:
</p>
${table({
  head: ['Punkte (18 Löcher)', 'Bedeutung', 'Wirkung aufs Handicap'],
  rows: [
    ['über 36', 'Besser als deine Vorgabe', 'Senkt deinen Index'],
    ['36', 'Genau nach Vorgabe gespielt', 'Bestätigt deinen Index'],
    ['32–35', 'Leicht unter Vorgabe', 'Meist keine Wirkung'],
    ['unter 32', 'Deutlich unter Vorgabe', 'Fällt aus der Wertung (nur beste 8 von 20 zählen)'],
  ],
  note: 'Auf 9 Löchern halbiert sich der Maßstab: 18 Punkte entsprechen dem Spiel nach Vorgabe.',
})}

${h2('Die anderen Zählweisen', 'andere')}

${h3('Zählspiel (Stroke Play)', 'zaehlspiel')}
<p>
  Die klassische Form: Alle Schläge über 18 Löcher werden addiert, wer die wenigsten hat, gewinnt.
  Jedes Loch muss ausgespielt werden – ein Katastrophenloch zieht sich durch die gesamte Wertung.
</p>
${checklist(
  [
    '<strong>Für Anfänger ungeeignet:</strong> Ein Loch mit 12 Schlägen ruiniert die Runde.',
    'Verlangsamt das Spiel, weil jeder Ball eingelocht werden muss.',
    'Wird bei Meisterschaften und Profiturnieren gespielt.',
  ],
  { tone: 'dont' }
)}

${h3('Maximum Score', 'maximum-score')}
<p>
  Ein Kompromiss: Zählspiel mit einem festgelegten Höchstergebnis pro Loch, häufig Par plus fünf oder
  Doppel-Par. Ist das Maximum erreicht, hebst du auf und trägst den Höchstwert ein. Für Anfängerturniere
  eine gute Wahl – seltener als Stableford, aber ähnlich freundlich.
</p>

${h3('Matchplay (Lochwettspiel)', 'matchplay')}
<p>
  Hier zählt nicht die Gesamtschlagzahl, sondern wer das <strong>einzelne Loch</strong> gewinnt. Wer nach
  18 Löchern mehr Löcher gewonnen hat, gewinnt das Match. Ein katastrophales Loch kostet dich genau ein
  Loch – nicht mehr.
</p>
${checklist([
  '<strong>Anfängerfreundlich:</strong> Jedes Loch ist ein Neuanfang.',
  'Man darf Putts „schenken“ (gegeben geben), was Zeit spart.',
  'Typisch für Freundschaftsspiele und Clubvergleiche.',
])}

${h3('Scramble (Teamformat)', 'scramble')}
<p>
  Das mit Abstand anfängerfreundlichste Format überhaupt. Alle Spieler eines Teams schlagen ab, dann
  wird der beste Ball ausgewählt, und alle spielen von dort weiter – bis eingelocht ist.
</p>
${callout(
  'Der beste Einstieg in Turniergolf',
  '<p>Wenn dein Club ein Scramble anbietet: <strong>Anmelden.</strong> Deine schlechten Schläge fallen nicht ins Gewicht, weil immer der beste Ball des Teams weitergespielt wird – und gelegentlich ist dein Ball der beste, was ein starkes Erfolgserlebnis ist. Kein anderes Format nimmt Anfängern so viel Druck.</p>',
  'tip'
)}

${h2('Die Scorekarte richtig ausfüllen', 'scorekarte')}
${steps([
  {
    title: 'Vor der Runde: Course Handicap ermitteln',
    text: 'Am ersten Abschlag hängt eine Umrechnungstabelle: Handicap-Index in Course Handicap für den gewählten Abschlag. Notiere die Zahl auf der Karte.',
  },
  {
    title: 'Vorgabenschläge verteilen',
    text: 'Nach dem Stroke Index (SI) auf der Karte. Bei Course Handicap 20 bekommst du auf jedem Loch einen Schlag, plus einen zweiten auf den Löchern mit SI 1 und 2.',
  },
  {
    title: 'Während der Runde: Brutto-Schläge notieren',
    text: 'Du trägst die tatsächlich gespielten Schläge ein, nicht die Punkte. Die Punkte rechnest du am Ende aus – oder die Software im Sekretariat tut es.',
  },
  {
    title: 'Aufheben, wenn kein Punkt mehr möglich ist',
    text: 'Bei Stableford trägst du dann einen Strich ein. Das ist erlaubt, üblich und gut fürs Spieltempo.',
  },
  {
    title: 'Nach der Runde: prüfen und unterschreiben',
    text: 'Bei gewerteten Runden schreibt ein Mitspieler deine Karte und du seine. Beide prüfen und unterschreiben. Eine nicht unterschriebene Karte ist ungültig.',
  },
])}
${callout(
  'Der häufigste Fehler auf der Karte',
  '<p>Punkte statt Schläge eintragen. Auf der Scorekarte stehen immer die <strong>Brutto-Schläge</strong>. Die Umrechnung in Stableford-Punkte passiert danach. Wer Punkte einträgt, macht seine Karte unbrauchbar.</p>',
  'warn'
)}
`;

module.exports = article({
  href: '/platz/zaehlweisen-stableford.html',
  kicker: 'Auf dem Platz · Zählweisen',
  title: 'Zählweisen und Stableford',
  metaTitle: 'Stableford erklärt: Zählweisen im Golf für Anfänger | Fairway54',
  description:
    'Stableford, Zählspiel, Matchplay und Scramble verständlich erklärt: Netto und Brutto, die Stableford-Punktetabelle mit Rechenbeispiel, was 36 Punkte bedeuten und wie du die Scorekarte richtig ausfüllst.',
  lead:
    'Netto, Brutto, Stableford, Maximum Score – endlich sortiert. Mit Punktetabelle, Rechenbeispiel und Anleitung für die Scorekarte.',
  meta: [
    { icon: 'clock', text: '9 Minuten Lesezeit' },
    { icon: 'trend', text: 'Mit Rechenbeispiel' },
    { icon: 'target', text: 'Inklusive Rechner' },
  ],
  toc: [
    { label: 'Netto und Brutto', id: 'netto-brutto' },
    { label: 'Stableford im Detail', id: 'stableford' },
    { label: 'Die anderen Zählweisen', id: 'andere' },
    { label: 'Die Scorekarte ausfüllen', id: 'scorekarte' },
  ],
  content,
  faq: [
    {
      q: 'Was bedeuten 36 Stableford-Punkte?',
      a: '<p>Dass du exakt nach deiner Vorgabe gespielt hast – im Schnitt zwei Punkte pro Loch, also jedes Loch netto auf Par. Mehr als 36 Punkte bedeutet, dass du besser als dein Handicap gespielt hast; die Runde senkt dann deinen Index. Auf neun Löchern ist der entsprechende Wert 18 Punkte.</p>',
    },
    {
      q: 'Wie viele Punkte gibt es pro Loch?',
      a: '<p>Zwei Punkte für ein Netto-Par, einen Punkt für ein Netto-Bogey, drei für ein Netto-Birdie, vier für ein Netto-Eagle. Ab Netto-Doppelbogey gibt es null Punkte – dann hebst du den Ball auf und gehst zum nächsten Loch.</p>',
    },
    {
      q: 'Was ist der Unterschied zwischen Netto und Brutto?',
      a: '<p>Brutto sind die tatsächlich gespielten Schläge, Netto sind diese Schläge abzüglich deiner Vorgabenschläge auf dem jeweiligen Loch. Als Anfänger interessiert dich die Netto-Wertung – sie macht dich mit deutlich besseren Spielern vergleichbar, was der ganze Sinn des Handicap-Systems ist.</p>',
    },
    {
      q: 'Warum ist Stableford gut für Anfänger?',
      a: '<p>Weil ein Katastrophenloch die Runde nicht ruiniert. Beim Zählspiel ziehen dich zwölf Schläge auf einem Loch durch die gesamte Wertung; bei Stableford gibt es null Punkte, du hebst auf und startest am nächsten Loch bei null. Das hält außerdem das Spieltempo hoch.</p>',
    },
    {
      q: 'Was trage ich auf der Scorekarte ein?',
      a: '<p>Die tatsächlich gespielten Brutto-Schläge, nicht die Punkte. Die Umrechnung in Stableford-Punkte erfolgt danach – meist automatisch durch die Software im Sekretariat. Wenn du ein Loch aufhebst, trägst du einen Strich ein.</p>',
    },
  ],
  related: [
    { href: '/tools/stableford-rechner.html', label: 'Stableford- & Handicap-Rechner' },
    { href: '/einstieg/handicap-verstehen.html', label: 'Handicap 54 & WHS verstehen' },
    { href: '/platz/vorgabenwirksame-runden.html', label: 'Vorgabenwirksame Runden & EDS' },
  ],
});
