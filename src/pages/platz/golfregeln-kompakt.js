'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps } = require('../../components');

const content = `
<p class="lead-p">
  Das offizielle Regelwerk umfasst 24 Regeln auf über hundert Seiten. Für deine ersten zwei Jahre
  brauchst du davon zwölf Situationen – sie decken rund 95 Prozent aller Fälle ab, die dir auf einer
  Anfängerrunde tatsächlich begegnen. Hier stehen sie, in der Reihenfolge ihrer Häufigkeit.
</p>

${callout(
  'Der Grundsatz, aus dem sich fast alles ableitet',
  '<p><strong>Spiele den Platz, wie du ihn vorfindest, und den Ball, wie er liegt.</strong> Wo das nicht möglich oder unzumutbar ist, gibt es Erleichterungsverfahren – manche straflos, manche mit einem Strafschlag. Wer diesen Satz verstanden hat, kann sich die meisten Regeln herleiten.</p>',
  'tip'
)}

${h2('Die zwölf Situationen', 'situationen')}

${h3('1. Ball im Aus (weiße Pfähle)', 'aus')}
<p>
  Der Ball liegt außerhalb der Platzgrenze. <strong>Ein Strafschlag</strong> – und du musst den Schlag
  von der ursprünglichen Stelle wiederholen. Zusammen kostet dich das also zwei Schläge (Strafschlag
  plus verlorener Schlag).
</p>
${checklist([
  'Der Ball ist erst im Aus, wenn er <strong>vollständig</strong> außerhalb liegt.',
  'Maßgeblich ist die Linie zwischen den platzinneren Kanten der Pfähle auf Bodenhöhe.',
  '<strong>Praxistipp:</strong> Ahnst du beim Schlag, dass es knapp wird, spiele sofort einen provisorischen Ball.',
])}

${h3('2. Ball verloren', 'verloren')}
<p>
  Du hast <strong>drei Minuten</strong> Suchzeit, gerechnet ab dem Moment, in dem du oder jemand aus
  deiner Gruppe mit dem Suchen beginnt. Findest du ihn nicht, gilt dieselbe Regel wie beim Aus:
  ein Strafschlag, Wiederholung von der ursprünglichen Stelle.
</p>
${callout(
  'Die Anfänger-Erleichterung',
  '<p>Viele Anlagen erlauben eine örtliche Regel: Statt zurückzugehen, darfst du mit <strong>zwei Strafschlägen</strong> in Höhe der vermuteten Stelle am Fairwayrand droppen. Das spart erheblich Zeit und Nerven. Frag im Sekretariat, ob diese Regel bei euch gilt – auf Freizeitrunden ist sie ohnehin verbreitet.</p>',
  'info'
)}

${h3('3. Provisorischer Ball', 'provisorisch')}
<p>
  Der wichtigste Zeitsparer im Anfängergolf. Wenn dein Ball verloren oder im Aus sein <em>könnte</em>,
  spielst du sofort einen zweiten Ball von derselben Stelle.
</p>
${checklist([
  '<strong>Du musst es laut ankündigen:</strong> „Ich spiele einen provisorischen Ball.“',
  'Ohne Ankündigung ist der zweite Ball automatisch im Spiel – der erste gilt als verloren.',
  'Findest du den Originalball innerhalb von drei Minuten, spielst du mit diesem weiter.',
  'Findest du ihn nicht, spielst du mit dem provisorischen weiter, mit einem Strafschlag.',
])}

${h3('4. Penalty Area (rote und gelbe Pfähle)', 'penalty-area')}
<p>
  Meist Wasser, manchmal auch dichtes Gelände. Du darfst versuchen, den Ball zu spielen, wie er liegt
  (straflos) – oder du nimmst <strong>einen Strafschlag</strong> und wählst eine Erleichterung.
</p>
${table({
  head: ['Markierung', 'Erleichterungsmöglichkeiten', 'Praxis'],
  rows: [
    [
      '<strong>Gelb</strong>',
      'Schlagwiederholung oder rückwärts auf der Linie Loch–Kreuzungspunkt droppen',
      'Seltener; die Linie kann weit zurückführen',
    ],
    [
      '<strong>Rot</strong>',
      'Zusätzlich: <strong>seitlich zwei Schlägerlängen</strong> vom Kreuzungspunkt droppen, nicht näher zum Loch',
      'Die praktikabelste Variante – fast immer die richtige Wahl',
    ],
  ],
  note: 'Der Kreuzungspunkt ist die Stelle, an der der Ball zuletzt die Grenze der Penalty Area überquert hat – nicht die Stelle, an der er im Wasser liegt.',
})}

${h3('5. Unspielbarer Ball', 'unspielbar')}
<p>
  Du allein entscheidest, ob dein Ball unspielbar ist – überall auf dem Platz außer in einer Penalty
  Area. Es kostet <strong>einen Strafschlag</strong>, und du hast drei Optionen:
</p>
${checklist([
  '<strong>Schlagwiederholung</strong> von der vorherigen Stelle.',
  '<strong>Zwei Schlägerlängen</strong> seitlich droppen, nicht näher zum Loch.',
  '<strong>Rückwärts auf der Linie</strong> Loch–Ball beliebig weit zurück droppen.',
])}
<p>
  Für Anfänger ist das eine unterschätzte Regel: Ein Ball tief im Gebüsch kostet dich mit dieser Regel
  einen Schlag – ohne sie oft drei bis vier Versuche.
</p>

${h3('6. Boden in Ausbesserung und Hindernisse', 'straflos')}
<p>
  <strong>Straflose Erleichterung</strong> gibt es für: Boden in Ausbesserung (blau markiert),
  unbewegliche Hemmnisse (Wege, Sprinkler, Bänke, Schilder) und zeitweiliges Wasser (Pfützen nach
  Regen).
</p>
${steps([
  { title: 'Nächstgelegenen Punkt vollständiger Erleichterung bestimmen', text: 'Der Punkt, an dem die Behinderung wegfällt – nicht näher zum Loch und nicht in einer Penalty Area.' },
  { title: 'Erleichterungsbereich: eine Schlägerlänge', text: 'Von diesem Punkt aus, nicht näher zum Loch.' },
  { title: 'Droppen aus Kniehöhe', text: 'Seit 2019 wird aus Kniehöhe gedroppt, nicht mehr aus Schulterhöhe.' },
])}

${h3('7. Bunker', 'bunker')}
${checklist([
  '<strong>Verboten:</strong> Den Sand mit dem Schläger berühren, bevor du schlägst – auch nicht beim Rückschwung. Zwei Strafschläge.',
  '<strong>Erlaubt:</strong> Sich mit den Füßen eingraben, um festen Stand zu bekommen.',
  '<strong>Erlaubt:</strong> Lose Naturstoffe wie Blätter und Steine entfernen (seit 2019).',
  '<strong>Erleichterung:</strong> Mit zwei Strafschlägen darfst du außerhalb des Bunkers auf der Linie Loch–Ball droppen – die Rettung bei einem eingegrabenen Ball.',
  '<strong>Nach dem Schlag:</strong> harken. Das ist Etikette, keine Regel, aber wichtiger als die meisten Regeln.',
])}

${h3('8. Auf dem Grün', 'gruen')}
${table({
  head: ['Situation', 'Regel'],
  rows: [
    ['Ball markieren und aufnehmen', 'Erlaubt – vorher mit Marker markieren'],
    ['Ball reinigen', 'Auf dem Grün jederzeit erlaubt'],
    ['Pitchmarken reparieren', '<strong>Erlaubt und erwünscht</strong> – auch fremde, auch auf der Puttlinie'],
    ['Spikemarken reparieren', 'Seit 2019 erlaubt'],
    ['Fahne im Loch lassen beim Putten', 'Seit 2019 erlaubt – du entscheidest'],
    ['Ball trifft die eigene Fahne', 'Straflos'],
    ['Auf die Puttlinie eines Mitspielers treten', 'Kein Strafschlag, aber ein schwerer Etikette-Verstoß'],
  ],
})}

${h3('9. Lose Naturstoffe und bewegliche Hemmnisse', 'lose')}
<p>
  <strong>Lose Naturstoffe</strong> (Blätter, Zweige, Steine, Tannenzapfen) darfst du überall straflos
  entfernen. Bewegt sich der Ball dabei außerhalb des Grüns, gibt es allerdings einen Strafschlag.
  <strong>Bewegliche Hemmnisse</strong> (Rechen, Flaschen, Papier) darfst du immer entfernen – bewegt sich
  der Ball, wird er straflos zurückgelegt.
</p>

${h3('10. Falscher Ball gespielt', 'falscher-ball')}
<p>
  Zwei Strafschläge, und du musst mit deinem richtigen Ball weiterspielen. Deshalb ist das Markieren
  deines Balls mit einem eigenen Muster keine Spielerei, sondern praktische Notwendigkeit – gerade
  wenn mehrere Spieler dieselbe Marke spielen.
</p>

${h3('11. Ball bewegt sich versehentlich', 'bewegt')}
<p>
  Bewegst du deinen Ball versehentlich beim Suchen: <strong>straflos</strong> zurücklegen. Bewegt er sich
  von selbst (Wind, Gefälle), spielst du ihn von der neuen Stelle – ebenfalls straflos. Bewegst du ihn
  bei einem Probeschwung: ein Strafschlag, zurücklegen.
</p>

${h3('12. Höchstergebnis pro Loch', 'maximum')}
<p>
  Für die Handicap-Berechnung gilt immer das <strong>Nettodoppelbogey</strong> als Maximum: Par plus zwei
  Schläge plus deine Vorgabenschläge auf diesem Loch. Bei Stableford hebst du ohnehin auf, sobald kein
  Punkt mehr möglich ist. Ein Katastrophenloch kann deine Runde also nicht ruinieren.
</p>

${h2('Die Regelfragen, die Anfänger am häufigsten falsch beantworten', 'irrtuemer')}
${table({
  head: ['Verbreitete Annahme', 'Tatsächlich'],
  rows: [
    ['„Ich darf den Ball im Rough besser legen.“', 'Nein – nur wenn eine örtliche „Winterregel“ das ausdrücklich erlaubt.'],
    ['„Die Fahne muss beim Putten raus.“', 'Seit 2019 darfst du sie drin lassen. Du entscheidest.'],
    ['„Ich habe fünf Minuten Suchzeit.“', 'Seit 2019 sind es drei Minuten.'],
    ['„Aus Schulterhöhe droppen.“', 'Seit 2019 aus Kniehöhe.'],
    ['„Steine im Bunker darf ich nicht wegnehmen.“', 'Doch – lose Naturstoffe sind seit 2019 überall entfernbar.'],
    ['„Ein Mulligan ist erlaubt.“', 'Nur unter Freunden auf Freizeitrunden. In gewerteten Runden nie.'],
    ['„Ich muss jedes Loch ausspielen.“', 'Bei Stableford hebst du auf, sobald kein Punkt mehr möglich ist.'],
  ],
})}

${h2('Wenn du unsicher bist', 'unsicher')}
${checklist([
  '<strong>Frag deine Mitspieler.</strong> Auf Freizeitrunden ist das völlig normal und meist der schnellste Weg.',
  '<strong>Spiele zwei Bälle</strong> (nur im Zählspiel): einen nach deiner Auslegung, einen nach der Alternative. Kündige das vorher an und lass es nach der Runde im Sekretariat klären.',
  '<strong>Im Zweifel den Strafschlag nehmen.</strong> Ein Schlag mehr ist besser als eine Disqualifikation – und auf Freizeitrunden ohnehin bedeutungslos.',
  '<strong>Die offiziellen Regeln</strong> gibt der Deutsche Golf Verband als kostenlose App und als Broschüre heraus.',
])}
${callout(
  'Die Perspektive, die hilft',
  '<p>Regelkenntnis ist im Anfängergolf deutlich weniger wichtig als Etikette. Niemand nimmt es dir übel, wenn du eine Regel falsch anwendest – aber alle merken es, wenn du langsam spielst, Bunker nicht harkst oder Pitchmarken liegen lässt. Investiere deine Aufmerksamkeit entsprechend.</p>',
  'info'
)}
`;

