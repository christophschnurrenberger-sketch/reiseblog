'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, stats } = require('../../components');

const content = `
<p class="lead-p">
  Von Handicap 54 auf 36 sind es rechnerisch 18 Schläge auf einer 18-Loch-Runde – also genau ein Schlag
  pro Loch. Das klingt nach wenig und ist trotzdem ein Projekt über eine bis zwei Saisons. Der Grund:
  Diese Schläge kommen nicht aus einem besseren Schwung, sondern aus dem Wegfall von Katastrophenlöchern.
  Genau darauf ist dieser Zwölf-Wochen-Plan ausgerichtet.
</p>

${stats([
  { value: '3', label: 'Einheiten pro Woche', note: '2 Training, 1 Runde – etwa 4 Stunden Gesamtaufwand.' },
  { value: '60 / 40', label: 'Kurzspiel zu Langspiel', note: 'Die Aufteilung, die den Unterschied macht.' },
  { value: '12', label: 'Wochen', note: 'ein vollständiger Zyklus mit klaren Wochenzielen.' },
])}

${callout(
  'Die Grundannahme dieses Plans',
  '<p>Du wirst nicht besser, indem du gute Schläge verbesserst, sondern indem du <strong>schlechte Schläge vermeidest</strong>. Bei Handicap 54 verlierst du die meisten Schläge durch verlorene Bälle, Bunker, aus denen du nicht herauskommst, und 3- oder 4-Putts. Nichts davon hat mit deinem Driver zu tun.</p>',
  'tip'
)}

${h2('Wo deine Schläge wirklich verloren gehen', 'analyse')}
${table({
  head: ['Verlustquelle', 'Typischer Verlust pro Runde', 'Trainierbar in'],
  rows: [
    ['<strong>Verlorene Bälle / Aus</strong>', '6–10 Schläge', 'Course Management, nicht Technik'],
    ['<strong>3- und 4-Putts</strong>', '5–8 Schläge', 'Distanzkontrolle beim Putten'],
    ['<strong>Missglückte Chips um das Grün</strong>', '4–7 Schläge', 'Kurzspiel'],
    ['Bunker mit zwei oder mehr Schlägen', '2–4 Schläge', 'Bunkertechnik'],
    ['Fette und getoppte Schläge', '3–6 Schläge', 'Setup und Ballposition'],
    ['Zu kurze Abschläge', '1–2 Schläge', 'Praktisch irrelevant'],
  ],
  note: 'Die Reihenfolge überrascht viele: Weite steht ganz unten. Genau deshalb ist der Driver der letzte Schläger, an dem du arbeiten solltest.',
})}

${h3('Führe ein Score-Tagebuch', 'tagebuch')}
<p>
  Bevor du trainierst, miss. Notiere auf jeder Runde vier Zahlen – mehr nicht:
</p>
${checklist([
  '<strong>Anzahl Putts</strong> gesamt',
  '<strong>Anzahl verlorener Bälle</strong> (inklusive Aus und Wasser)',
  '<strong>Fairways getroffen</strong> (von 14)',
  '<strong>Löcher mit 3 oder mehr Schlägen über Par</strong> (die „Katastrophenlöcher“)',
])}
<p>
  Nach fünf Runden weißt du genauer als jeder Trainer, wo dein Handicap hängt – und der Plan unten
  lässt sich entsprechend gewichten.
</p>

${h2('Der Zwölf-Wochen-Plan', 'plan')}
<p>
  Drei Einheiten pro Woche: zwei Trainingseinheiten von 60 bis 75 Minuten und eine Runde (9 oder 18 Löcher).
  Wer nur zwei Termine schafft, streicht die zweite Trainingseinheit – nie die Runde.
</p>

${h3('Wochen 1–4: Fundament', 'phase-1')}
${steps([
  {
    title: 'Woche 1 – Setup und Putten',
    meta: 'Ziel: saubere Ansprechposition',
    text: 'Diese Woche geht es ausschließlich um Statik. Alles, was du hier korrigierst, wirkt sich auf jeden späteren Schlag aus.',
    list: [
      '<strong>Training 1:</strong> 30 Min Griff und Setup vor dem Spiegel, 30 Min Putten aus 1 m (Uhr-Übung)',
      '<strong>Training 2:</strong> 20 Min Ausrichtung mit Alignment Sticks, 40 Min Putten Distanzkontrolle (Leiter-Übung)',
      '<strong>Runde:</strong> 9 Löcher, nur Putts zählen',
    ],
  },
  {
    title: 'Woche 2 – Chippen',
    meta: 'Ziel: 8 von 10 Chips auf dem Grün',
    text: 'Der schnellste Handicap-Hebel überhaupt. Chippen ist technisch einfach und wird trotzdem kaum trainiert.',
    list: [
      '<strong>Training 1:</strong> 45 Min Chippen mit PW (Handtuch-Übung), 20 Min Putten',
      '<strong>Training 2:</strong> 40 Min Drei-Schläger-Übung (Eisen 9, PW, SW), 25 Min kurze Putts',
      '<strong>Runde:</strong> 9 Löcher, um das Grün immer chippen statt pitchen',
    ],
  },
  {
    title: 'Woche 3 – Eisen 7 als Ankerschläger',
    meta: 'Ziel: 6 von 10 sauber getroffen',
    text: 'Ein Schläger, viele Bälle. Das Eisen 7 ist der Universalschläger, an dem du den Treffmoment lernst.',
    list: [
      '<strong>Training 1:</strong> 45 Min Eisen 7 mit halben und Dreiviertel-Schwüngen, 20 Min Chippen',
      '<strong>Training 2:</strong> 30 Min Eisen 7 mit Tee-Übung gegen fette Schläge, 30 Min Putten',
      '<strong>Runde:</strong> 9 Löcher, nur Eisen 7, PW, SW und Putter im Bag',
    ],
  },
  {
    title: 'Woche 4 – Erste Standortbestimmung',
    meta: 'Ziel: Zahlen erheben',
    text: 'Keine neuen Inhalte, sondern Messung. Diese Woche zeigt, wo du wirklich stehst.',
    list: [
      '<strong>Training 1:</strong> Zehn-Bälle-Test Chippen, 18-Loch-Test Putten',
      '<strong>Training 2:</strong> Freies Training an der schwächsten Stelle',
      '<strong>Runde:</strong> 18 Löcher mit vollständigem Score-Tagebuch',
    ],
  },
])}

${h3('Wochen 5–8: Ausbau', 'phase-2')}
${steps([
  {
    title: 'Woche 5 – Pitchen kalibrieren',
    meta: 'Ziel: drei feste Schwunglängen',
    text: 'Die Uhrzeit-Methode: 7:30, 9:00 und 10:30 Uhr mit SW, GW und PW. Ergebnis ist eine Distanzkarte für dein Bag.',
    list: [
      '<strong>Training 1:</strong> 60 Min Uhrzeit-Kalibrierung Sand Wedge, Weiten notieren',
      '<strong>Training 2:</strong> 60 Min dasselbe mit Pitching Wedge und Gap Wedge',
      '<strong>Runde:</strong> 9 Löcher, Distanzkarte aktiv nutzen',
    ],
  },
  {
    title: 'Woche 6 – Bunker',
    meta: 'Ziel: 6 von 10 raus im ersten Versuch',
    text: 'Eine Woche konzentriert im Übungsbunker nimmt die Angst dauerhaft.',
    list: [
      '<strong>Training 1:</strong> 30 Min Linien-Übung ohne Ball, 30 Min Kreis-Übung mit Ball',
      '<strong>Training 2:</strong> 30 Min Bunker, 30 Min Chippen und Putten',
      '<strong>Runde:</strong> 18 Löcher, Bunker bewusst nicht meiden',
    ],
  },
  {
    title: 'Woche 7 – Hölzer und Hybrid',
    meta: 'Ziel: Ball zuverlässig in der Luft',
    text: 'Jetzt erst kommen die langen Schläger dazu – mit dem Hybrid als leichterem Einstieg vor dem Fairwayholz.',
    list: [
      '<strong>Training 1:</strong> 40 Min Hybrid vom Boden, 25 Min Chippen',
      '<strong>Training 2:</strong> 40 Min Holz 5 vom Boden und vom Tee, 25 Min Putten',
      '<strong>Runde:</strong> 9 Löcher, vom Tee nur Hybrid oder Holz 5',
    ],
  },
  {
    title: 'Woche 8 – Course Management',
    meta: 'Ziel: null verlorene Bälle',
    text: 'Diese Woche wird nicht geschlagen, sondern gedacht. Der größte Sprung des ganzen Plans.',
    list: [
      '<strong>Training 1:</strong> 60 Min Kurzspiel gemischt',
      '<strong>Training 2:</strong> 60 Min Putten und Chippen',
      '<strong>Runde:</strong> 18 Löcher mit einer einzigen Regel: <strong>kein Schlag, den du nicht in 7 von 10 Fällen triffst</strong>',
    ],
  },
])}

${h3('Wochen 9–12: Anwendung', 'phase-3')}
${steps([
  {
    title: 'Woche 9 – Erste vorgabenwirksame Runde',
    meta: 'Ziel: das System kennenlernen',
    text: 'Melde eine registrierte Privatrunde an oder spiel ein Anfängerturnier. Das Ergebnis ist zweitrangig – es geht darum, den Ablauf einmal erlebt zu haben.',
    list: [
      '<strong>Training 1:</strong> 60 Min Kurzspiel',
      '<strong>Training 2:</strong> 45 Min Range, 15 Min Putten',
      '<strong>Runde:</strong> 18 Löcher vorgabenwirksam',
    ],
  },
  {
    title: 'Woche 10 – Schwachstellenwoche',
    meta: 'Ziel: dein persönlicher Engpass',
    text: 'Jetzt zahlt sich das Score-Tagebuch aus. Nimm die Kategorie mit dem größten Verlust und widme ihr beide Trainingseinheiten.',
  },
  {
    title: 'Woche 11 – Druck simulieren',
    meta: 'Ziel: Technik hält auch bei Anspannung',
    text: 'Übe mit Konsequenzen: Aufgaben, die du erfüllen musst, bevor du weitermachen darfst. Das trainiert genau die Situation, die auf der Runde entscheidet.',
    list: [
      '<strong>Training 1:</strong> Uhr-Übung Putten – bei einem Fehler von vorn',
      '<strong>Training 2:</strong> Zehn Chips in Folge auf das Grün, sonst zurück auf null',
      '<strong>Runde:</strong> 18 Löcher, Stableford zählen',
    ],
  },
  {
    title: 'Woche 12 – Zweite Standortbestimmung',
    meta: 'Ziel: Fortschritt messen',
    text: 'Dieselben Tests wie in Woche 4. Der Vergleich zeigt dir schwarz auf weiß, was sich verändert hat – und wo der nächste Zyklus ansetzt.',
    list: [
      '<strong>Training 1:</strong> Zehn-Bälle-Test Chippen, 18-Loch-Test Putten, Zehn-Bälle-Test Bunker',
      '<strong>Training 2:</strong> Lockeres Training nach Lust',
      '<strong>Runde:</strong> 18 Löcher vorgabenwirksam mit vollem Score-Tagebuch',
    ],
  },
])}

${h2('Realistische Erwartungen', 'erwartungen')}
${table({
  head: ['Nach …', 'Typisches Handicap', 'Was sich verändert hat'],
  rows: [
    ['4 Wochen', '54 – 48', 'Erste gewertete Runden, weniger Totalausfälle'],
    ['12 Wochen (1 Zyklus)', '48 – 40', 'Kurzspiel funktioniert, Putts unter 40'],
    ['1 Saison (2 Zyklen)', '42 – 34', 'Handicap 36 in Reichweite oder erreicht'],
    ['2 Saisons', '34 – 28', 'Solides Freizeitgolf, erste Turniererfolge'],
  ],
  note: 'Diese Werte setzen drei Einheiten pro Woche und mindestens eine vorgabenwirksame Runde pro Monat voraus. Ohne gewertete Runden bewegt sich das Handicap gar nicht – unabhängig davon, wie gut du wirst.',
})}
${callout(
  'Der häufigste Grund für Stillstand',
  '<p>Nicht fehlendes Talent, sondern <strong>zu wenige vorgabenwirksame Runden</strong>. Viele Anfänger warten, bis sie „gut genug“ sind. Das ist ein Denkfehler: Der Handicap-Index sinkt nur über gewertete Runden, und weil nur die besten acht von zwanzig zählen, können schlechte Runden dir praktisch nicht schaden. Melde die Runde an, auch wenn du unsicher bist.</p>',
  'warn'
)}

${h2('Wenn du weniger Zeit hast', 'weniger-zeit')}
${checklist([
  '<strong>Zwei Termine pro Woche:</strong> Streiche die zweite Trainingseinheit, behalte Training 1 und die Runde.',
  '<strong>Ein Termin pro Woche:</strong> Spiele die Runde. Trainiere stattdessen täglich 15 Minuten Putten zu Hause.',
  '<strong>Nur Winter, kein Platz:</strong> Puttingmatte plus Chippen mit Schaumstoffbällen, dazu Setup-Arbeit vor dem Spiegel. Das hält 80 Prozent des Niveaus.',
  '<strong>Unregelmäßig:</strong> Priorisiere immer in dieser Reihenfolge – Putten, Chippen, Eisen 7. Der Driver kommt zuletzt oder gar nicht.',
])}
`;

