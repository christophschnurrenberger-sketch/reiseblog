'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont } = require('../../components');

const content = `
<p class="lead-p">
  Kein Schlag löst bei Anfängern so viel Unbehagen aus wie der aus dem Bunker – und kaum einer beruht
  auf einem so einfachen Missverständnis. Der Grund für die meisten Bunker-Katastrophen ist nämlich
  nicht mangelndes Können, sondern eine falsche Grundannahme: dass man den Ball treffen müsse.
  Beim Standard-Bunkerschlag triffst du den Ball überhaupt nicht.
</p>

${callout(
  'Die eine Sache, die alles ändert',
  '<p>Du schlägst <strong>in den Sand hinter den Ball</strong>, nicht auf den Ball. Der Sand wird herausgeschleudert, und der Ball reitet auf diesem Sandpolster mit heraus. Deshalb heißt dieser Schlag auch „Explosionsschlag“. Wer versucht, den Ball sauber zu treffen, schlägt ihn entweder flach über das Grün oder gräbt sich ein.</p>',
  'tip'
)}

${h2('Warum das Sand Wedge so gebaut ist, wie es gebaut ist', 'sandwedge')}
<p>
  Das Sand Wedge hat zwei Eigenschaften, die es speziell für Sand auszeichnen: viel Loft (54 bis 58 Grad)
  und – wichtiger – <strong>Bounce</strong>. Bounce ist die nach unten gewölbte Sohle des Schlägers.
  Sie sorgt dafür, dass der Schläger im Sand nicht steckenbleibt, sondern durchgleitet, wie ein
  Wasserski.
</p>
${checklist([
  '<strong>Bounce 10 bis 14 Grad</strong> ist der universelle Bereich – funktioniert in weichem und festem Sand.',
  'Damit der Bounce wirkt, muss die <strong>Schlagfläche geöffnet</strong> sein. Eine gerade Schlagfläche gräbt sich ein.',
  'Ein Pitching Wedge hat kaum Bounce und eine scharfe Vorderkante – im Bunker gräbt es sich zuverlässig ein.',
  'Wenn dein Komplettset kein Sand Wedge enthält: Das ist der wichtigste Nachkauf, den du machen kannst.',
])}

${h2('Der Standard-Bunkerschlag Schritt für Schritt', 'technik')}
${steps([
  {
    title: 'Schlagfläche öffnen – zuerst',
    meta: 'Reihenfolge ist entscheidend',
    text: 'Öffne die Schlagfläche, <strong>bevor</strong> du greifst. Der übliche Fehler: erst normal greifen, dann den Schläger drehen – dabei dreht sich die Schlagfläche beim Schwung von selbst wieder zu. Also: Schlagfläche zeigt schräg nach oben, dann erst die Hände anlegen.',
    list: ['Die Schlagfläche zeigt etwa 30 bis 45 Grad nach rechts (Rechtshänder)', 'Danach greifen, nicht davor'],
  },
  {
    title: 'Füße eingraben',
    meta: 'Zwei Funktionen',
    text: 'Wackle die Füße etwa zwei bis drei Zentimeter in den Sand. Das gibt dir einen festen Stand – und es verrät dir, wie fest oder weich der Sand ist. Fester Sand braucht weniger Schwung, weicher mehr.',
    list: ['Achtung: Durch das Eingraben stehst du tiefer – der Schläger geht automatisch tiefer in den Sand'],
  },
  {
    title: 'Offener Stand, Ball vorn',
    meta: 'Setup',
    text: 'Der vordere Fuß steht etwas zurück, die Füße zeigen leicht nach links vom Ziel (Rechtshänder). Der Ball liegt weit vorn im Stand, etwa auf Höhe der vorderen Ferse. Das Gewicht ist leicht auf dem vorderen Fuß.',
  },
  {
    title: 'Zielpunkt: 5 cm hinter dem Ball',
    meta: 'Der Kern der Sache',
    text: 'Such dir einen Punkt im Sand etwa fünf Zentimeter hinter dem Ball und schlage genau dorthin. Manche Spieler zeichnen sich diesen Punkt beim Üben mit dem Finger ein. Auf der Runde ist das nicht erlaubt – aber du kannst ihn dir denken.',
    list: ['Bei weichem Sand: 4–5 cm dahinter', 'Bei festem, nassem Sand: 2–3 cm dahinter'],
  },
  {
    title: 'Voll durchschwingen',
    meta: 'Der zweithäufigste Fehler',
    text: 'Ein Bunkerschlag braucht deutlich mehr Schwung als ein gleich weiter Schlag vom Fairway, weil du Sand mitbewegst. Faustregel: Für einen 10-Meter-Bunkerschlag schwingst du so, wie du vom Fairway 30 Meter schlagen würdest. Und du schwingst <strong>durch</strong> – kein Abbremsen.',
    list: ['Finish mit den Händen mindestens auf Hüfthöhe', 'Der Sand fliegt heraus, der Schläger stoppt nicht'],
  },
  {
    title: 'Der Schläger berührt den Sand nicht vor dem Schlag',
    meta: 'Regelhinweis',
    text: 'Beim Ansprechen darfst du den Sand mit dem Schläger nicht berühren – weder beim Aufsetzen noch beim Rückschwung. Das kostet zwei Strafschläge. Halte den Schläger also leicht über dem Sand.',
  },
])}

${h2('Bunker-Situationen und ihre Lösungen', 'situationen')}
${table({
  head: ['Situation', 'Was du änderst', 'Erwartung'],
  rows: [
    ['Normaler Sandbunker, guter Lie', 'Standardtechnik, 5 cm dahinter', 'Ball kommt hoch raus, stoppt schnell'],
    ['Fester oder nasser Sand', 'Schlagfläche weniger öffnen, näher am Ball ansetzen (2–3 cm)', 'Flacherer Flug, mehr Roll'],
    ['<strong>Eingegrabener Ball („Fried Egg“)</strong>', 'Schlagfläche <strong>gerade</strong> lassen, steiler schlagen, kein Finish erzwingen', 'Ball kommt flach heraus und rollt – Ziel: nur raus'],
    ['Hoher Bunkerrand direkt vor dir', 'Schlagfläche maximal öffnen, mehr Schwung', 'Sehr hoher Flug, wenig Weite'],
    ['Ball nah an der Bunkerkante', 'Seitlich herausspielen statt über die Kante', 'Ein Schlag mehr, aber keine Katastrophe'],
    ['Fairwaybunker, 80+ m zum Grün', 'Ball sauber treffen, mehr Loft als sonst, Füße kaum eingraben', 'Wie ein normaler Schlag, nur defensiver'],
  ],
})}
${callout(
  'Die Anfänger-Regel für Bunker',
  '<p><strong>Ziel ist raus, nicht nah.</strong> Ein Bunkerschlag, der irgendwo auf dem Grün landet, ist ein Erfolg. Der Versuch, die Fahne anzugreifen, endet bei Anfängern in mehr als der Hälfte der Fälle mit einem zweiten Schlag aus demselben Bunker – und der kostet dann direkt zwei Schläge statt einem.</p>',
  'warn'
)}

${h3('Der Fairwaybunker – ein anderer Schlag', 'fairwaybunker')}
<p>
  Aus einem flachen Fairwaybunker heraus gelten andere Regeln als aus dem Grünbunker. Hier willst du
  den Ball <strong>sauber treffen</strong>, ohne nennenswert Sand mitzunehmen:
</p>
${checklist([
  'Füße nur minimal eingraben – du willst nicht tiefer stehen.',
  'Am Griff heruntergreifen, um die verlorene Höhe auszugleichen.',
  'Einen Schläger mehr Loft nehmen als für die Distanz nötig – die Bunkerkante ist wichtiger als die Weite.',
  'Ball etwas weiter hinten im Stand, Gewicht ruhig lassen.',
  'Dreiviertel-Schwung statt voll – Balance ist im Sand wichtiger als Kraft.',
])}

${h2('Die vier Bunker-Fehler', 'fehler')}
${doDont({
  doTitle: 'So kommst du zuverlässig raus',
  doItems: [
    'Schlagfläche öffnen, bevor du greifst.',
    'Auf einen Punkt 5 cm hinter dem Ball zielen.',
    'Deutlich mehr Schwung als für die Distanz nötig.',
    'Voll durchschwingen bis ins Finish.',
    'Ziel: irgendwo auf das Grün, nicht an die Fahne.',
  ],
  dontTitle: 'Das hält dich im Bunker fest',
  dontItems: [
    '<strong>Den Ball treffen wollen.</strong> Du triffst den Sand, nicht den Ball.',
    '<strong>Abbremsen aus Angst.</strong> Der häufigste Grund, warum der Ball im Bunker liegen bleibt.',
    '<strong>Das Pitching Wedge nehmen.</strong> Ohne Bounce gräbt es sich ein.',
    '<strong>Den Ball hochheben wollen.</strong> Das Loft und der Sand erledigen das.',
  ],
})}

${h2('So übst du Bunkerschläge', 'ueben')}
${steps([
  {
    title: 'Die Linien-Übung',
    meta: 'Ohne Ball · 10 Minuten',
    text: 'Zieh im Übungsbunker eine Linie in den Sand und schlage – ohne Ball – genau auf diese Linie. Prüfe nach jedem Schlag, wo das Sanddivot beginnt. Ziel: Es beginnt exakt auf der Linie, nicht davor oder dahinter. Diese Übung baut das Gefühl für den Eintrittspunkt auf, ohne dass ein Ball ablenkt.',
  },
  {
    title: 'Die Kreis-Übung',
    meta: 'Mit Ball · 15 Minuten',
    text: 'Zeichne einen Kreis von etwa 20 Zentimetern Durchmesser um den Ball. Ziel: Der gesamte Sand innerhalb des Kreises fliegt heraus – zusammen mit dem Ball. Das ist genau die Sandmenge, die einen Explosionsschlag ausmacht.',
  },
  {
    title: 'Zehn-Bälle-Test',
    meta: 'Ernstfall · 15 Minuten',
    text: 'Leg zehn Bälle in unterschiedliche Lagen im Bunker. Zähle, wie viele du mit einem Schlag auf das Grün bekommst – Nähe zur Fahne spielt keine Rolle. Sechs von zehn sind für Handicap 36 ein sehr guter Wert. Diese Zahl ist deine ehrliche Fortschrittskennzahl.',
  },
])}
${callout(
  'Nach dem Schlag: harken',
  '<p>Bunker werden nach jedem Schlag geharkt – deine Fußspuren und dein Divot. Verlasse den Bunker an der flachsten Stelle in Ballnähe, harke rückwärts zum Ausgang und lege den Rechen dort ab, wo es die Anlage vorgibt (meist außerhalb des Bunkers, parallel zur Spielrichtung). Wer das vergisst, fällt unter Golfern unangenehm auf – mehr dazu unter <a href="/platz/etikette.html">Etikette &amp; Knigge</a>.</p>',
  'info'
)}
`;