module.exports = article({
  href: '/platz/golfregeln-kompakt.html',
  kicker: 'Auf dem Platz · Regeln',
  title: 'Golfregeln kompakt',
  metaTitle: 'Golfregeln für Anfänger: Die 12 wichtigsten Situationen | Fairway54',
  description:
    'Golfregeln für Anfänger verständlich: Aus, verlorener Ball, provisorischer Ball, Penalty Area, unspielbarer Ball, Bunker und Grün – die zwölf Situationen, die 95 Prozent aller Fälle abdecken.',
  lead:
    'Zwölf Situationen decken 95 Prozent aller Regelfälle einer Anfängerrunde ab – sortiert nach Häufigkeit, mit den verbreitetsten Irrtümern.',
  meta: [
    { icon: 'clock', text: '11 Minuten Lesezeit' },
    { icon: 'book', text: '12 Situationen' },
    { icon: 'info', text: 'Stand der Regeln 2019+' },
  ],
  toc: [
    { label: 'Die zwölf Situationen', id: 'situationen' },
    { label: 'Häufige Regel-Irrtümer', id: 'irrtuemer' },
    { label: 'Wenn du unsicher bist', id: 'unsicher' },
  ],
  content,
  faq: [
    {
      q: 'Wie lange darf ich meinen Ball suchen?',
      a: '<p>Drei Minuten, gerechnet ab dem Beginn der Suche. Früher waren es fünf – die Änderung kam 2019 und dient dem Spieltempo. Findest du den Ball nicht, kostet das einen Strafschlag und die Wiederholung des Schlags von der ursprünglichen Stelle.</p>',
    },
    {
      q: 'Was ist ein provisorischer Ball?',
      a: '<p>Ein Ersatzball, den du sofort spielst, wenn dein erster Ball verloren oder im Aus sein könnte. Du musst ihn laut ankündigen – ohne Ankündigung ist der zweite Ball automatisch im Spiel. Findest du den Originalball, spielst du mit diesem weiter; sonst mit dem provisorischen plus einem Strafschlag.</p>',
    },
    {
      q: 'Was kostet ein Ball im Wasser?',
      a: '<p>Einen Strafschlag. Bei roter Markierung darfst du zwei Schlägerlängen seitlich von der Stelle droppen, an der der Ball die Grenze überquert hat – nicht näher zum Loch. Bei gelber Markierung stehen dir nur Schlagwiederholung oder das Droppen rückwärts auf der Linie zur Verfügung.</p>',
    },
    {
      q: 'Darf die Fahne beim Putten im Loch bleiben?',
      a: '<p>Ja, seit der Regeländerung 2019. Du entscheidest selbst, ob du sie drin lässt oder ziehen lässt. Trifft dein Ball die Fahne, ist das straflos. Für Anfänger ist Drinlassen oft die bessere Wahl: Es spart Zeit und gibt eine bessere Orientierung.</p>',
    },
    {
      q: 'Was mache ich, wenn ich eine Regel nicht kenne?',
      a: '<p>Frag deine Mitspieler – das ist völlig normal. Im Zählspiel kannst du auch zwei Bälle spielen (einen nach jeder Auslegung), das vorher ankündigen und nach der Runde im Sekretariat klären lassen. Im Zweifel nimmst du lieber einen Strafschlag zu viel als einen zu wenig.</p>',
    },
  ],
  related: [
    { href: '/platz/etikette.html', label: 'Etikette & Knigge' },
    { href: '/platz/erste-runde.html', label: 'Die erste Runde' },
    { href: '/einstieg/golf-glossar.html', label: 'Golf-Glossar A bis Z' },
  ],
});
