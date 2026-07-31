'use strict';

const article = require('../_article');
const { h2, h3, steps, callout, table, checklist, stats, doDont } = require('../../components');

const content = `
<p class="lead-p">
  Die Platzreife ist der Führerschein des Golfsports: ein standardisierter Nachweis des Deutschen Golf
  Verbands, dass du die Grundschläge beherrschst, die Regeln kennst und dich auf dem Platz so verhältst,
  dass niemand zu Schaden kommt. Sie ist keine Hürde, an der Menschen scheitern – aber sie ist die
  Voraussetzung dafür, dass dich eine Anlage überhaupt auf den großen Platz lässt.
</p>

${stats([
  { value: '4–8', label: 'Wochen Ausbildung', note: 'bei regelmäßigem Training, meist 15–20 Trainingsstunden.' },
  { value: '250–600 €', label: 'Gesamtkosten', note: 'Gruppenkurs am unteren, Einzelunterricht am oberen Ende.' },
  { value: '75 %', label: 'Bestehensgrenze', note: 'im Theorieteil – typischerweise rund 30 Fragen.' },
])}

${h2('Was die Platzreife genau ist', 'was-ist-das')}
<p>
  Die DGV-Platzreife ist bundesweit standardisiert und wird international anerkannt. Sie besteht aus zwei
  Teilen: einer Theorieprüfung zu Regeln und Etikette und einer praktischen Prüfung, in der du zeigst,
  dass du den Ball kontrolliert bewegen kannst. Nicht schön – kontrolliert. Das ist ein wichtiger
  Unterschied, den viele Anfänger unterschätzen: Niemand erwartet elegante Schwünge. Erwartet wird, dass du
  in vertretbarer Zeit über den Platz kommst, ohne andere zu gefährden oder den Rasen zu ruinieren.
</p>
${callout(
  'Häufiges Missverständnis',
  '<p>Die Platzreife ist <strong>kein Handicap</strong>. Sie ist die Spielberechtigung. Dein Handicap beginnt danach bei 54 und wird erst durch gewertete Runden besser. Mehr dazu unter <a href="/einstieg/handicap-verstehen.html">Handicap 54 &amp; WHS verstehen</a>.</p>',
  'info'
)}

${h2('Der Ablauf Schritt für Schritt', 'ablauf')}
${steps([
  {
    title: 'Kurs auswählen und buchen',
    meta: 'Woche 1',
    text: 'Du hast im Wesentlichen drei Modelle zur Auswahl: Gruppenkurs, Einzelunterricht oder ein Intensiv-Wochenende. Der Gruppenkurs ist das beste Preis-Leistungs-Verhältnis, das Intensivwochenende das schlechteste Lernergebnis – Golf braucht Wiederholung über Wochen, nicht zwei geballte Tage.',
    list: [
      'Gruppenkurs: ca. 250–350 €, meist 6–10 Termine',
      'Einzelunterricht: ca. 50–80 € pro Stunde, 15–20 Stunden nötig',
      'Intensivkurs am Wochenende: schnell, aber die Bewegung sitzt selten',
    ],
  },
  {
    title: 'Grundschläge lernen',
    meta: 'Woche 1–5',
    text: 'Der praktische Teil konzentriert sich auf vier Bereiche: Putten, Chippen, Pitchen und den vollen Schwung mit Eisen. Der Driver spielt für die Platzreife fast keine Rolle – ein Punkt, der viele überrascht, weil er sich in Golfvideos so zentral anfühlt.',
    list: [
      'Putten aus 1–5 Metern',
      'Chippen von der Grünkante',
      'Pitch über 20–40 Meter',
      'Voller Schwung mit Eisen 7 und Eisen 9',
    ],
  },
  {
    title: 'Regeln und Etikette lernen',
    meta: 'Woche 2–6, parallel',
    text: 'Das ist der Teil, den fast alle unterschätzen und auf den letzten Drücker lernen. Dabei ist er der einfachste: Der Fragenkatalog ist klar umrissen und wiederholt sich. Zwei Stunden konzentriertes Lernen genügen, wenn du sie nicht am Abend vor der Prüfung investierst.',
    list: [
      'Sicherheit: Wann darfst du schlagen, wann nicht?',
      'Platzpflege: Divots, Pitchmarken, Bunker harken',
      'Spieltempo und Durchspielenlassen',
      'Grundregeln: Aus, Penalty Area, unspielbarer Ball, provisorischer Ball',
    ],
  },
  {
    title: 'Die Prüfung ablegen',
    meta: 'Woche 5–8',
    text: 'Theorie und Praxis werden je nach Anlage am selben Tag oder getrennt geprüft. Der Theorieteil umfasst typischerweise rund 30 Fragen, meist im Multiple-Choice-Format, mit einer Bestehensgrenze von etwa 75 Prozent. Der Praxisteil findet häufig als begleitete Runde über neun Löcher statt.',
    list: [
      'Theorie: rund 30 Fragen, ca. 75 % zum Bestehen',
      'Praxis: meist 9 Löcher in Begleitung des Pros',
      'Bei Nichtbestehen: Wiederholung fast immer unkompliziert möglich',
    ],
  },
  {
    title: 'DGV-Ausweis beantragen',
    meta: 'direkt danach',
    text: 'Die Platzreife allein reicht auf vielen Anlagen nicht: Die meisten Clubs verlangen zusätzlich den Nachweis einer Mitgliedschaft in einem DGV-angeschlossenen Club. Der DGV-Ausweis – heute meist digital – ist dieser Nachweis. Ohne ihn kannst du auch keine vorgabenwirksamen Runden spielen.',
    list: [
      'Mitgliedschaft klären (auch Fernmitgliedschaft genügt)',
      'DGV-Ausweis über den Club beantragen',
      'Handicap-Index 54 wird angelegt',
    ],
  },
])}

${h2('Was die Platzreife kostet – realistisch', 'kosten')}
${table({
  head: ['Modell', 'Preis', 'Dauer', 'Für wen'],
  rows: [
    ['Gruppenkurs', '250–350 €', '6–10 Termine über 4–8 Wochen', 'Standardweg, beste Preis-Leistung'],
    ['Gruppe + 3 Einzelstunden', '400–550 €', '6–10 Wochen', 'Empfehlung: Gruppe für Routine, Einzeln für Griff und Setup'],
    ['Reiner Einzelunterricht', '750–1.400 €', 'flexibel', 'Wer wenig Zeit hat oder Gruppen meidet'],
    ['Intensivkurs (Wochenende)', '200–400 €', '2–3 Tage', 'Nur wenn du danach sofort weiter trainierst'],
  ],
  note: 'In den Preisen sind Leihschläger und Bälle meist enthalten, die Prüfungsgebühr oft ebenfalls. Frag explizit nach – hier verstecken sich gelegentlich 40–80 € Zusatzkosten.',
})}
${callout(
  'Preisfalle vermeiden',
  '<p>Manche Anlagen koppeln den Platzreife-Kurs an eine sofortige Jahresmitgliedschaft. Das kann ein gutes Angebot sein – oder eine teure Bindung, bevor du weißt, ob dir die Anlage gefällt. Lies die Kündigungsfristen, bevor du unterschreibst.</p>',
  'money'
)}

${h2('So bestehst du beim ersten Versuch', 'bestehen')}
${doDont({
  doTitle: 'Das bringt dich sicher durch',
  doItems: [
    'Regelteil über mehrere Wochen in kleinen Portionen lernen, nicht am Vorabend.',
    'Auf dem Übungsgrün Distanzkontrolle üben: Der Praxisteil fragt Kontrolle ab, nicht Weite.',
    'Vor der Prüfung eine komplette Neun-Loch-Runde als Generalprobe spielen.',
    'Ein eigenes Handschuh- und Schuhwerk nutzen, an das du gewöhnt bist.',
    'Beim Pro nachfragen, welche Fragen der jeweilige Club typischerweise stellt.',
  ],
  dontTitle: 'Das lässt Prüfungen scheitern',
  dontItems: [
    'Auf Weite spielen wollen. Ein kontrollierter 90-Meter-Schlag zählt mehr als ein 160-Meter-Slice.',
    'Etikette als Nebensache behandeln – Prüfer achten stark darauf.',
    'Am Prüfungstag zum ersten Mal neue Schuhe oder neue Schläger benutzen.',
    'Zu langsam spielen. Spieltempo ist Prüfungsbestandteil.',
    'In Panik jeden verlorenen Ball suchen. Drei Minuten sind das Limit.',
  ],
})}

${h2('Der Theorieteil: Was tatsächlich gefragt wird', 'theorie')}
<p>
  Die Fragen kreisen fast immer um dieselben sechs Themenblöcke. Wenn du die beherrschst, ist der
  Theorieteil kein Thema mehr:
</p>
${h3('1. Sicherheit', 'theorie-sicherheit')}
<p>
  Wann darfst du schlagen? Antwort: Erst, wenn niemand in Reichweite ist – und Reichweite heißt: deine
  <em>beste</em> mögliche Länge plus Puffer. Was rufst du bei einem Fehlschlag in Richtung anderer Spieler?
  <strong>„Fore!“</strong>, laut und sofort.
</p>
${h3('2. Spieltempo', 'theorie-tempo')}
<p>
  Du hältst Anschluss an die Gruppe vor dir, nicht Abstand zur Gruppe hinter dir. Suchst du einen Ball,
  hast du <strong>drei Minuten</strong> Zeit. Wird eine Lücke zur Gruppe vor dir größer als ein ganzes Loch,
  lässt du durchspielen.
</p>
${h3('3. Platzpflege', 'theorie-pflege')}
<p>
  Herausgeschlagene Rasenstücke (Divots) legst du zurück oder füllst sie mit dem bereitgestellten
  Sandgemisch. Einschlaglöcher auf dem Grün (Pitchmarken) reparierst du – auch fremde. Bunker harkst du
  nach dem Schlag und verlässt sie an der flachsten Stelle.
</p>
${h3('4. Verhalten auf dem Grün', 'theorie-gruen')}
<p>
  Du trittst nie auf die gedachte Linie zwischen Ball und Loch eines Mitspielers. Du stehst nicht im
  Sichtfeld dessen, der puttet. Nach dem Ausputten verlässt die ganze Gruppe zügig das Grün – die
  Scorekarte wird am nächsten Abschlag geschrieben, nicht auf dem Grün.
</p>
${h3('5. Grundregeln', 'theorie-regeln')}
<p>
  Aus (weiße Pfähle), Penalty Area (rote und gelbe Pfähle), unspielbarer Ball, provisorischer Ball und der
  Unterschied zwischen straflosem und strafbehaftetem Erleichterungsverfahren. Diese fünf decken den
  Großteil der Regelfragen ab. Ausführlich stehen sie unter <a href="/platz/golfregeln-kompakt.html">Golfregeln kompakt</a>.
</p>
${h3('6. Zählweise', 'theorie-zaehlen')}
<p>
  Stableford ist die Zählweise, die dir als Anfänger am häufigsten begegnet, weil sie Katastrophenlöcher
  begrenzt. Zwei Punkte bedeuten „Loch nach Vorgabe gespielt“. Details unter
  <a href="/platz/zaehlweisen-stableford.html">Zählweisen &amp; Stableford</a>.
</p>

${h2('Nach der Platzreife: die ersten Wochen', 'danach')}
<p>
  Der Moment nach bestandener Platzreife ist der kritischste im ganzen Golfeinstieg. Viele hören genau hier
  auf – nicht, weil sie keine Lust mehr hätten, sondern weil die Struktur wegfällt. Kein Kurstermin mehr,
  kein Pro, der sagt, was zu tun ist. Plane deshalb schon vor der Prüfung, was danach passiert:
</p>
${checklist([
  'Zwei feste Trainingstermine pro Woche in den Kalender eintragen – als Termin, nicht als Vorsatz.',
  'Eine erste Neun-Loch-Runde innerhalb von zwei Wochen nach der Prüfung buchen.',
  'Mitspieler suchen: über die Anlage, über Anfängerturniere oder über den Clubaushang.',
  'Eine registrierte Privatrunde anmelden, sobald du dich sicher fühlst – dann bewegt sich dein Handicap.',
])}
${callout(
  'Der wichtigste Satz nach der Platzreife',
  '<p>Du wirst auf deiner ersten richtigen Runde deutlich schlechter spielen als im Kurs. Das ist normal und liegt nicht an dir: Auf dem Platz gibt es Hanglagen, Wind, unterschiedliche Lagen und Druck. Rechne mit 120 bis 140 Schlägen bei der ersten 18-Loch-Runde – und freu dich über jedes Loch, das gut läuft.</p>',
  'tip'
)}
`;