module.exports = article({
  href: '/training/bunker.html',
  kicker: 'Training · Bunker',
  title: 'Bunker ohne Panik',
  metaTitle: 'Bunkerschlag lernen: Technik für Anfänger Schritt für Schritt | Fairway54',
  description:
    'Bunkerschläge für Anfänger: warum du den Ball gar nicht treffen sollst, die Technik in sechs Schritten, Lösungen für eingegrabene Bälle und Fairwaybunker sowie drei Übungen für den Übungsbunker.',
  lead:
    'Der Standard-Bunkerschlag trifft den Ball überhaupt nicht – er trifft den Sand dahinter. Mit dieser Erkenntnis wird aus dem Angstschlag Routine.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'target', text: 'Mit Situationstabelle' },
    { icon: 'bulb', text: '3 Übungen' },
  ],
  toc: [
    { label: 'Warum das Sand Wedge so gebaut ist', id: 'sandwedge' },
    { label: 'Der Bunkerschlag Schritt für Schritt', id: 'technik' },
    { label: 'Bunker-Situationen', id: 'situationen' },
    { label: 'Die vier Bunker-Fehler', id: 'fehler' },
    { label: 'So übst du Bunkerschläge', id: 'ueben' },
  ],
  content,
  faq: [
    {
      q: 'Warum komme ich nicht aus dem Bunker raus?',
      a: '<p>Meist aus zwei Gründen: Du versuchst, den Ball zu treffen statt den Sand dahinter, und du bremst aus Angst im Durchschwung ab. Ziel auf einen Punkt etwa fünf Zentimeter hinter dem Ball und schwinge deutlich kräftiger durch, als es für die Distanz nötig scheint – etwa so, wie du vom Fairway die dreifache Weite schlagen würdest.</p>',
    },
    {
      q: 'Welchen Schläger nehme ich im Bunker?',
      a: '<p>Das Sand Wedge mit 54 bis 58 Grad Loft und 10 bis 14 Grad Bounce. Der Bounce – die gewölbte Sohle – lässt den Schläger durch den Sand gleiten statt sich einzugraben. Ein Pitching Wedge hat kaum Bounce und eine scharfe Vorderkante; damit gräbst du dich zuverlässig ein.</p>',
    },
    {
      q: 'Darf ich den Sand mit dem Schläger berühren?',
      a: '<p>Nein, weder beim Ansprechen noch im Rückschwung – das kostet zwei Strafschläge. Halte den Schläger beim Ansprechen leicht über dem Sand. Erlaubt ist dagegen, dich mit den Füßen einzugraben, um einen festen Stand zu bekommen.</p>',
    },
    {
      q: 'Was mache ich bei einem eingegrabenen Ball?',
      a: '<p>Bei einem sogenannten „Fried Egg“ lässt du die Schlagfläche gerade statt sie zu öffnen, schlägst steiler in den Sand und erzwingst kein Finish. Der Ball kommt dann flach heraus und rollt weit. Ziel ist ausschließlich, den Bunker zu verlassen – Nähe zur Fahne ist in dieser Lage kein realistisches Ziel.</p>',
    },
  ],
  related: [
    { href: '/training/kurzspiel-chippen-pitchen.html', label: 'Kurzspiel: Chippen & Pitchen' },
    { href: '/platz/etikette.html', label: 'Etikette & Knigge' },
    { href: '/ausruestung/golfschlaeger-anfaenger.html', label: 'Golfschläger für Anfänger' },
  ],
});
