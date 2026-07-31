'use strict';

const article = require('../_article');
const { h2, h3, callout, table, stats, checklist, steps } = require('../../components');

const content = `
<p class="lead-p">
  Kaum ein Thema verunsichert Golfanfänger so zuverlässig wie das Handicap. Das liegt weniger an der
  Sache selbst als an der Sprache: Handicap-Index, Course Handicap, Slope, Course Rating, Score
  Differential, vorgabenwirksam. In Wahrheit steckt dahinter eine einzige, ziemlich elegante Idee –
  ein Ausgleichssystem, das einen Anfänger und einen Clubmeister im selben Turnier gegeneinander antreten lässt.
</p>

${callout(
  'Die Idee in einem Satz',
  '<p>Dein Handicap sagt, wie viele Schläge du auf einer Runde <em>geschenkt bekommst</em>, damit dein Ergebnis mit dem von besseren Spielern vergleichbar wird.</p>',
  'tip'
)}

${h2('Handicap 54: Warum jeder hier startet', 'start-54')}
<p>
  Im World Handicap System, das in Deutschland seit 2021 gilt, ist 54,0 der höchstmögliche Handicap-Index.
  Wer noch nie eine vorgabenwirksame Runde gespielt hat, bekommt genau diesen Wert. Das ist keine Bewertung
  deines Talents, sondern ein Startpunkt – vergleichbar mit dem Kilometerstand eines Neuwagens.
</p>
<p>
  Die Zahl 54 hat einen konkreten Hintergrund: Sie entspricht drei Schlägen Vorgabe pro Loch auf 18 Löchern.
  Ein Spieler mit Handicap 54 darf auf einem Par-4-Loch also sieben Schläge brauchen und hat das Loch
  trotzdem „nach Vorgabe“ gespielt.
</p>
${stats([
  { value: '54,0', label: 'Höchster Index', note: 'Startwert für alle ohne gewertete Runde.' },
  { value: '3', label: 'Vorgabenschläge pro Loch', note: 'bei Handicap 54 – auf jedem einzelnen Loch.' },
  { value: '8 von 20', label: 'Runden zählen', note: 'Nur deine besten acht der letzten zwanzig Runden bilden den Index.' },
])}

${h2('Die vier Begriffe, die du wirklich brauchst', 'begriffe')}
${h3('Handicap-Index', 'begriff-index')}
<p>
  Deine persönliche Kennzahl, geführt vom DGV. Sie ist <strong>platzunabhängig</strong> und beschreibt dein
  Spielpotenzial. Sie wird aus dem Durchschnitt deiner besten acht Score Differentials der letzten zwanzig
  gewerteten Runden gebildet. Genau deshalb ruinieren dir schlechte Runden den Index nicht – sie fallen
  schlicht aus der Wertung.
</p>
${h3('Course Rating (CR)', 'begriff-cr')}
<p>
  Wie viele Schläge ein Scratch-Spieler (Handicap 0) auf diesem Platz von diesem Abschlag im Schnitt
  brauchen würde. Ein schwerer Platz hat ein CR über Par, ein leichter darunter.
</p>
${h3('Slope', 'begriff-slope')}
<p>
  Wie stark der Platz höhere Handicaps zusätzlich bestraft. Der Standardwert ist 113, die Spanne reicht
  etwa von 55 bis 155. Ein hoher Slope bedeutet: viel Wasser, viele Bunker, enge Bahnen – also ein Platz,
  auf dem Anfänger überproportional mehr Schläge verlieren als gute Spieler. Auf so einem Platz bekommst du
  entsprechend mehr Vorgabenschläge.
</p>
${h3('Course Handicap', 'begriff-ch')}
<p>
  Die Zahl, die auf der Runde tatsächlich zählt: wie viele Vorgabenschläge du <em>auf diesem konkreten Platz,
  von diesem konkreten Abschlag</em> bekommst. Sie wird aus deinem Index berechnet:
</p>
<blockquote>Course Handicap = Handicap-Index × (Slope ÷ 113) + (Course Rating − Par)</blockquote>
${callout(
  'Das musst du nicht rechnen',
  '<p>Jeder Club hängt eine Umrechnungstabelle am ersten Abschlag aus, und jede Golf-App macht es automatisch. Verstehen musst du nur, <em>warum</em> deine Vorgabenschläge auf verschiedenen Plätzen unterschiedlich sind. Ausprobieren kannst du es im <a href="/tools/stableford-rechner.html">Stableford- und Handicap-Rechner</a>.</p>',
  'info'
)}

${h2('Wie sich dein Handicap verbessert', 'verbessern')}
${steps([
  {
    title: 'Du spielst eine vorgabenwirksame Runde',
    text: 'Das ist entweder ein Turnier oder eine vorher angemeldete registrierte Privatrunde (früher EDS). Entscheidend: Sie muss vor dem Start angemeldet sein und von einem Zähler begleitet werden. Eine spontane Feierabendrunde zählt nicht.',
  },
  {
    title: 'Aus deinem Ergebnis wird ein Score Differential',
    text: 'Das System rechnet dein Bruttoergebnis auf eine platzunabhängige Zahl um: (113 ÷ Slope) × (gespielte Schläge − Course Rating). So wird eine Runde auf einem schweren Platz genauso vergleichbar wie eine auf einem leichten.',
  },
  {
    title: 'Die besten acht aus zwanzig bilden deinen Index',
    text: 'Sobald du zwanzig gewertete Runden hast, wird der Durchschnitt der besten acht Score Differentials zu deinem Handicap-Index. Mit weniger Runden greifen Übergangsregeln, die anfangs großzügiger sind – deshalb bewegt sich das Handicap am Anfang schnell.',
  },
  {
    title: 'Sicherungsmechanismen greifen',
    text: 'Das WHS bremst extreme Ausschläge: Ein Netto-Doppelbogey ist das maximale Lochergebnis für die Handicap-Berechnung, und eine Verschlechterung ist auf 5,0 Schläge gegenüber deinem Tiefstwert der letzten zwölf Monate gedeckelt.',
  },
])}
${callout(
  'Warum das Handicap am Anfang so schnell fällt',
  '<p>In den ersten Runden greift die Übergangsregelung: Mit nur wenigen abgegebenen Runden zählt eine gute Runde stark, weil sie einen großen Anteil an deinem Schnitt hat. Wer bei 54 startet, sieht deshalb oft schon nach drei bis fünf gewerteten Runden Werte um 40. Ab etwa Handicap 30 wird es spürbar zäher – das ist normal und kein Zeichen von Stagnation.</p>',
  'tip'
)}

${h2('Was Handicap 36 konkret bedeutet', 'hcp-36')}
<p>
  Handicap 36 ist die Schwelle, auf die dieses Portal ausgerichtet ist. Konkret heißt sie: zwei
  Vorgabenschläge pro Loch. Auf einem Par-72-Platz brauchst du also 72 + 36 = <strong>108 Schläge</strong>,
  um „nach Vorgabe“ zu spielen – im Stableford-System entspricht das 36 Punkten.
</p>
${table({
  head: ['Handicap', 'Schläge pro Loch (Ø)', 'Runde auf Par 72', 'Was das bedeutet'],
  rows: [
    ['54', '3 über Par', '126 Schläge', 'Startwert. Ziel: den Ball überhaupt kontrolliert bewegen.'],
    ['45', '2,5 über Par', '117 Schläge', 'Erste gewertete Runden gespielt, grobe Katastrophen seltener.'],
    ['36', '2 über Par', '108 Schläge', 'Solides Freizeitgolf. Turnierfähig, kaum noch Beschränkungen.'],
    ['28', '1,55 über Par', '100 Schläge', 'Die „unter 100“-Marke – für viele das nächste emotionale Ziel.'],
    ['18', '1 über Par', '90 Schläge', 'Bogey-Golfer. Ab hier wird jeder Schlag hart erarbeitet.'],
  ],
  note: 'Die Umrechnung ist vereinfacht: Sie unterstellt Course Rating = Par und Slope 113. Auf realen Plätzen weicht das leicht ab.',
})}

${h2('Vorgabenschläge auf dem Platz verteilen', 'verteilung')}
<p>
  Deine Vorgabenschläge bekommst du nicht gleichmäßig, sondern nach dem <strong>Stroke Index (SI)</strong> –
  einer Schwierigkeitsrangfolge der 18 Löcher, die auf jeder Scorekarte steht. SI 1 ist das schwerste Loch,
  SI 18 das leichteste.
</p>
<ul>
  <li><strong>Course Handicap 18:</strong> Du bekommst auf jedem Loch genau einen Schlag.</li>
  <li><strong>Course Handicap 24:</strong> Auf jedem Loch einen Schlag, plus einen zweiten auf den Löchern mit SI 1 bis 6.</li>
  <li><strong>Course Handicap 36:</strong> Zwei Schläge auf jedem Loch.</li>
  <li><strong>Course Handicap 54:</strong> Drei Schläge auf jedem Loch.</li>
</ul>
<p>
  Praktisch heißt das: Auf einem Par-4-Loch mit SI 3 und Course Handicap 24 darfst du sechs Schläge
  brauchen und hast das Loch trotzdem nach Vorgabe gespielt. Genau diese Rechnung nimmt dir der
  <a href="/tools/stableford-rechner.html">Rechner</a> Loch für Loch ab.
</p>

${h2('Die fünf häufigsten Missverständnisse', 'irrtuemer')}
${checklist([
  '<strong>„Schlechte Runden ruinieren mein Handicap.“</strong> Nein – nur die besten acht von zwanzig zählen. Eine Horrorrunde verschwindet einfach.',
  '<strong>„Ich muss erst gut sein, bevor ich gewertete Runden spiele.“</strong> Genau andersherum: Ohne gewertete Runden bleibst du bei 54 stehen, egal wie gut du wirst.',
  '<strong>„Platzreife ist ein Handicap.“</strong> Nein, die Platzreife ist die Spielberechtigung. Das Handicap beginnt danach bei 54.',
  '<strong>„Mein Handicap ist auf jedem Platz gleich.“</strong> Dein <em>Index</em> ja, deine <em>Vorgabenschläge</em> nicht – die hängen von Slope und Course Rating ab.',
  '<strong>„Ein hohes Handicap ist peinlich.“</strong> Über die Hälfte aller registrierten Golfer in Deutschland spielt mit einem zweistelligen Handicap. Handicap 54 heißt nur: Du hast angefangen.',
])}
`;