module.exports = article({
  href: '/einstieg/platzreife.html',
  kicker: 'Einstieg · Voraussetzung',
  title: 'Platzreife: Ablauf, Kosten und Prüfung',
  metaTitle: 'Golf Platzreife 2026: Ablauf, Kosten, Prüfung & Tipps | Fairway54',
  description:
    'Die DGV-Platzreife verständlich erklärt: Ablauf in fünf Schritten, echte Kosten von 250 bis 600 Euro, Theorie- und Praxisprüfung, die häufigsten Fehler und wie du beim ersten Versuch bestehst.',
  lead:
    'Was die Platzreife wirklich abfragt, was sie kostet, wie lange sie dauert – und die sechs Themenblöcke, die im Theorieteil immer wiederkommen.',
  meta: [
    { icon: 'clock', text: '10 Minuten Lesezeit' },
    { icon: 'wallet', text: '250–600 € Gesamtkosten' },
    { icon: 'book', text: 'Prüfungsthemen komplett' },
  ],
  toc: [
    { label: 'Was die Platzreife genau ist', id: 'was-ist-das' },
    { label: 'Der Ablauf Schritt für Schritt', id: 'ablauf' },
    { label: 'Was die Platzreife kostet', id: 'kosten' },
    { label: 'So bestehst du beim ersten Versuch', id: 'bestehen' },
    { label: 'Der Theorieteil im Detail', id: 'theorie' },
    { label: 'Nach der Platzreife', id: 'danach' },
  ],
  content,
  faq: [
    {
      q: 'Wie lange dauert die Platzreife?',
      a: '<p>Bei regelmäßigem Training 4 bis 8 Wochen, was etwa 15 bis 20 Trainingsstunden plus Regelkunde entspricht. Intensivkurse komprimieren das auf ein Wochenende – bestehen kann man damit, aber die Bewegung sitzt danach selten, und die ersten Runden werden entsprechend frustrierend.</p>',
    },
    {
      q: 'Was passiert, wenn ich durchfalle?',
      a: '<p>Praktisch nichts. Die Wiederholung ist auf fast allen Anlagen unkompliziert und günstig oder kostenlos möglich. Die Platzreife ist als Lernziel gedacht, nicht als Auslese – Prüfer haben kein Interesse daran, dich durchfallen zu lassen.</p>',
    },
    {
      q: 'Brauche ich für die Platzreife eigene Schläger?',
      a: '<p>Nein. In fast allen Kursen sind Leihschläger enthalten. Kaufe deine Ausrüstung bewusst erst danach – dann weißt du, wie du schwingst, und kannst Schaftflex und Länge passend wählen. Einzige Ausnahme: ein eigener Handschuh, aus Hygiene- und Passformgründen.</p>',
    },
    {
      q: 'Gilt die deutsche Platzreife auch im Ausland?',
      a: '<p>Die DGV-Platzreife ist international anerkannt. In vielen Ländern – etwa in Großbritannien, Irland und den USA – gibt es allerdings gar keine Platzreife-Pflicht; dort wird stattdessen ein Handicap-Nachweis oder schlicht ein zügiges Spieltempo erwartet. Praktisch kommst du mit DGV-Ausweis und Handicap-Index überall weiter.</p>',
    },
    {
      q: 'Kann ich die Platzreife ohne Clubmitgliedschaft machen?',
      a: '<p>Den Kurs und die Prüfung ja. Um danach auf den meisten Anlagen spielen zu dürfen und ein Handicap führen zu können, brauchst du aber eine Mitgliedschaft in einem DGV-angeschlossenen Club. Eine Fernmitgliedschaft ab etwa 60 Euro im Jahr reicht dafür aus – Details unter <a href="/einstieg/mitgliedschaft.html">Club, Fernmitgliedschaft oder Greenfee</a>.</p>',
    },
  ],
  related: [
    { href: '/einstieg/handicap-verstehen.html', label: 'Handicap 54 & WHS verstehen' },
    { href: '/einstieg/mitgliedschaft.html', label: 'Club, Fernmitgliedschaft oder Greenfee?' },
    { href: '/platz/golfregeln-kompakt.html', label: 'Golfregeln kompakt' },
    { href: '/platz/etikette.html', label: 'Etikette & Knigge' },
  ],
});