module.exports = article({
  href: '/training/trainingsplan-54-auf-36.html',
  kicker: 'Training · Plan',
  title: 'Trainingsplan: Von 54 auf 36',
  metaTitle: 'Golf Trainingsplan: Handicap 54 auf 36 in 12 Wochen | Fairway54',
  description:
    'Zwölf-Wochen-Trainingsplan von Handicap 54 auf 36: wo deine Schläge wirklich verloren gehen, drei Einheiten pro Woche mit konkreten Wochenzielen, Standortbestimmungen und realistische Erwartungen.',
  lead:
    'Zwölf Wochen, drei Einheiten pro Woche, klare Wochenziele – ausgerichtet auf das, was bei Handicap 54 tatsächlich Schläge kostet.',
  meta: [
    { icon: 'clock', text: '12 Minuten Lesezeit' },
    { icon: 'target', text: '12-Wochen-Zyklus' },
    { icon: 'trend', text: 'Mit Fortschrittstabelle' },
  ],
  toc: [
    { label: 'Wo deine Schläge verloren gehen', id: 'analyse' },
    { label: 'Der Zwölf-Wochen-Plan', id: 'plan' },
    { label: 'Realistische Erwartungen', id: 'erwartungen' },
    { label: 'Wenn du weniger Zeit hast', id: 'weniger-zeit' },
  ],
  content,
  faq: [
    {
      q: 'Wie lange dauert es von Handicap 54 auf 36?',
      a: '<p>Mit drei Einheiten pro Woche und mindestens einer gewerteten Runde pro Monat schaffen es die meisten in einer bis zwei Saisons. Der begrenzende Faktor ist fast nie die Technik, sondern die Zahl der vorgabenwirksamen Runden – ohne sie bewegt sich der Index nicht.</p>',
    },
    {
      q: 'Wie oft muss ich trainieren?',
      a: '<p>Zwei Trainingseinheiten und eine Runde pro Woche sind der Plan. Wichtiger als die Häufigkeit ist die Regelmäßigkeit: Zweimal 45 Minuten schlagen eine Vier-Stunden-Session am Wochenende deutlich, weil das Nervensystem in kurzen, häufigen Einheiten lernt.</p>',
    },
    {
      q: 'Was soll ich zuerst trainieren?',
      a: '<p>Putten, dann Chippen, dann Eisen 7. In dieser Reihenfolge. Rund 65 Prozent aller Schläge fallen innerhalb von 100 Metern, und die größten Verluste entstehen durch 3-Putts und missglückte Chips. Der Driver kommt zuletzt – oder im ersten Jahr gar nicht.</p>',
    },
    {
      q: 'Warum verbessert sich mein Handicap nicht, obwohl ich besser spiele?',
      a: '<p>Weil dein Handicap nur über vorgabenwirksame Runden sinkt. Übungsrunden zählen nicht, egal wie gut sie waren. Melde regelmäßig registrierte Privatrunden an oder spiele Turniere – da nur die besten acht von zwanzig Runden zählen, können dir schwache Runden dabei kaum schaden.</p>',
    },
  ],
  related: [
    { href: '/training/kurzspiel-chippen-pitchen.html', label: 'Kurzspiel: Chippen & Pitchen' },
    { href: '/training/putten.html', label: 'Putten' },
    { href: '/platz/vorgabenwirksame-runden.html', label: 'Vorgabenwirksame Runden & EDS' },
    { href: '/platz/course-management.html', label: 'Course Management' },
  ],
});