module.exports = article({
  href: '/einstieg/handicap-verstehen.html',
  kicker: 'Einstieg · System',
  title: 'Handicap 54 und das WHS verstehen',
  metaTitle: 'Golf Handicap 54 & World Handicap System einfach erklärt | Fairway54',
  description:
    'Handicap-Index, Course Handicap, Slope und Course Rating verständlich erklärt: Warum jeder bei 54 startet, wie sich das Handicap verbessert, was Handicap 36 konkret bedeutet und welche fünf Irrtümer sich hartnäckig halten.',
  lead:
    'Handicap-Index, Course Handicap, Slope, Course Rating – vier Begriffe, ein System. Hier steht, was du davon wirklich brauchst.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'trend', text: 'Mit Umrechnungstabelle' },
    { icon: 'target', text: 'Inklusive Rechner' },
  ],
  toc: [
    { label: 'Warum jeder bei 54 startet', id: 'start-54' },
    { label: 'Die vier Begriffe, die du brauchst', id: 'begriffe' },
    { label: 'Wie sich dein Handicap verbessert', id: 'verbessern' },
    { label: 'Was Handicap 36 konkret bedeutet', id: 'hcp-36' },
    { label: 'Vorgabenschläge verteilen', id: 'verteilung' },
    { label: 'Die fünf häufigsten Missverständnisse', id: 'irrtuemer' },
  ],
  content,
  faq: [
    {
      q: 'Wie schnell komme ich von Handicap 54 auf 36?',
      a: '<p>Mit regelmäßigem Training und mindestens einer gewerteten Runde pro Monat schaffen es die meisten in einer bis zwei Saisons. Der begrenzende Faktor ist selten die Technik, sondern die Anzahl der gespielten vorgabenwirksamen Runden – ohne sie bewegt sich der Index nicht, egal wie gut du auf der Range triffst.</p>',
    },
    {
      q: 'Kann sich mein Handicap auch verschlechtern?',
      a: '<p>Ja, aber gedämpft. Wenn schlechtere Runden ältere gute Runden aus dem 20er-Fenster verdrängen, steigt der Index. Das WHS begrenzt diese Verschlechterung allerdings auf 5,0 Schläge gegenüber deinem niedrigsten Index der letzten zwölf Monate.</p>',
    },
    {
      q: 'Was ist ein Score Differential?',
      a: '<p>Die platzunabhängige Umrechnung einer einzelnen Runde: (113 ÷ Slope) × (gespielte Schläge − Course Rating). Damit wird eine 105er-Runde auf einem sehr schweren Platz besser bewertet als eine 105er-Runde auf einem leichten. Genau das macht Ergebnisse über Plätze hinweg vergleichbar.</p>',
    },
    {
      q: 'Brauche ich eine App, um mein Handicap zu führen?',
      a: '<p>Nein – dein Club bzw. der DGV führt den Index offiziell. Apps und das DGV-Serviceportal sind bequem, um Runden einzugeben und den Stand zu sehen, aber verbindlich ist die Führung über deinen Heimatclub.</p>',
    },
  ],
  related: [
    { href: '/platz/vorgabenwirksame-runden.html', label: 'Vorgabenwirksame Runden & EDS' },
    { href: '/platz/zaehlweisen-stableford.html', label: 'Zählweisen & Stableford' },
    { href: '/tools/stableford-rechner.html', label: 'Stableford- & Handicap-Rechner' },
    { href: '/training/trainingsplan-54-auf-36.html', label: 'Trainingsplan: 54 auf 36' },
  ],
});
