'use strict';

const article = require('../_article');
const { h2, steps, callout, table, doDont, stats, checklist } = require('../../components');

const content = `
<p class="lead-p">
  Die meisten Golfanfänger machen keinen technischen Fehler – sie machen einen Reihenfolgefehler.
  Sie kaufen Schläger, bevor sie wissen, wie sie schwingen. Sie üben Driver, bevor sie putten können.
  Sie treten in einen Club ein, bevor sie wissen, ob sie zwanzigmal im Jahr spielen werden.
  Dieser Fahrplan bringt die Schritte in die Reihenfolge, in der sie tatsächlich Sinn ergeben.
</p>

${callout(
  'Der Kern in einem Satz',
  '<p>Leihen, lernen, spielen, dann erst kaufen – und beim Kaufen zuerst in Putter und Wedges investieren, nicht in den Driver.</p>',
  'tip'
)}

${h2('Was am Ende des Weges steht', 'ziel')}
<p>
  Bevor wir loslaufen, lohnt sich ein Blick auf das Ziel. Handicap 36 ist im deutschen Golf die Schwelle,
  ab der du auf praktisch jeder Anlage als vollwertiger Spieler giltst, an regulären Turnieren teilnehmen
  kannst und die meisten Greenfee-Beschränkungen für Anfänger wegfallen. Konkret bedeutet Handicap 36:
</p>
${stats([
  { value: '108', label: 'Schläge', note: 'auf einem Par-72-Platz – das ist dein Zielwert.' },
  { value: '6,0', label: 'Schläge pro Loch', note: 'im Durchschnitt. Auf Par 3 vier, auf Par 5 acht.' },
  { value: '36', label: 'Stableford-Punkte', note: 'Zwei Punkte pro Loch. Genau das heißt „nach Vorgabe spielen“.' },
])}
<p>
  Das ist kein sportlicher Höhenflug, sondern solides Freizeitgolf. Wer regelmäßig übt, erreicht es
  in ein bis zwei Saisons. Wer alle sechs Wochen einmal spielt, erreicht es nie – nicht wegen fehlenden
  Talents, sondern weil Golf eine Bewegung ist, die Wiederholung braucht.
</p>

${h2('Die sechs Phasen', 'phasen')}
${steps([
  {
    title: 'Ausprobieren, bevor du etwas bezahlst',
    meta: 'Woche 0 · 0–60 €',
    text: 'Fast jede Golfanlage bietet Schnupperkurse an, häufig für 30 bis 60 Euro inklusive Leihschlägern und Bällen. Nimm zwei davon bei verschiedenen Anlagen. Du merkst schnell, ob dir die Bewegung liegt – und noch wichtiger: ob dir die Atmosphäre auf der Anlage zusagt. Die Unterschiede zwischen einem traditionellen Clubgelände und einer öffentlichen Golfanlage sind erheblich.',
    list: [
      'Zwei Schnupperkurse auf zwei verschiedenen Anlagen',
      'Leihschläger nutzen – noch nichts kaufen',
      'Ehrlich prüfen: Fühlst du dich dort willkommen?',
    ],
  },
  {
    title: 'Platzreife machen',
    meta: 'Woche 1–8 · 250–600 €',
    text: 'Die Platzreife ist keine Prüfung, vor der man Angst haben muss, aber sie ist der Türöffner: Ohne sie darfst du auf den meisten Anlagen nicht auf den großen Platz. Der Kurs vermittelt Grundschläge, Regeln und Etikette. Gruppenkurse sind günstiger, Einzelstunden schneller – ein Mix aus beidem funktioniert am besten.',
    list: [
      'Gruppenkurs als Basis (250–350 €)',
      'Zwei bis drei Einzelstunden für den Griff und das Setup',
      'Regelteil parallel lernen, nicht erst am Prüfungstag',
    ],
  },
  {
    title: 'Mitgliedschaft klären – bevor du Ausrüstung kaufst',
    meta: 'Woche 6–10 · 60–1.500 € pro Jahr',
    text: 'Diese Reihenfolge überrascht viele. Sie ist aber richtig: Erst wenn du weißt, wie oft und wo du spielen wirst, kannst du sinnvoll über Ausrüstung entscheiden. Wer zwei Runden im Jahr spielt, braucht kein eigenes Set. Wer zweimal pro Woche auf die Range geht, braucht Schläger, die passen.',
    list: [
      'Fernmitgliedschaft für den Einstieg (ca. 60–120 € pro Jahr)',
      'Vollmitgliedschaft erst, wenn du 20+ Runden im Jahr planst',
      'DGV-Ausweis besorgen – ohne ihn keine gewerteten Runden',
    ],
  },
  {
    title: 'Erste eigene Ausrüstung',
    meta: 'Woche 10–16 · 150–900 €',
    text: 'Jetzt – und keinen Tag früher. Du weißt inzwischen, wie du schwingst, wie groß dein Zeitbudget ist und wie oft du spielst. Kaufe einen Halbsatz mit sieben bis acht Schlägern, keinen vollen 14er-Satz. Investiere das Geld lieber in einen Putter, der dir wirklich liegt, und in ein gutes Sand Wedge.',
    list: [
      'Halbsatz: Holz 5 oder Hybrid, Eisen 7/9, Pitching und Sand Wedge, Putter',
      'Gebraucht kaufen spart 50–60 % ohne Spielbarkeitsverlust',
      'Schaftflex und Länge müssen passen – die Marke ist zweitrangig',
    ],
  },
  {
    title: 'Erste vorgabenwirksame Runden',
    meta: 'Monat 4–8',
    text: 'Ab jetzt zählt es. Eine vorgabenwirksame Runde ist eine Runde, die in dein Handicap einfließt – als Turnier oder als registrierte Privatrunde (EDS). Du startest bei Handicap 54. Jede gewertete Runde bringt dich näher an 36. Wichtig: Auch schlechte Runden schaden dir kaum, weil das World Handicap System nur die besten acht aus deinen letzten zwanzig Runden zählt.',
    list: [
      'Mindestens eine gewertete Runde pro Monat einplanen',
      'Registrierte Privatrunde vorher im Sekretariat anmelden',
      'Zähler und Gegenzähler organisieren',
    ],
  },
  {
    title: 'Gezielt auf 36 spielen',
    meta: 'Monat 6–24',
    text: 'Jetzt trennt sich, wer Fortschritte macht, von wem nicht. Der Unterschied ist fast nie die Schwungtechnik, sondern wo trainiert wird. Zwei Drittel deiner Schläge passieren innerhalb von 100 Metern. Genau dort trainieren die meisten Anfänger am wenigsten – weil Driver-Schläge auf der Range mehr Spaß machen.',
    list: [
      '60 % der Trainingszeit ins Kurzspiel und Putten',
      'Course Management: kein Schlag, den du nur in 3 von 10 Fällen triffst',
      'Score-Tagebuch führen: Wo verlierst du die Schläge wirklich?',
    ],
  },
])}

${h2('Der Zeitplan im Überblick', 'zeitplan')}
${table({
  head: ['Phase', 'Zeitraum', 'Kosten', 'Ergebnis'],
  rows: [
    ['Ausprobieren', 'Woche 0', '0–60 €', 'Entscheidung: Ja oder Nein'],
    ['Platzreife', 'Woche 1–8', '250–600 €', 'Zugang zum Platz'],
    ['Mitgliedschaft', 'Woche 6–10', '60–1.500 €/Jahr', 'DGV-Ausweis, Startrecht'],
    ['Erste Ausrüstung', 'Woche 10–16', '150–900 €', 'Eigener Halbsatz'],
    ['Erste gewertete Runden', 'Monat 4–8', 'Greenfee 25–80 € pro Runde', 'Handicap unter 54'],
    ['Weg auf 36', 'Monat 6–24', 'laufend', 'Handicap 36'],
  ],
  note: 'Die Kostenangaben sind typische Spannen für Deutschland. Regionale Unterschiede sind erheblich – im Umland großer Städte liegen Beiträge und Greenfees deutlich höher.',
})}

${h2('Die vier häufigsten Reihenfolgefehler', 'fehler')}
${doDont({
  doTitle: 'So ordnest du es richtig',
  doItems: [
    'Erst Platzreife, dann Ausrüstung – du weißt sonst nicht, was zu dir passt.',
    'Erst Mitgliedschaftsmodell klären, dann Schläger kaufen.',
    'Erst Kurzspiel, dann Langspiel. Das ist unromantisch, aber es senkt das Handicap.',
    'Erst einen Pro fragen, dann YouTube. Videos zeigen dir nicht, was <em>du</em> falsch machst.',
  ],
  dontTitle: 'Das kostet dich eine Saison',
  dontItems: [
    'Ein 14er-Komplettset im ersten Monat kaufen, weil es im Angebot war.',
    'Monatelang nur auf die Driving Range gehen und nie auf den Platz.',
    'Den Driver als ersten Schläger üben – er ist der schwerste im Bag.',
    'Auf die Vollmitgliedschaft einsteigen, bevor klar ist, ob du regelmäßig spielst.',
  ],
})}

${h2('Wie viel Zeit du wirklich brauchst', 'zeitbudget')}
<p>
  Das ehrlichste Kriterium für deinen Fortschritt ist nicht Talent, sondern Kontaktzeit mit dem Ball.
  Drei realistische Szenarien:
</p>
${table({
  head: ['Dein Einsatz', 'Pro Woche', 'Handicap 36 nach ca.'],
  rows: [
    ['Gelegenheitsspieler', '1 Termin alle 2–3 Wochen', '3+ Saisons oder gar nicht'],
    ['Regelmäßig', '1 Trainingseinheit + 1 Runde alle 2 Wochen', '2 Saisons'],
    ['Ambitioniert', '2 Trainingseinheiten + 1 Runde pro Woche', '1 Saison'],
  ],
  note: 'Eine Trainingseinheit meint 45–75 Minuten gezieltes Üben, nicht 100 Bälle ohne Plan auf der Range.',
})}
${callout(
  'Wichtiger als Häufigkeit: Regelmäßigkeit',
  '<p>Zweimal pro Woche 45 Minuten schlägt eine Vier-Stunden-Session am Wochenende deutlich. Golf ist eine Koordinationssportart – das Nervensystem lernt in kurzen, häufigen Einheiten, nicht in langen Marathons.</p>',
  'tip'
)}

${h2('Deine Startcheckliste', 'checkliste')}
<p>Wenn du diesen Artikel schließt, sind das die nächsten drei konkreten Schritte:</p>
${checklist([
  'Zwei Golfanlagen im Umkreis von 30 Minuten heraussuchen und deren Platzreife-Angebote vergleichen.',
  'Einen Schnupperkurs buchen – nicht mehr, noch keine Kursreihe.',
  'Diesen Fahrplan als Lesezeichen setzen und nach dem Schnupperkurs bei Phase 2 weiterlesen.',
])}
`;

