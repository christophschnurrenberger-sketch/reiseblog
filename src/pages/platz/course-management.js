'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont, stats } = require('../../components');

const content = `
<p class="lead-p">
  Course Management ist der einzige Bereich im Golf, in dem du sofort besser wirst – ohne einen
  einzigen Schwung zu ändern. Zwei Spieler mit identischer Technik können auf demselben Platz zehn
  Schläge auseinanderliegen, allein weil einer bessere Entscheidungen trifft. Für Handicap 54 bis 36
  ist das der schnellste verfügbare Hebel.
</p>

${stats([
  { value: '8–12', label: 'Schläge Ersparnis', note: 'allein durch bessere Entscheidungen, ohne Technikänderung.' },
  { value: '7 von 10', label: 'Trefferquote', note: 'ist die Schwelle, ab der ein Schlag „im Repertoire“ ist.' },
  { value: '0', label: 'Heldenschläge', note: 'Der teuerste Schlagtyp im Anfängergolf.' },
])}

${h2('Die eine Regel, die alles verändert', 'grundregel')}
${callout(
  'Spiele nur Schläge, die du in 7 von 10 Fällen triffst',
  '<p>Das ist die vollständige Theorie des Course Managements für Anfänger. Alles Weitere sind Anwendungen dieser einen Regel. Wer sie konsequent befolgt, spielt auf Anhieb sechs bis zehn Schläge besser – ohne jede technische Veränderung.</p>',
  'tip'
)}
<p>
  Die Regel wirkt banal und wird trotzdem fast nie befolgt. Der Grund ist psychologisch: Wir erinnern
  uns an den einen großartigen Schlag über das Wasser, nicht an die sieben, die reingingen. Course
  Management ist deshalb weniger eine Frage des Wissens als der Disziplin.
</p>

${h2('Wo Anfänger ihre Schläge verlieren', 'verluste')}
${table({
  head: ['Verlustquelle', 'Schläge pro Runde', 'Lösung durch Course Management'],
  rows: [
    ['<strong>Verlorene Bälle und Aus</strong>', '6–10', 'Sicherere Zielwahl, kürzerer Schläger vom Tee'],
    ['<strong>Wasser und Bunker</strong>', '3–6', 'Nie über Hindernisse spielen, immer daneben'],
    ['<strong>Zu wenig Schläger</strong>', '3–5', 'Realistische Weiten kennen, einen Schläger mehr nehmen'],
    ['<strong>Schläge aus unmöglichen Lagen</strong>', '2–5', 'Seitlich herausspielen statt Heldenschlag'],
    ['<strong>3-Putts</strong>', '4–8', 'Auf die richtige Grünseite anspielen'],
  ],
  note: 'Zusammen sind das 18 bis 34 Schläge pro Runde – ein erheblicher Teil davon lässt sich ohne jede Technikverbesserung einsparen.',
})}

${h2('Die sechs Entscheidungsregeln', 'regeln')}
${steps([
  {
    title: 'Vom Tee: das breiteste Ziel, nicht das weiteste',
    meta: 'Spart 4–8 Schläge',
    text: 'Der Abschlag hat genau eine Aufgabe: den Ball ins Spiel bringen. Wähle den Schläger, mit dem du am zuverlässigsten auf der Bahn landest – meist ein Holz 5, ein Hybrid oder sogar ein Eisen 7. Zwanzig Meter weniger Weite kosten dich fast nichts, ein Ball im Aus kostet zwei Schläge.',
    list: [
      'Ziele auf die breiteste Stelle des Fairways, nicht auf die kürzeste Linie',
      'Bei engen Löchern bewusst kürzer spielen',
      'Vom Tee immer weg von der Seite zielen, auf der Aus oder Wasser liegt',
    ],
  },
  {
    title: 'Rechne mit drei Schlägen zum Grün, nicht mit zwei',
    meta: 'Spart 3–5 Schläge',
    text: 'Bei Handicap 36 brauchst du auf einem Par 4 sechs Schläge, um nach Vorgabe zu spielen. Du hast also Zeit. Statt den zweiten Schlag mit dem Holz 3 über 190 Meter zu erzwingen, spielst du zweimal 100 Meter mit dem Eisen 7 – und liegst mit dem dritten Schlag auf dem Grün.',
    list: [
      'Par 4 = drei Schläge zum Grün plus zwei Putts',
      'Par 5 = vier Schläge zum Grün plus zwei Putts',
      'Das ist kein defensives Spiel, sondern das rechnerisch richtige',
    ],
  },
  {
    title: 'Nie über ein Hindernis, immer daneben',
    meta: 'Spart 3–6 Schläge',
    text: 'Wasser, Bunker, tiefes Rough: Der Umweg kostet dich einen halben Schlag, der Versuch im Schnitt zwei. Diese Rechnung geht bei Handicap 54 bis 36 immer zugunsten des Umwegs aus – ausnahmslos.',
    list: [
      'Vor Wasser bewusst kurz bleiben und daran vorbeispielen',
      'Grünbunker umspielen, statt sie zu überfliegen',
      'Der lange Weg ist der kurze Weg',
    ],
  },
  {
    title: 'Spiele auf die Grünmitte, nie auf die Fahne',
    meta: 'Spart 2–4 Schläge',
    text: 'Fahnen stehen oft nah am Rand, hinter Bunkern oder auf Grünplateaus. Die Grünmitte ist das größte Ziel und verzeiht Streuung in alle Richtungen. Ein Ball 12 Meter neben der Fahne, aber auf dem Grün, ist deutlich besser als einer 5 Meter neben der Fahne im Bunker.',
  },
  {
    title: 'Aus schlechten Lagen: seitlich raus',
    meta: 'Spart 2–5 Schläge',
    text: 'Ball im Gebüsch, hinter einem Baum, im tiefen Rough? Dann lautet die einzige Frage: Wie komme ich mit einem Schlag zurück ins Spiel? Nicht: Wie komme ich zum Grün? Ein Schlag seitlich aufs Fairway kostet dich einen Schlag. Drei Versuche durch eine Lücke kosten dich drei.',
    list: [
      'Faustregel: Wenn die Lücke schmaler ist als dein Bag breit, spielst du seitlich',
      'Denk daran: Ein unspielbarer Ball kostet ebenfalls nur einen Strafschlag',
    ],
  },
  {
    title: 'Zum Grün: einen Schläger mehr',
    meta: 'Spart 2–3 Schläge',
    text: 'Fast alle Anfänger überschätzen ihre Weiten um 15 bis 25 Meter, weil sie sich an ihren besten Schlag erinnern statt an den Durchschnitt. Dazu kommt: Hinter dem Grün ist meist mehr Platz als davor, weil Bunker typischerweise vorne liegen. Nimm im Zweifel den längeren Schläger und schwinge ruhiger.',
  },
])}

${h2('Die Fünf-Sekunden-Frage vor jedem Schlag', 'frage')}
<p>
  Bevor du den Schläger ziehst, beantworte drei Fragen. Das dauert fünf Sekunden und ist das gesamte
  Course Management in der Praxis:
</p>
${checklist([
  '<strong>1. Wo will ich nicht hin?</strong> Identifiziere das Problem – Wasser links, Aus rechts, Bunker vor dem Grün.',
  '<strong>2. Wo ist der sicherste Landebereich?</strong> Wähle das breiteste Ziel, das von diesem Problem am weitesten weg ist.',
  '<strong>3. Welchen Schläger treffe ich dorthin in 7 von 10 Fällen?</strong> Nicht: Womit komme ich am weitesten?',
])}
${callout(
  'Der Perspektivwechsel',
  '<p>Gute Spieler denken darüber nach, <strong>wo der Ball nicht hinsoll</strong>. Anfänger denken darüber nach, wo er hinsoll. Das klingt nach einer Nuance, verändert aber jede einzelne Entscheidung auf der Runde.</p>',
  'info'
)}

${h2('Bogey-Golf als Strategie', 'bogey-golf')}
<p>
  Für Handicap 36 ist Doppelbogey auf jedem Loch das Ziel. Das bedeutet konkret:
</p>
${table({
  head: ['Loch', 'Par', 'Dein Ziel', 'Aufteilung'],
  rows: [
    ['Par 3', '3', '5 Schläge', 'Abschlag + Chip + 3 Putts oder Abschlag + 2 Chips + 2 Putts'],
    ['Par 4', '4', '6 Schläge', '3 Schläge zum Grün + 3 Putts, oder 4 + 2'],
    ['Par 5', '5', '7 Schläge', '5 Schläge zum Grün + 2 Putts'],
  ],
  note: 'Auf einem Par 4 hast du also drei volle Schläge Zeit für 350 Meter. Das sind gut 115 Meter pro Schlag – eine Distanz, die praktisch jeder Anfänger mit dem Eisen 7 erreicht.',
})}
${callout(
  'Warum das befreiend ist',
  '<p>Sobald du akzeptierst, dass Doppelbogey ein <strong>gutes</strong> Ergebnis ist, verschwindet der Druck, weit zu schlagen. Und ohne diesen Druck triffst du besser. Der häufigste Grund für Fehlschläge bei Anfängern ist der Versuch, mehr Weite zu erzwingen, als der Schwung hergibt.</p>',
  'tip'
)}

${h2('Die typischen Heldenschläge', 'heldenschlaege')}
${doDont({
  doTitle: 'Die kluge Entscheidung',
  doItems: [
    'Vor dem Wasser kurz bleiben und mit dem dritten Schlag aufs Grün.',
    'Seitlich aus dem Gebüsch aufs Fairway.',
    'Vom Tee das Hybrid statt des Drivers auf enger Bahn.',
    'Auf die Grünmitte spielen, auch wenn die Fahne links steht.',
    'Bei Gegenwind zwei Schläger mehr und ruhiger schwingen.',
  ],
  dontTitle: 'Der Heldenschlag – und was er kostet',
  dontItems: [
    '„Das Wasser schaffe ich mit dem Holz 3.“ → Trefferquote 20 %, Kosten 2 Schläge.',
    '„Durch die Lücke zwischen den Bäumen.“ → Trefferquote 25 %, Kosten 2–3 Schläge.',
    '„Der Driver geht schon.“ → auf enger Bahn Trefferquote 30 %, Kosten 2 Schläge.',
    '„Direkt an die Fahne hinter dem Bunker.“ → Trefferquote 15 %, Kosten 2 Schläge.',
    '„Aus dem Bunker direkt aufs Grün an die Fahne.“ → Trefferquote 20 %, Kosten 2 Schläge.',
  ],
})}

${h2('Vor der Runde: zwei Minuten Vorbereitung', 'vorbereitung')}
${checklist([
  '<strong>Scorekarte ansehen.</strong> Wo sind die Par 3? Wo die langen Par 4? Das strukturiert die Runde im Kopf.',
  '<strong>Stroke Index prüfen.</strong> Auf den Löchern mit SI 1 bis 4 darfst du entspannt sein – dort bekommst du die meisten Vorgabenschläge.',
  '<strong>Deine Weitenkarte einstecken.</strong> Die Durchschnittsweiten deiner Schläger, nicht die Bestweiten.',
  '<strong>Einen Plan für den ersten Abschlag machen.</strong> Der nervöseste Schlag der Runde sollte der am besten vorbereitete sein.',
  '<strong>Windrichtung feststellen.</strong> Kostet zehn Sekunden und beeinflusst jede Schlägerwahl.',
])}
${callout(
  'Der Test für die nächste Runde',
  '<p>Spiel eine komplette Runde mit einer einzigen Regel: <strong>kein Schlag, den du nicht in sieben von zehn Fällen triffst.</strong> Kein Driver auf engen Bahnen, kein Schlag über Wasser, kein Versuch durch eine Baumlücke. Vergleiche das Ergebnis mit deiner letzten Runde – der Unterschied überrascht die meisten Anfänger erheblich.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/platz/course-management.html',
  kicker: 'Auf dem Platz · Taktik',
  title: 'Course Management',
  metaTitle: 'Course Management für Anfänger: 10 Schläge ohne Technikänderung | Fairway54',
  description:
    'Course Management für Handicap 54 bis 36: die sechs Entscheidungsregeln, wo Anfänger ihre Schläge verlieren, Bogey-Golf als Strategie und warum Heldenschläge im Schnitt zwei Schläge kosten.',
  lead:
    'Ohne einen einzigen Schwung zu ändern acht bis zwölf Schläge sparen – allein durch bessere Entscheidungen auf dem Platz.',
  meta: [
    { icon: 'clock', text: '10 Minuten Lesezeit' },
    { icon: 'trend', text: '8–12 Schläge Ersparnis' },
    { icon: 'target', text: 'Ohne Technikänderung' },
  ],
  toc: [
    { label: 'Die eine Regel', id: 'grundregel' },
    { label: 'Wo Anfänger Schläge verlieren', id: 'verluste' },
    { label: 'Die sechs Entscheidungsregeln', id: 'regeln' },
    { label: 'Die Fünf-Sekunden-Frage', id: 'frage' },
    { label: 'Bogey-Golf als Strategie', id: 'bogey-golf' },
    { label: 'Die typischen Heldenschläge', id: 'heldenschlaege' },
  ],
  content,
  faq: [
    {
      q: 'Was ist Course Management?',
      a: '<p>Die Kunst, auf dem Platz die richtigen Entscheidungen zu treffen: welchen Schläger, welches Ziel, welches Risiko. Für Handicap 54 bis 36 lässt sich damit ohne jede Technikänderung acht bis zwölf Schläge pro Runde sparen – der schnellste verfügbare Hebel.</p>',
    },
    {
      q: 'Soll ich als Anfänger den Driver vom Tee spielen?',
      a: '<p>Auf breiten Bahnen ohne Wasser oder Aus gerne. Auf engen Bahnen nicht. Die Frage ist nicht, was am weitesten fliegt, sondern womit du am zuverlässigsten auf der Bahn landest. Zwanzig Meter weniger Weite kosten fast nichts, ein Ball im Aus kostet zwei Schläge.</p>',
    },
    {
      q: 'Soll ich auf die Fahne oder auf die Grünmitte spielen?',
      a: '<p>Auf die Grünmitte, praktisch immer. Fahnen stehen oft nah am Rand oder hinter Bunkern. Die Grünmitte ist das größte Ziel und verzeiht Streuung in alle Richtungen. Ein Ball zwölf Meter neben der Fahne auf dem Grün schlägt einen fünf Meter neben der Fahne im Bunker deutlich.</p>',
    },
    {
      q: 'Was mache ich, wenn mein Ball hinter einem Baum liegt?',
      a: '<p>Seitlich zurück aufs Fairway spielen. Die Frage lautet nicht „Wie komme ich zum Grün?“, sondern „Wie komme ich mit einem Schlag zurück ins Spiel?“. Faustregel: Ist die Lücke schmaler als dein Bag breit, spielst du seitlich heraus. Auch ein unspielbarer Ball kostet nur einen Strafschlag.</p>',
    },
    {
      q: 'Wie viele Schläge sollte ich für ein Par 4 einplanen?',
      a: '<p>Bei Handicap 36 sechs: drei Schläge zum Grün und drei Putts, oder vier zum Grün und zwei Putts. Das bedeutet, du hast für 350 Meter drei volle Schläge Zeit – gut 115 Meter pro Schlag, was praktisch jeder Anfänger mit dem Eisen 7 erreicht. Diese Rechnung nimmt enorm viel Druck.</p>',
    },
  ],
  related: [
    { href: '/training/trainingsplan-54-auf-36.html', label: 'Trainingsplan: 54 auf 36' },
    { href: '/platz/zaehlweisen-stableford.html', label: 'Zählweisen & Stableford' },
    { href: '/training/kurzspiel-chippen-pitchen.html', label: 'Kurzspiel: Chippen & Pitchen' },
  ],
});
