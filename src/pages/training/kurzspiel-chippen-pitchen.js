'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont, stats } = require('../../components');

const content = `
<p class="lead-p">
  Wenn dieser Website nur ein einziger Artikel bliebe, wäre es dieser. Rund 65 Prozent aller Schläge
  einer Runde fallen innerhalb von 100 Metern zur Fahne. Genau dort trainieren Anfänger am wenigsten –
  weil volle Schwünge auf der Range mehr Spaß machen. Wer diese Gewichtung umdreht, senkt sein
  Handicap schneller als durch jede Schwungkorrektur.
</p>

${stats([
  { value: '65 %', label: 'aller Schläge', note: 'passieren innerhalb von 100 Metern zur Fahne.' },
  { value: '10–15', label: 'Schläge Ersparnis', note: 'allein durch solides Chippen statt Katastrophen um das Grün.' },
  { value: '1', label: 'Schläger genügt', note: 'für 80 % aller Chips – dein Pitching Wedge.' },
])}

${h2('Chip oder Pitch – der Unterschied', 'unterschied')}
${table({
  head: ['', 'Chip', 'Pitch'],
  rows: [
    ['Entfernung', '2–20 m', '20–70 m'],
    ['Flugbahn', 'Flach, wenig Flug', 'Hoch, viel Flug'],
    ['Rollstrecke', '<strong>Viel</strong> – der Ball rollt wie ein Putt aus', 'Wenig – der Ball stoppt schnell'],
    ['Schwunglänge', 'Kurz, etwa hüfthoch', 'Halb bis dreiviertel'],
    ['Handgelenke', 'Passiv', 'Aktiv, klappen an'],
    ['Typischer Schläger', 'PW, Eisen 9, Eisen 8', 'SW, GW'],
    ['Schwierigkeit', '<strong>Leicht</strong>', 'Mittel'],
  ],
})}
${callout(
  'Die goldene Regel für Anfänger',
  '<p><strong>Chippe, wann immer du kannst. Pitche nur, wenn du musst.</strong> Ein Chip ist die einfachste Bewegung im Golf – kurz, kontrolliert, bodennah. Ein Pitch braucht Gefühl für Länge und Höhe. Wenn zwischen dir und der Fahne nichts liegt, was du überfliegen musst, chippe.</p>',
  'tip'
)}

${h2('Der Chip: die wichtigste Bewegung im Golf', 'chip')}
<p>
  Ein Chip ist im Kern ein <strong>langer Putt mit einem Eisen</strong>. Die Bewegung kommt aus den
  Schultern, die Handgelenke bleiben ruhig, der Schläger pendelt gleichmäßig hin und zurück.
</p>

${h3('Das Setup für den Chip', 'chip-setup')}
${steps([
  {
    title: 'Enger Stand',
    text: 'Die Füße stehen deutlich enger als beim vollen Schwung – etwa eine Fußbreite auseinander. Du brauchst keine Stabilität für Kraft, sondern Ruhe für Kontrolle.',
  },
  {
    title: 'Gewicht nach vorn',
    text: 'Etwa 60 bis 70 Prozent auf dem vorderen Fuß, und dort bleibt es die ganze Bewegung über. Keine Gewichtsverlagerung – das ist der häufigste Chip-Fehler.',
  },
  {
    title: 'Ball hinten, Hände vorn',
    text: 'Der Ball liegt in der Mitte oder leicht hinter der Mitte des Stands. Die Hände sind vor dem Ball, der Schaft neigt sich also zum Ziel. Diese Neigung sorgt dafür, dass du den Ball zuerst triffst und nicht den Boden.',
  },
  {
    title: 'Am Griff heruntergreifen',
    text: 'Fass den Schläger 5 bis 10 Zentimeter tiefer als üblich. Das verkürzt den Hebel und gibt dir sofort mehr Kontrolle.',
  },
  {
    title: 'Schultern schaukeln lassen',
    text: 'Die Bewegung kommt aus den Schultern, wie bei einem langen Putt. Rückschwung und Durchschwung sind ungefähr gleich lang. Die Handgelenke knicken nicht ab.',
  },
])}

${h3('Die 1-zu-2-Regel: Flug und Roll', 'flug-roll')}
<p>
  Beim Chippen wählst du nicht die Bewegung, sondern den <strong>Schläger</strong>, um die Länge zu
  steuern. Jeder Schläger hat ein anderes Verhältnis von Flug zu Rollstrecke. Die Bewegung bleibt
  immer gleich – das macht Chippen so verlässlich.
</p>
${table({
  head: ['Schläger', 'Flug : Roll', 'Beispiel bei 20 m Gesamtstrecke'],
  rows: [
    ['Sand Wedge (56°)', '1 : 1', '10 m Flug, 10 m Roll'],
    ['Pitching Wedge (46°)', '1 : 2', '7 m Flug, 13 m Roll'],
    ['Eisen 9', '1 : 3', '5 m Flug, 15 m Roll'],
    ['Eisen 8', '1 : 4', '4 m Flug, 16 m Roll'],
    ['Eisen 7', '1 : 5', '3,5 m Flug, 16,5 m Roll'],
  ],
  note: 'Die Werte sind Orientierung für normal schnelle Grüns. Auf nassen Grüns rollt der Ball weniger, auf trockenen mehr. Wichtig ist nicht die exakte Zahl, sondern das Prinzip: gleiche Bewegung, anderer Schläger.',
})}
${callout(
  'So wendest du das an',
  '<p>Ziel ist immer: Der Ball soll <strong>möglichst früh auf dem Grün landen und dann rollen</strong>. Rollen ist berechenbar, Fliegen nicht. Suche dir also einen Landepunkt kurz hinter der Grünkante und wähle dann den Schläger, dessen Roll-Verhältnis von dort bis zur Fahne passt.</p>',
  'tip'
)}

${h2('Der Pitch: wenn du fliegen musst', 'pitch')}
<p>
  Ein Pitch ist nötig, wenn zwischen dir und der Fahne ein Hindernis liegt – ein Bunker, hohes Rough,
  eine Böschung – oder wenn die Fahne so nah an der Grünkante steht, dass Rollen nicht funktioniert.
</p>
${h3('Die Bewegung', 'pitch-bewegung')}
${checklist([
  '<strong>Stand etwas offener</strong> als beim vollen Schwung: Der vordere Fuß steht leicht zurück.',
  '<strong>Ball mittig</strong>, Gewicht leicht vorn (55 bis 60 Prozent).',
  '<strong>Handgelenke klappen an</strong> – anders als beim Chip. Das erzeugt die Höhe.',
  '<strong>Durchschwingen, nicht abbremsen.</strong> Der häufigste Pitch-Fehler ist ein Rückschwung, der zu lang ist, gefolgt von einem Abbremsen. Ergebnis: fett getroffen.',
  '<strong>Die Schlagfläche bleibt offen</strong> und zeigt nach dem Treffen zum Himmel – nicht zum Ziel.',
])}

${h3('Längenkontrolle über die Uhrzeit', 'uhrzeit')}
<p>
  Die zuverlässigste Methode, unterschiedliche Pitch-Längen zu spielen, ist nicht mehr oder weniger
  Kraft, sondern eine <strong>unterschiedlich lange Schwunglänge bei gleichem Tempo</strong>. Stell dir
  deinen Körper als Ziffernblatt vor – der vordere Arm ist der Zeiger.
</p>
${table({
  head: ['Rückschwung bis …', 'Etwa', 'Typische Weite mit Sand Wedge'],
  rows: [
    ['7:30 Uhr (hüfthoch)', 'Viertel-Schwung', '15–25 m'],
    ['9:00 Uhr (Arm waagerecht)', 'Halber Schwung', '30–45 m'],
    ['10:30 Uhr', 'Dreiviertel-Schwung', '50–65 m'],
  ],
  note: 'Kalibriere diese drei Längen auf der Range mit je zwanzig Bällen und schreib deine persönlichen Werte auf eine Karte im Bag. Das ist der einzelne wirksamste Zettel, den du besitzen kannst.',
})}
${callout(
  'Warum drei Längen genügen',
  '<p>Mit drei kalibrierten Schwunglängen mal drei Schlägern (SW, GW, PW) deckst du neun verschiedene Weiten zwischen 15 und 90 Metern ab. Das ist mehr Präzision, als du bei Handicap 36 brauchst – und deutlich verlässlicher, als jede Weite über Krafteinsatz zu dosieren.</p>',
  'info'
)}

${h2('Die vier häufigsten Kurzspiel-Fehler', 'fehler')}
${doDont({
  doTitle: 'So chippst und pitchst du sauber',
  doItems: [
    'Gewicht bleibt vorn – die ganze Bewegung über.',
    'Beschleunigen durch den Ball, nie abbremsen.',
    'Kurzer Rückschwung, gleich langer Durchschwung.',
    'Landepunkt festlegen, nicht die Fahne anvisieren.',
    'Am Griff heruntergreifen für mehr Kontrolle.',
  ],
  dontTitle: 'Das kostet dich die Schläge',
  dontItems: [
    '<strong>Den Ball hochheben wollen.</strong> Das Loft macht die Höhe – du triffst nach unten.',
    '<strong>Zu langer Rückschwung mit Abbremsen.</strong> Führt zu fetten oder getoppten Schlägen.',
    '<strong>Gewicht nach hinten verlagern.</strong> Der Schläger trifft dann den Boden vor dem Ball.',
    '<strong>Immer das Sand Wedge nehmen.</strong> Der schwierigste Schläger für den einfachsten Schlag.',
  ],
})}
${callout(
  'Der teuerste Anfängerfehler um das Grün',
  '<p>Aus fünf Metern neben dem Grün mit dem Sand Wedge einen hohen Flopshot versuchen – und dabei entweder den Boden dahinter treffen (Ball bewegt sich zwei Meter) oder den Ball dünn erwischen (Ball fliegt über das Grün). Beides kostet zwei Schläge. Ein simpler Chip mit dem Eisen 9 landet in derselben Situation in acht von zehn Fällen auf dem Grün.</p>',
  'warn'
)}

${h2('Die Trainingsübungen, die wirklich wirken', 'uebungen')}
${steps([
  {
    title: 'Handtuch-Übung',
    meta: 'Landepunkt-Kontrolle · 15 Minuten',
    text: 'Leg ein Handtuch als Landezone auf das Grün, etwa zwei Meter hinter der Grünkante. Chippe zwanzig Bälle mit dem Ziel, auf dem Handtuch zu landen – nicht, die Fahne zu treffen. Diese Übung trainiert genau das, was auf der Runde zählt: Du kontrollierst den Landepunkt, das Rollen erledigt die Physik.',
  },
  {
    title: 'Drei-Schläger-Übung',
    meta: 'Flug-Roll-Gefühl · 20 Minuten',
    text: 'Chippe von derselben Position je zehn Bälle mit Eisen 9, PW und SW – mit exakt derselben Bewegung. Beobachte, wie unterschiedlich weit die Bälle rollen. Nach dieser Übung verstehst du das Flug-Roll-Verhältnis besser als aus jeder Tabelle.',
  },
  {
    title: 'Uhrzeit-Kalibrierung',
    meta: 'Pitch-Längen · 30 Minuten',
    text: 'Schlag mit dem Sand Wedge je zwanzig Bälle mit 7:30-, 9:00- und 10:30-Rückschwung. Notiere die durchschnittliche Weite, nicht die beste. Wiederhole das mit Gap und Pitching Wedge. Ergebnis: neun kalibrierte Weiten auf einer Karte fürs Bag.',
  },
  {
    title: 'Der Auf-und-Davon-Test',
    meta: 'Ernstfall-Simulation · 20 Minuten',
    text: 'Leg zehn Bälle rund um das Übungsgrün in unterschiedliche Lagen – Rough, Fringe, Hanglage. Spiele jeden Ball einmal und putte aus. Zähle, wie oft du in zwei Schlägen im Loch bist. Das ist die Kennzahl, die dein Handicap wirklich bestimmt.',
  },
])}
${callout(
  'Die Trainingsaufteilung, die dein Handicap senkt',
  '<p><strong>60 Prozent Kurzspiel und Putten, 40 Prozent volle Schwünge.</strong> Die meisten Anfänger machen es genau umgekehrt. Wenn du nur eine Sache aus diesem Artikel mitnimmst, dann diese Aufteilung – sie ist wirksamer als jeder Ausrüstungskauf und jede Schwungtheorie.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/training/kurzspiel-chippen-pitchen.html',
  kicker: 'Training · Kurzspiel',
  title: 'Kurzspiel: Chippen und Pitchen',
  metaTitle: 'Chippen & Pitchen lernen: Der größte Hebel für dein Handicap | Fairway54',
  description:
    'Chippen und Pitchen für Anfänger: der Unterschied, das richtige Setup, die Flug-Roll-Regel je Schläger, Längenkontrolle über die Uhrzeit-Methode und vier Trainingsübungen, die wirklich Schläge sparen.',
  lead:
    '65 Prozent aller Schläge fallen innerhalb von 100 Metern. Hier steht, wie du diese Zone beherrschst – mit Flug-Roll-Tabelle und Uhrzeit-Methode.',
  meta: [
    { icon: 'clock', text: '12 Minuten Lesezeit' },
    { icon: 'trend', text: 'Größter Handicap-Hebel' },
    { icon: 'target', text: 'Mit 4 Trainingsübungen' },
  ],
  toc: [
    { label: 'Chip oder Pitch – der Unterschied', id: 'unterschied' },
    { label: 'Der Chip', id: 'chip' },
    { label: 'Der Pitch', id: 'pitch' },
    { label: 'Die vier häufigsten Fehler', id: 'fehler' },
    { label: 'Trainingsübungen', id: 'uebungen' },
  ],
  content,
  faq: [
    {
      q: 'Was ist der Unterschied zwischen Chip und Pitch?',
      a: '<p>Ein Chip fliegt kurz und rollt lange, ein Pitch fliegt hoch und stoppt schnell. Der Chip ist die einfachere Bewegung – kurz, aus den Schultern, ohne Handgelenkseinsatz. Als Anfänger gilt: Chippe, wann immer du kannst, und pitche nur, wenn ein Hindernis überflogen werden muss.</p>',
    },
    {
      q: 'Welchen Schläger nehme ich zum Chippen?',
      a: '<p>Nicht immer das Sand Wedge – das ist der häufigste Fehler. Wähle den Schläger nach dem gewünschten Flug-Roll-Verhältnis: Sand Wedge fliegt und rollt etwa gleich weit, Pitching Wedge rollt doppelt so weit wie es fliegt, Eisen 9 dreimal, Eisen 7 fünfmal. Die Bewegung bleibt dabei immer identisch.</p>',
    },
    {
      q: 'Warum treffe ich beim Chippen so oft fett?',
      a: '<p>In fast allen Fällen, weil das Gewicht nach hinten wandert. Beim Chippen bleiben 60 bis 70 Prozent des Gewichts von Anfang bis Ende auf dem vorderen Fuß. Zweithäufigste Ursache: ein zu langer Rückschwung, bei dem du unbewusst abbremst.</p>',
    },
    {
      q: 'Wie kontrolliere ich die Länge beim Pitchen?',
      a: '<p>Über die Schwunglänge bei gleichbleibendem Tempo, nicht über Kraft. Nutze die Uhrzeit-Methode: 7:30, 9:00 und 10:30 Uhr als drei feste Rückschwunglängen. Kalibriere sie einmal auf der Range mit je zwanzig Bällen und notiere die Weiten – mit drei Wedges hast du dann neun verlässliche Distanzen.</p>',
    },
    {
      q: 'Wie viel Trainingszeit sollte ins Kurzspiel?',
      a: '<p>Etwa 60 Prozent, aufgeteilt auf Chippen, Pitchen und Putten. Die meisten Anfänger investieren umgekehrt 80 Prozent in volle Schwünge. Diese Aufteilung umzudrehen ist der wirksamste einzelne Schritt auf dem Weg von Handicap 54 auf 36.</p>',
    },
  ],
  related: [
    { href: '/training/putten.html', label: 'Putten' },
    { href: '/training/bunker.html', label: 'Bunker ohne Panik' },
    { href: '/training/trainingsplan-54-auf-36.html', label: 'Trainingsplan: 54 auf 36' },
    { href: '/platz/course-management.html', label: 'Course Management' },
  ],
});
