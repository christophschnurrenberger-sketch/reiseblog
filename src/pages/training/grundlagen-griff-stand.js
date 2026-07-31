'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont, stats } = require('../../components');

const content = `
<p class="lead-p">
  Schwunganalysen kommen immer wieder zum selben Ergebnis: Die meisten Anfängerfehler entstehen, bevor
  sich der Schläger überhaupt bewegt. Griff, Stand und Ausrichtung sind statisch, dauern zehn Sekunden
  und lassen sich zu Hause vor dem Spiegel korrigieren – trotzdem verbringen die meisten Einsteiger
  ihre Zeit damit, den Schwung zu reparieren, dessen Fehler im Setup angelegt sind.
</p>

${stats([
  { value: '80 %', label: 'der Fehler', note: 'entstehen im Setup, nicht in der Bewegung.' },
  { value: '3 von 10', label: 'Griffdruck', note: 'Fest genug für Kontrolle, locker genug für Tempo.' },
  { value: '2–3', label: 'sichtbare Knöchel', note: 'an der Führungshand – die einfachste Griffkontrolle.' },
])}

${h2('Der Griff: Ursache Nummer eins für den Slice', 'griff')}
<p>
  Der Slice – der Ball kurvt beim Rechtshänder stark nach rechts – ist der häufigste Fehlschlag im Golf.
  Seine Hauptursache liegt fast immer im Griff: Wenn die Führungshand zu weit „unter“ dem Schläger liegt
  (ein sogenannt schwacher Griff), lässt sich die Schlagfläche im Treffmoment kaum schließen.
</p>

${h3('Schritt für Schritt zum korrekten Griff', 'griff-anleitung')}
${steps([
  {
    title: 'Führungshand anlegen',
    meta: 'Rechtshänder: linke Hand',
    text: 'Der Schläger liegt diagonal in den Fingern, nicht in der Handfläche – von der Basis des Zeigefingers bis zur Wurzel des kleinen Fingers. Das ist der Punkt, an dem die meisten Anfänger den ersten Fehler machen: Sie greifen wie einen Hammer, mit dem Schaft quer durch die Handfläche.',
    list: [
      'Daumen liegt leicht rechts der Schaftmitte (Rechtshänder)',
      'Von oben siehst du <strong>zwei bis drei Knöchel</strong>',
      'Das V zwischen Daumen und Zeigefinger zeigt Richtung rechte Schulter',
    ],
  },
  {
    title: 'Zweite Hand ergänzen',
    meta: 'Rechtshänder: rechte Hand',
    text: 'Die Handfläche der unteren Hand zeigt zum Ziel. Der Daumen der oberen Hand verschwindet in der Handfläche der unteren. Beide Hände arbeiten als Einheit, nicht als zwei separate Greifer.',
    list: [
      'Das V der unteren Hand zeigt ebenfalls Richtung rechte Schulter',
      'Beide Handflächen zeigen zueinander',
    ],
  },
  {
    title: 'Verbindungsart wählen',
    meta: 'Drei Varianten',
    text: 'Interlocking (kleiner Finger verhakt sich mit Zeigefinger), Overlapping (kleiner Finger liegt auf dem Zeigefinger) oder Baseball-Griff (alle zehn Finger am Schläger). Für Anfänger mit kleineren Händen oder wenig Handkraft funktioniert der Baseball-Griff oft am besten – er ist nicht „falsch“, nur unüblich.',
  },
  {
    title: 'Griffdruck einstellen',
    meta: 'Der unterschätzte Punkt',
    text: 'Auf einer Skala von 1 bis 10 gehörst du bei etwa 3. Fest genug, dass der Schläger nicht wandert, locker genug, dass die Unterarme entspannt bleiben. Zu fester Griff verkrampft die Muskulatur, verkürzt den Rückschwung und bremst die Schlägerkopfgeschwindigkeit.',
  },
])}
${callout(
  'Selbsttest für den Griffdruck',
  '<p>Halte den Schläger waagerecht vor dich und lass jemanden vorsichtig am Kopf ziehen. Bei richtigem Druck rutscht der Schläger leicht, ohne dass du reflexhaft fester zupackst. Alternativ: Wenn deine Unterarme nach zwanzig Bällen brennen, greifst du zu fest.</p>',
  'tip'
)}

${h2('Der Stand: aufrecht, aber gebeugt', 'stand')}
<p>
  Die häufigsten Fehler beim Stand sind zu aufrecht (dann fehlt der Platz für die Arme) oder zu stark
  gebeugt (dann kippt der Oberkörper während des Schwungs). Der richtige Weg dorthin ist erstaunlich
  einfach:
</p>
${steps([
  {
    title: 'Aufrecht hinstellen',
    text: 'Schläger vor dem Körper, Arme ausgestreckt, Beine gerade. Füße schulterbreit auseinander.',
  },
  {
    title: 'Aus der Hüfte beugen – nicht aus dem Rücken',
    text: 'Schieb das Gesäß nach hinten, als würdest du dich an eine Wand hinter dir anlehnen. Der Rücken bleibt gerade, der Oberkörper neigt sich etwa 30 bis 40 Grad nach vorn.',
  },
  {
    title: 'Knie leicht beugen',
    text: 'Nur so viel, dass die Knie nicht durchgestreckt sind. Zu tiefe Kniebeugung ist ein klassischer Anfängerfehler – Golf ist keine Kniebeuge.',
  },
  {
    title: 'Arme fallen lassen',
    text: 'Die Arme hängen locker senkrecht nach unten. Wo die Hände landen, ist der richtige Abstand zum Ball. Du musst nicht nach dem Ball greifen, und du solltest ihm auch nicht zu nah stehen.',
  },
  {
    title: 'Gewicht verteilen',
    text: 'Etwa 50 zu 50 auf beide Füße, und innerhalb des Fußes auf dem Ballen, nicht auf der Ferse. Ein leichtes Vorlehnen wie beim Absprung – nicht wie beim Zurückweichen.',
  },
])}

${h2('Ballposition: Sie ändert sich mit dem Schläger', 'ballposition')}
${table({
  head: ['Schläger', 'Ballposition', 'Grund'],
  rows: [
    ['Wedges (SW, PW)', 'Mitte des Stands', 'Steiler Schlagwinkel, Ball wird nach unten getroffen'],
    ['Kurze Eisen (9, 8)', 'Knapp vor der Mitte', 'Leicht abwärts treffender Schwung'],
    ['Mittlere Eisen (7, 6)', 'Etwa 5 cm vor der Mitte', 'Flacherer Schwungbogen'],
    ['Hybrid / Fairwayholz', 'Zwei Ballbreiten vor der Mitte', 'Ball wird gestreift, nicht ausgegraben'],
    ['Driver (vom Tee)', 'Innenseite der Führungsferse', 'Ball wird im Aufwärtsschwung getroffen'],
  ],
  note: 'Praktischer Merksatz: Je länger der Schläger, desto weiter vorn liegt der Ball. Die hintere Fußposition bleibt dabei weitgehend gleich, der vordere Fuß wandert nach außen.',
})}
${callout(
  'Der Fehler, der wie ein Schwungfehler aussieht',
  '<p>Wenn du regelmäßig „fett“ triffst (Schläger geht vor dem Ball in den Boden), liegt der Ball oft schlicht zu weit vorn. Wenn du regelmäßig „toppst“ (Ball rollt flach über den Boden), liegt er oft zu weit hinten – oder du richtest dich beim Schwung auf. Bevor du an der Bewegung arbeitest: Prüfe die Ballposition mit einem Alignment Stick.</p>',
  'warn'
)}

${h2('Ausrichtung: der unsichtbare Fehler', 'ausrichtung')}
<p>
  Falsche Ausrichtung ist deshalb so tückisch, weil sie sich immer korrekt anfühlt. Du kannst deine
  eigene Fußlinie nicht objektiv sehen – dein Blick kommt schräg von oben. Praktisch jeder Anfänger,
  der zum ersten Mal Alignment Sticks benutzt, stellt fest, dass er deutlich neben dem Ziel steht.
</p>
${h3('Das Bahngleis-Prinzip', 'bahngleis')}
<p>
  Stell dir zwei parallele Schienen vor. Auf der äußeren Schiene liegen <strong>Ball und Ziel</strong>.
  Auf der inneren stehen deine <strong>Füße, Hüften und Schultern</strong>. Beide Linien sind parallel –
  sie treffen sich nicht am Ziel. Genau das ist der Denkfehler: Viele richten Füße und Schultern direkt
  auf die Fahne aus und stehen dadurch systematisch zu weit rechts (Rechtshänder).
</p>
${checklist([
  '<strong>Erst die Schlagfläche ausrichten</strong>, dann den Körper. Nicht umgekehrt.',
  'Wähle ein <strong>Zwischenziel</strong> 30 bis 100 cm vor dem Ball auf der Ziellinie – ein Grashalm, ein Fleck. Darauf auszurichten ist ungleich einfacher als auf eine 150 Meter entfernte Fahne.',
  '<strong>Von hinten ansprechen:</strong> Stell dich hinter den Ball und blicke zum Ziel, bevor du in die Ansprechposition gehst.',
  'Auf der Range <strong>immer Alignment Sticks</strong> benutzen. Ohne sie trainierst du deine Fehlausrichtung ein.',
])}

${h2('Die Pre-Shot-Routine', 'routine')}
<p>
  Eine feste Abfolge vor jedem Schlag hat zwei Funktionen: Sie stellt sicher, dass du nichts vergisst,
  und sie hält dein Spieltempo hoch – ein Punkt, der auf dem Platz stärker zählt, als Anfänger ahnen.
</p>
${steps([
  { title: 'Hinter dem Ball stehen', meta: '3 Sekunden', text: 'Ziel wählen, Zwischenziel auf der Ziellinie suchen.' },
  { title: 'Schläger wählen und ansprechen', meta: '5 Sekunden', text: 'Schlagfläche zum Zwischenziel ausrichten, dann Füße parallel dazu setzen.' },
  { title: 'Ein Blick zum Ziel', meta: '2 Sekunden', text: 'Nicht mehr. Zweimaliges Hin- und Herblicken macht unsicher.' },
  { title: 'Schwingen', meta: 'sofort', text: 'Kein Erstarren über dem Ball. Wer länger als drei Sekunden verharrt, verkrampft.' },
])}
${callout(
  'Zwei Regeln für die Routine',
  '<p><strong>Immer gleich, immer kurz.</strong> Eine Routine unter 15 Sekunden hält das Spieltempo. Und sie muss identisch bleiben – ihr Wert liegt genau darin, dass sie zur Gewohnheit wird und du in Drucksituationen darauf zurückfällst.</p>',
  'tip'
)}

${h2('Die häufigsten Setup-Fehler', 'fehler')}
${doDont({
  doTitle: 'So sieht ein gutes Setup aus',
  doItems: [
    'Schläger liegt in den Fingern, nicht in der Handfläche.',
    'Zwei bis drei Knöchel der Führungshand sichtbar.',
    'Griffdruck bei 3 von 10.',
    'Aus der Hüfte gebeugt, Rücken gerade.',
    'Arme hängen locker senkrecht.',
    'Füße, Hüften und Schultern parallel zur Ziellinie.',
  ],
  dontTitle: 'Diese sechs kosten dich Schläge',
  dontItems: [
    'Schläger wie einen Hammer in der Handfläche greifen.',
    'Griffdruck bei 8 von 10 – „damit er nicht wegfliegt“.',
    'Aus dem Rücken statt aus der Hüfte beugen.',
    'Zu nah oder zu weit vom Ball stehen.',
    'Körper direkt auf die Fahne ausrichten statt parallel.',
    'Ballposition für alle Schläger identisch lassen.',
  ],
})}
`;

