'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont, stats } = require('../../components');

const content = `
<p class="lead-p">
  Über den Golfschwung ist mehr geschrieben worden als über jede andere Sportbewegung – und genau
  darin liegt das Problem für Anfänger. Wer zwanzig Schwunggedanken im Kopf hat, bewegt sich steif.
  Dieser Artikel reduziert die Bewegung auf sechs Checkpunkte und sagt dir zu jedem, woran du merkst,
  dass er nicht stimmt.
</p>

${callout(
  'Die wichtigste Erkenntnis vorweg',
  '<p>Ein Golfschwung besteht aus <strong>einem</strong> Gedanken pro Übungseinheit, nicht aus sechs. Die Checkpunkte unten sind eine Landkarte, keine Checkliste zum Abarbeiten. Nimm dir einen vor, schlage fünfzig Bälle damit, und lass die anderen fünf in Ruhe.</p>',
  'warn'
)}

${stats([
  { value: '1', label: 'Schwunggedanke', note: 'pro Trainingseinheit – mehr überlastet die Bewegungssteuerung.' },
  { value: '3:1', label: 'Rhythmus', note: 'Rückschwung dreimal so lang wie der Durchschwung.' },
  { value: '80 %', label: 'Kraft', note: 'ist die Geschwindigkeit, bei der du am weitesten schlägst.' },
])}

${h2('Die Grundidee: eine Drehung, kein Schlag', 'grundidee')}
<p>
  Der häufigste Denkfehler von Einsteigern: Sie versuchen, den Ball zu <em>schlagen</em> – mit Armen und
  Händen, aus der Kraft heraus. Der Golfschwung ist aber eine <strong>Rotation des Körpers</strong>, bei
  der die Arme mitgenommen werden. Der Schlägerkopf beschleunigt, weil sich der Rumpf dreht, nicht weil
  du zuschlägst.
</p>
<p>
  Ein einfaches Bild: Stell dir vor, du wringst ein nasses Handtuch aus. Der Oberkörper dreht gegen die
  Hüfte, spannt sich auf und entlädt sich dann. Die Hände tun dabei fast nichts – sie halten nur fest.
</p>
${callout(
  'Der Test',
  '<p>Kreuze die Arme vor der Brust, halte einen Schläger quer über die Schultern und drehe in Ansprechposition nach hinten und vorn. Das ist der Golfschwung. Alles Weitere ist nur die Frage, wie die Arme und der Schläger dabei mitkommen.</p>',
  'tip'
)}

${h2('Die sechs Checkpunkte', 'checkpunkte')}
${steps([
  {
    title: 'Setup',
    meta: 'Checkpunkt 1 · Ausgangsposition',
    text: 'Alles beginnt hier. Griff in den Fingern, aus der Hüfte gebeugt, Arme hängen locker, Gewicht auf den Fußballen, Schultern parallel zur Ziellinie. Ausführlich steht das unter Grundlagen: Griff, Stand, Setup.',
    list: [
      '<strong>Woran du Fehler merkst:</strong> Du musst nach dem Ball greifen oder stehst zu nah dran.',
      '<strong>Korrektur:</strong> Arme locker fallen lassen – wo die Hände landen, ist der richtige Abstand.',
    ],
  },
  {
    title: 'Take-Away',
    meta: 'Checkpunkt 2 · Die ersten 30 Zentimeter',
    text: 'Der Schläger geht am Anfang in einem Stück zurück: Schultern, Arme und Schläger bewegen sich gemeinsam, die Handgelenke bleiben passiv. Diese ersten 30 Zentimeter entscheiden über die gesamte Schwungebene.',
    list: [
      '<strong>Woran du Fehler merkst:</strong> Der Schläger zuckt sofort nach innen oder die Handgelenke knicken früh ab.',
      '<strong>Korrektur:</strong> Leg einen Alignment Stick oder einen Schläger 30 cm hinter den Ball auf die Ziellinie. Der Schlägerkopf soll darüberlaufen, nicht innen daran vorbei.',
    ],
  },
  {
    title: 'Höchster Punkt',
    meta: 'Checkpunkt 3 · Ende des Rückschwungs',
    text: 'Die Schultern haben sich etwa 90 Grad gedreht, die Hüfte etwa 45. Das Gewicht ist überwiegend auf dem hinteren Fuß. Der vordere Arm ist gestreckt, aber nicht durchgedrückt. Wichtig: Ein kürzerer, kontrollierter Rückschwung ist besser als ein langer, bei dem du das Gleichgewicht verlierst.',
    list: [
      '<strong>Woran du Fehler merkst:</strong> Die hintere Ferse hebt stark ab, der Kopf wandert seitlich, oder du spürst die Drehung nur im Rücken statt im Rumpf.',
      '<strong>Korrektur:</strong> Nimm drei Viertel Rückschwung. Als Anfänger verlierst du dadurch fast keine Weite und gewinnst enorm an Konstanz.',
    ],
  },
  {
    title: 'Übergang und Abschwung',
    meta: 'Checkpunkt 4 · Die Reihenfolge zählt',
    text: 'Der Abschwung beginnt <strong>von unten</strong>: zuerst verlagert sich das Gewicht auf den vorderen Fuß, dann dreht die Hüfte, dann folgen Oberkörper, Arme und zuletzt der Schläger. Genau diese Reihenfolge ist das, was Profis von Amateuren unterscheidet – und was Anfänger fast immer umdrehen.',
    list: [
      '<strong>Woran du Fehler merkst:</strong> Der klassische „Over the Top“ – von oben kommen die Arme zuerst, der Schläger fällt außen an die Ballbahn, es entsteht ein Slice.',
      '<strong>Korrektur:</strong> Übe halbe Schwünge und starte den Abschwung bewusst mit einem kleinen Schritt des Gewichts nach vorn, bevor die Arme sich bewegen.',
    ],
  },
  {
    title: 'Treffmoment',
    meta: 'Checkpunkt 5 · Der einzige Punkt, der wirklich zählt',
    text: 'Bei Eisen wird der Ball <strong>vor</strong> dem tiefsten Punkt des Schwungbogens getroffen – der Schläger geht also nach dem Ball in den Boden, nicht davor. Die Hände sind im Treffmoment leicht vor dem Ball, das Gewicht überwiegend vorn.',
    list: [
      '<strong>Woran du Fehler merkst:</strong> Divot vor dem Ball (fett getroffen) oder gar kein Bodenkontakt und ein flach rollender Ball (getoppt).',
      '<strong>Korrektur:</strong> Leg ein Tee 5 cm vor den Ball auf der Ziellinie. Ziel: Ball treffen, dann das Tee. Die beste Einzelübung gegen fette Schläge.',
    ],
  },
  {
    title: 'Finish',
    meta: 'Checkpunkt 6 · Das Ergebnis, nicht die Ursache',
    text: 'Am Ende stehst du aufrecht und ausbalanciert auf dem vorderen Fuß, die Brust zeigt zum Ziel, die hintere Fußspitze steht auf. Das Finish lässt sich nicht erzwingen – aber es ist der ehrlichste Indikator: Wer ausbalanciert im Finish steht, hatte einen kontrollierten Schwung.',
    list: [
      '<strong>Woran du Fehler merkst:</strong> Du kippst nach hinten oder musst einen Ausfallschritt machen.',
      '<strong>Korrektur:</strong> Halte das Finish drei Sekunden lang. Wenn das nicht geht, schwingst du zu hart.',
    ],
  },
])}

${h2('Rhythmus schlägt Kraft', 'rhythmus')}
<p>
  Die häufigste Ursache für schlechte Schläge bei Anfängern ist nicht mangelnde Technik, sondern zu viel
  Tempo im Abschwung. Wer aus voller Kraft schlägt, verliert die Reihenfolge – und mit ihr den Treffpunkt.
</p>
${table({
  head: ['Was du versuchst', 'Was passiert', 'Was du stattdessen tun solltest'],
  rows: [
    ['100 % Kraft', 'Fehltreffer, Slice, Balanceverlust', '80 % – und du schlägst tatsächlich weiter'],
    ['Schneller Rückschwung', 'Keine Zeit für den Übergang, Arme übernehmen', 'Rückschwung dreimal so lang wie der Durchschwung'],
    ['Fest zupacken', 'Verkrampfte Unterarme, langsamer Schlägerkopf', 'Griffdruck 3 von 10'],
    ['Auf den Ball starren', 'Verspannter Nacken, blockierte Drehung', 'Locker auf den Ball schauen, Kopf darf mitdrehen'],
  ],
})}
${callout(
  'Die Rhythmus-Übung',
  '<p>Zähl beim Schwingen laut: „Eins – und – zwei“. „Eins“ ist der Beginn des Rückschwungs, „und“ der höchste Punkt, „zwei“ der Treffmoment. Der Rückschwung dauert also etwa dreimal so lang wie der Abschwung. Klingt banal, ist aber die Übung, die bei Anfängern am schnellsten wirkt.</p>',
  'tip'
)}

${h2('Die drei häufigsten Fehlschläge und ihre Ursachen', 'fehlschlaege')}
${h3('Slice – der Ball kurvt scharf nach rechts', 'slice')}
<p>
  Der mit Abstand häufigste Fehlschlag im Amateurgolf. Physikalisch entsteht er, wenn die Schlagfläche
  im Treffmoment relativ zur Schwungbahn offen steht. Die drei Ursachen in der Reihenfolge ihrer Häufigkeit:
</p>
${checklist([
  '<strong>Zu schwacher Griff.</strong> Du siehst weniger als zwei Knöchel der Führungshand. Dreh beide Hände etwas nach rechts (Rechtshänder).',
  '<strong>Over the Top.</strong> Der Abschwung startet mit den Armen statt mit dem Gewicht. Übe halbe Schwünge mit bewusster Gewichtsverlagerung zuerst.',
  '<strong>Falsche Ausrichtung.</strong> Wer nach links zielt, um den Slice auszugleichen, verstärkt ihn – die Schwungbahn wird noch stärker von außen nach innen.',
])}
${h3('Topfen – der Ball rollt flach über den Boden', 'top')}
${checklist([
  '<strong>Aufrichten während des Schwungs.</strong> Der häufigste Grund. Der Wirbelsäulenwinkel aus dem Setup muss bis nach dem Treffmoment erhalten bleiben.',
  '<strong>Ball zu weit hinten im Stand</strong> oder zu nah am Körper.',
  '<strong>Versuch, den Ball „hochzuheben“.</strong> Genau das Gegenteil ist richtig: Du triffst nach unten, das Loft des Schlägers erzeugt die Höhe.',
])}
${h3('Fett getroffen – der Schläger gräbt sich vor dem Ball ein', 'fett')}
${checklist([
  '<strong>Gewicht bleibt hinten.</strong> Im Treffmoment sollten etwa 70 bis 80 Prozent des Gewichts auf dem vorderen Fuß liegen.',
  '<strong>Ball zu weit vorn im Stand.</strong>',
  '<strong>Zu früh entladene Handgelenke</strong> („Casting“) – der Schläger erreicht seinen tiefsten Punkt vor dem Ball.',
])}

${h2('So übst du den Schwung sinnvoll', 'ueben')}
${doDont({
  doTitle: 'So wird die Bewegung besser',
  doItems: [
    'Ein Schwunggedanke pro Einheit. Konsequent.',
    'Halbe und Dreiviertel-Schwünge – sie bauen die Bewegung sauberer auf als volle.',
    'Alignment Sticks bei jeder Range-Session.',
    'Alle zwei Wochen von hinten filmen, immer aus derselben Position.',
    'Zwischen jedem Ball 15 Sekunden Pause und eine Pre-Shot-Routine.',
    'Zwei bis drei Pro-Stunden pro Jahr – das ist die effizienteste Investition überhaupt.',
  ],
  dontTitle: 'So zementierst du Fehler',
  dontItems: [
    'Hundert Bälle in zwanzig Minuten schlagen.',
    'Nur mit dem Driver üben, weil es Spaß macht.',
    'Nach jedem schlechten Schlag die Technik ändern.',
    'Fünf YouTube-Tipps gleichzeitig umsetzen.',
    'Ohne Ziel schlagen – jeder Ball braucht ein Ziel.',
    'Mit vollem Krafteinsatz üben, wenn der Treffpunkt noch nicht sitzt.',
  ],
})}
${callout(
  'Was ein Pro leistet, was ein Video nicht kann',
  '<p>Videos erklären dir, <em>was</em> passieren soll. Ein Pro sieht, <em>was bei dir</em> passiert – und das ist fast nie das, was du selbst vermutest. Zwei bis drei Einzelstunden im ersten Jahr sind die günstigste und wirksamste Investition in dein Handicap, deutlich vor jeder Ausrüstung.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/training/golfschwung.html',
  kicker: 'Training · Technik',
  title: 'Der Golfschwung Schritt für Schritt',
  metaTitle: 'Golfschwung lernen: 6 Checkpunkte für Anfänger | Fairway54',
  description:
    'Golfschwung für Anfänger verständlich erklärt: die sechs Checkpunkte von Setup bis Finish, woran du jeden Fehler erkennst, die Ursachen von Slice, Topfen und fetten Schlägen sowie die richtige Übungsmethode.',
  lead:
    'Sechs Checkpunkte statt zwanzig Schwunggedanken – mit dem jeweiligen Fehlerbild und der konkreten Korrektur.',
  meta: [
    { icon: 'clock', text: '11 Minuten Lesezeit' },
    { icon: 'target', text: '6 Checkpunkte' },
    { icon: 'alert', text: 'Slice, Top, Fett erklärt' },
  ],
  toc: [
    { label: 'Die Grundidee', id: 'grundidee' },
    { label: 'Die sechs Checkpunkte', id: 'checkpunkte' },
    { label: 'Rhythmus schlägt Kraft', id: 'rhythmus' },
    { label: 'Die drei häufigsten Fehlschläge', id: 'fehlschlaege' },
    { label: 'So übst du sinnvoll', id: 'ueben' },
  ],
  content,
  faq: [
    {
      q: 'Warum slice ich ständig?',
      a: '<p>Weil die Schlagfläche im Treffmoment relativ zur Schwungbahn offen steht. Die drei häufigsten Ursachen in dieser Reihenfolge: zu schwacher Griff (weniger als zwei sichtbare Knöchel der Führungshand), ein Abschwung, der mit den Armen statt mit dem Gewicht beginnt, und falsche Ausrichtung. Fang beim Griff an – das ist die schnellste Korrektur.</p>',
    },
    {
      q: 'Wie hoch soll ich den Schläger im Rückschwung nehmen?',
      a: '<p>So hoch, wie du die Balance halten kannst. Ein Dreiviertel-Rückschwung kostet dich als Anfänger kaum Weite, bringt aber deutlich mehr Konstanz. Der lange Rückschwung ist ein Ergebnis von Beweglichkeit, kein Ziel an sich – wer ihn erzwingt, verliert Gleichgewicht und Treffpunkt.</p>',
    },
    {
      q: 'Soll ich den Ball nach oben oder nach unten treffen?',
      a: '<p>Bei allen Eisen nach unten. Der Schläger trifft zuerst den Ball und geht danach in den Boden – deshalb liegt das Divot vor dem ursprünglichen Ballplatz. Die Höhe erzeugt das Loft des Schlägers, nicht dein Versuch zu heben. Nur beim Driver vom Tee triffst du den Ball im Aufwärtsschwung.</p>',
    },
    {
      q: 'Wie viel Kraft soll ich einsetzen?',
      a: '<p>Etwa 80 Prozent. Bei voller Kraft verliert fast jeder Anfänger die Reihenfolge der Bewegung – die Arme übernehmen, der Treffpunkt wandert, und der Ball fliegt kürzer als mit kontrollierten 80 Prozent. Ein guter Indikator: Wenn du das Finish nicht drei Sekunden halten kannst, war es zu viel.</p>',
    },
    {
      q: 'Wie lange dauert es, bis der Schwung sitzt?',
      a: '<p>Ein grundsätzlich funktionierender Schwung entsteht bei regelmäßigem Training in drei bis sechs Monaten. „Sitzen“ im Sinne von zuverlässig unter Druck dauert Jahre – aber das brauchst du für Handicap 36 auch nicht. Für 108 Schläge reicht ein Schwung, der siebenmal von zehn ordentlich trifft.</p>',
    },
  ],
  related: [
    { href: '/training/grundlagen-griff-stand.html', label: 'Grundlagen: Griff, Stand, Setup' },
    { href: '/training/driving-range.html', label: 'Driving Range richtig nutzen' },
    { href: '/training/trainingsplan-54-auf-36.html', label: 'Trainingsplan: 54 auf 36' },
  ],
});