module.exports = article({
  href: '/einstieg/golf-lernen-fahrplan.html',
  kicker: 'Einstieg · Grundlagen',
  title: 'Golf lernen: Der Fahrplan in sechs Phasen',
  metaTitle: 'Golf lernen als Anfänger: Fahrplan in 6 Phasen (2026) | Fairway54',
  description:
    'Golf lernen in der richtigen Reihenfolge: Schnupperkurs, Platzreife, Mitgliedschaft, erste Ausrüstung, vorgabenwirksame Runden und der Weg auf Handicap 36 – mit Zeitplan und Kosten.',
  lead:
    'Vom ersten Schlag bis Handicap 36 – mit Zeitrahmen, Kosten und den vier Reihenfolgefehlern, die Anfänger eine ganze Saison kosten.',
  meta: [
    { icon: 'clock', text: '9 Minuten Lesezeit' },
    { icon: 'wallet', text: 'Kosten offengelegt' },
    { icon: 'flag', text: 'Für Handicap 54–36' },
  ],
  toc: [
    { label: 'Was am Ende des Weges steht', id: 'ziel' },
    { label: 'Die sechs Phasen', id: 'phasen' },
    { label: 'Der Zeitplan im Überblick', id: 'zeitplan' },
    { label: 'Die vier häufigsten Reihenfolgefehler', id: 'fehler' },
    { label: 'Wie viel Zeit du wirklich brauchst', id: 'zeitbudget' },
    { label: 'Deine Startcheckliste', id: 'checkliste' },
  ],
  content,
  faq: [
    {
      q: 'Kann ich die Platzreife überspringen?',
      a: '<p>Auf öffentlichen Anlagen und Kurzplätzen manchmal ja, auf regulären 18-Loch-Plätzen praktisch nie. Und selbst wo es ginge, wäre es keine gute Idee: Der Kurs vermittelt Regeln und Etikette, ohne die du auf dem Platz permanent unsicher bist – und andere Spieler ausbremst.</p>',
    },
    {
      q: 'Was, wenn ich nach dem Schnupperkurs unsicher bin?',
      a: '<p>Dann mach einen zweiten auf einer anderen Anlage. Golf hängt stärker vom Umfeld ab, als die meisten erwarten. Eine unfreundliche Anlage kann den Sport ruinieren, eine offene Anlage kann ihn retten. Wechsle das Umfeld, bevor du den Sport aufgibst.</p>',
    },
    {
      q: 'Lohnt sich ein Pro oder reicht YouTube?',
      a: '<p>Beides zusammen. YouTube erklärt dir <em>was</em> passieren soll, ein Pro sieht, <em>was bei dir</em> passiert. Gerade beim Griff und beim Setup – wo laut Schwunganalysen die meisten Anfängerfehler entstehen – ist ein Blick von außen durch nichts zu ersetzen. Zwei bis drei Einzelstunden im ersten Jahr sind gut investiert.</p>',
    },
    {
      q: 'Ab wann darf ich mein Handicap verbessern?',
      a: '<p>Sobald du Platzreife und einen DGV-Ausweis über einen Mitgliedsclub hast. Dann startest du bei Handicap 54 und kannst über Turniere oder registrierte Privatrunden (EDS) gewertete Runden spielen. Details stehen unter <a href="/platz/vorgabenwirksame-runden.html">Vorgabenwirksame Runden &amp; EDS</a>.</p>',
    },
  ],
  related: [
    { href: '/einstieg/platzreife.html', label: 'Platzreife: Ablauf, Kosten, Prüfung' },
    { href: '/einstieg/was-kostet-golf.html', label: 'Was Golf wirklich kostet' },
    { href: '/ausruestung/erstausruestung-checkliste.html', label: 'Erstausrüstung: Die Checkliste' },
    { href: '/training/trainingsplan-54-auf-36.html', label: 'Trainingsplan: 54 auf 36' },
  ],
});