module.exports = article({
  href: '/training/grundlagen-griff-stand.html',
  kicker: 'Training · Grundlagen',
  title: 'Grundlagen: Griff, Stand, Setup',
  metaTitle: 'Golf Grundlagen: Griff, Stand & Setup richtig lernen | Fairway54',
  description:
    'Golf-Grundlagen für Anfänger: der richtige Griff Schritt für Schritt, korrekter Stand, Ballposition je Schläger, das Bahngleis-Prinzip bei der Ausrichtung und eine Pre-Shot-Routine unter 15 Sekunden.',
  lead:
    'Achtzig Prozent aller Anfängerfehler entstehen, bevor sich der Schläger bewegt. Griff, Stand, Ballposition und Ausrichtung – alles statisch, alles vor dem Spiegel korrigierbar.',
  meta: [
    { icon: 'clock', text: '10 Minuten Lesezeit' },
    { icon: 'target', text: 'Mit Ballpositions-Tabelle' },
    { icon: 'bulb', text: 'Zu Hause trainierbar' },
  ],
  toc: [
    { label: 'Der Griff', id: 'griff' },
    { label: 'Der Stand', id: 'stand' },
    { label: 'Ballposition', id: 'ballposition' },
    { label: 'Ausrichtung', id: 'ausrichtung' },
    { label: 'Die Pre-Shot-Routine', id: 'routine' },
    { label: 'Die häufigsten Setup-Fehler', id: 'fehler' },
  ],
  content,
  faq: [
    {
      q: 'Warum slice ich ständig?',
      a: '<p>In den allermeisten Fällen wegen des Griffs und der Schwungbahn. Ein zu „schwacher“ Griff – die Führungshand liegt zu weit unter dem Schläger – macht es fast unmöglich, die Schlagfläche im Treffmoment zu schließen. Dreh die Führungshand so weit nach rechts (Rechtshänder), dass du zwei bis drei Knöchel siehst, und prüfe zusätzlich deine Ausrichtung.</p>',
    },
    {
      q: 'Wie fest soll ich den Schläger halten?',
      a: '<p>Etwa 3 von 10. Fest genug, dass der Schläger nicht wandert, locker genug, dass die Unterarme entspannt bleiben. Zu fester Griff ist einer der häufigsten und folgenreichsten Anfängerfehler: Er verkrampft die Muskulatur und bremst die Schlägerkopfgeschwindigkeit.</p>',
    },
    {
      q: 'Wo liegt der Ball im Stand?',
      a: '<p>Je länger der Schläger, desto weiter vorn. Wedges in der Mitte, Eisen 7 etwa fünf Zentimeter davor, Hölzer zwei Ballbreiten davor, der Driver an der Innenseite der Führungsferse. Falsche Ballposition ist die häufigste Ursache für „fette“ und getoppte Schläge.</p>',
    },
    {
      q: 'Interlocking, Overlapping oder Baseball-Griff?',
      a: '<p>Alle drei sind zulässig und werden auf Profiniveau gespielt. Für Anfänger mit kleineren Händen oder geringerer Handkraft funktioniert der Baseball-Griff (alle zehn Finger am Schläger) oft am besten. Probiere alle drei über je zwanzig Bälle aus und bleib bei dem, der sich am natürlichsten anfühlt.</p>',
    },
  ],
  related: [
    { href: '/training/golfschwung.html', label: 'Der Golfschwung Schritt für Schritt' },
    { href: '/ausruestung/trainingshilfen.html', label: 'Trainingshilfen für zu Hause' },
    { href: '/training/driving-range.html', label: 'Driving Range richtig nutzen' },
  ],
});
