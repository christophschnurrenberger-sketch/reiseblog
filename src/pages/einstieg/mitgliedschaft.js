'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, cards, doDont } = require('../../components');

const content = `
<p class="lead-p">
  Die Mitgliedschaftsfrage ist die teuerste Entscheidung deines Golfeinstiegs – und die einzige, die du
  jedes Jahr neu treffen kannst. Zwischen 60 Euro und 2.500 Euro pro Jahr liegt der Unterschied nicht in
  der Qualität deines Golfspiels, sondern darin, ob das Modell zu deiner tatsächlichen Spielhäufigkeit passt.
</p>

${callout(
  'Die entscheidende Zahl',
  '<p>Rechne ehrlich aus, wie viele Runden du im Jahr spielen wirst – nicht, wie viele du dir vornimmst. Die meisten Anfänger überschätzen sich um den Faktor zwei. Alles Weitere ergibt sich aus dieser Zahl.</p>',
  'tip'
)}

${h2('Die vier Modelle', 'modelle')}
${cards(
  [
    {
      icon: 'wallet',
      title: 'Fernmitgliedschaft',
      badge: '60–150 € / Jahr',
      text: 'Du bist formal Mitglied in einem Club, meist weit entfernt, und bekommst dadurch den DGV-Ausweis und Handicap-Führung. Spielrecht auf der Heimatanlage ist begrenzt oder nicht enthalten. Du spielst überall als Gast mit Greenfee – oft mit Rabatt.',
    },
    {
      icon: 'users',
      title: 'Vollmitgliedschaft',
      badge: '800–2.500 € / Jahr',
      text: 'Unbegrenztes Spielrecht auf der Heimatanlage, Turnierteilnahme, meist Rangebälle inklusive, oft Kooperationen mit Partnerclubs. Dazu häufig eine einmalige Aufnahmegebühr.',
    },
    {
      icon: 'clock',
      title: 'Eingeschränkte Mitgliedschaft',
      badge: '300–800 € / Jahr',
      text: 'Werktagsmitgliedschaft, Jugend-, Studenten- oder Einsteigertarife. Spielrecht mit zeitlichen Grenzen. Für Berufstätige mit flexiblen Vormittagen oft das beste Preis-Leistungs-Verhältnis.',
    },
    {
      icon: 'flag',
      title: 'Nur Greenfee',
      badge: '40–90 € / Runde',
      text: 'Kein Beitrag, volle Flexibilität, aber kein DGV-Ausweis und damit keine Handicap-Führung. Funktioniert auf öffentlichen Anlagen und als Gast, sobald du eine Platzreife vorweist.',
    },
  ],
  { columns: 2 }
)}

${h2('Ab wann sich was rechnet', 'rechnung')}
<p>
  Die Rechnung ist erfreulich simpel: Beitrag geteilt durch Greenfee ergibt die Zahl der Runden, ab der
  sich ein Modell trägt. Bei einem durchschnittlichen Greenfee von 55 Euro sieht das so aus:
</p>
${table({
  head: ['Modell', 'Jahresbeitrag', 'Break-even', 'Passt zu'],
  rows: [
    ['Fernmitgliedschaft', '80 €', 'sofort (kein Spielrecht enthalten)', '5–15 Runden im Jahr, wechselnde Plätze'],
    ['Werktagsmitgliedschaft', '600 €', 'ca. 11 Runden', 'Flexible Arbeitszeit, 15–30 Runden'],
    ['Vollmitgliedschaft günstig', '900 €', 'ca. 16 Runden', 'Feste Heimatanlage, 20+ Runden'],
    ['Vollmitgliedschaft Ballungsraum', '1.800 €', 'ca. 33 Runden', 'Regelmäßiges Spiel, Turniere, Clubleben'],
  ],
  note: 'Die Break-even-Rechnung berücksichtigt nur Greenfees. Rangebälle, Turniergebühren, Trolley-Stellplatz und Gastronomie-Rabatte verschieben sie zugunsten der Mitgliedschaft – oft um 3 bis 6 Runden.',
})}

${h2('Fernmitgliedschaft: das Einsteigermodell', 'fern')}
<p>
  Für das erste Golfjahr ist die Fernmitgliedschaft in den meisten Fällen die richtige Wahl. Sie kostet
  wenig, verschafft dir aber alles, was du brauchst, um dein Handicap zu führen und auf fremden Anlagen
  spielberechtigt zu sein.
</p>
${h3('Was drin ist', 'fern-inhalt')}
${checklist([
  'DGV-Ausweis – der Nachweis, den fast jede Anlage von Gästen verlangt.',
  'Handicap-Führung: Ohne Mitgliedsclub gibt es keinen Handicap-Index.',
  'Startrecht bei vorgabenwirksamen Runden und offenen Turnieren.',
  'Häufig ein bis drei Greenfee-Gutscheine oder Rabatte bei Partneranlagen.',
])}
${h3('Worauf du achten musst', 'fern-fallen')}
${checklist(
  [
    '<strong>Verbandsbeitrag.</strong> Der beworbene Preis enthält ihn oft nicht. Rechne 25 bis 35 Euro obendrauf.',
    '<strong>Automatische Verlängerung.</strong> Fast alle Modelle verlängern sich stillschweigend, häufig mit Kündigungsfrist von drei Monaten zum Jahresende. Notiere dir den Termin sofort.',
    '<strong>Preissprung im Folgejahr.</strong> Einstiegspreise gelten oft nur für die erste Saison.',
    '<strong>Kein Spielrecht.</strong> Du bist Mitglied, aber du darfst auf „deiner“ Anlage meist nicht ohne Greenfee spielen. Das überrascht viele.',
  ],
  { tone: 'dont' }
)}
${callout(
  'Vor der Unterschrift prüfen',
  '<p>Frag konkret nach: Ist der Verbandsbeitrag enthalten? Wie lange gilt der Preis? Wie ist die Kündigungsfrist? Sind vorgabenwirksame Runden auf Fremdplätzen ohne Zusatzkosten möglich? Vier Fragen, die dir im Zweifel dreistellige Beträge sparen.</p>',
  'warn'
)}

${h2('Wann eine Vollmitgliedschaft die bessere Wahl ist', 'voll')}
<p>
  Die Vollmitgliedschaft wird oft als Statusentscheidung dargestellt. Tatsächlich hat sie handfeste
  Vorteile, die gerade für Anfänger zählen – sie werden nur selten so benannt:
</p>
${doDont({
  doTitle: 'Dafür spricht die Vollmitgliedschaft',
  doItems: [
    '<strong>Du spielst mehr.</strong> Wenn die Runde nichts extra kostet, gehst du auch mal für neun Löcher nach Feierabend. Genau diese Häufigkeit senkt dein Handicap.',
    '<strong>Rangebälle sind oft inklusive.</strong> Bei zwei Trainingseinheiten pro Woche sind das 250–400 Euro Gegenwert.',
    '<strong>Du findest Mitspieler.</strong> Der größte unterschätzte Faktor: Ohne Anschluss hören viele Anfänger im zweiten Jahr auf.',
    '<strong>Clubturniere.</strong> Der einfachste Weg zu vorgabenwirksamen Runden – organisiert, mit Zähler, ohne Aufwand.',
  ],
  dontTitle: 'Dagegen spricht',
  dontItems: [
    'Aufnahmegebühr: einmalig 200 bis 3.000 Euro, häufig nicht erstattungsfähig.',
    'Bindung: meist ein volles Kalenderjahr, oft mit langer Kündigungsfrist.',
    'Du bist an eine Anlage gebunden, bevor du weißt, ob sie dir gefällt.',
    'Bei weniger als 15 Runden im Jahr zahlst du deutlich drauf.',
  ],
})}

${h2('Die Zwischenlösung, die kaum jemand kennt', 'zwischen')}
<p>
  Viele Clubs bieten <strong>Einsteiger- oder Aufbaumitgliedschaften</strong> an: reduzierter Beitrag in den
  ersten ein bis drei Jahren, der schrittweise auf den Vollbeitrag steigt. Häufig ist die Platzreife-Ausbildung
  im Paket enthalten. Diese Tarife stehen selten prominent auf der Website – frag im Sekretariat gezielt nach
  „Einsteigertarif“, „Aufbaumitgliedschaft“ oder „Mitgliedschaft für Neugolfer“.
</p>
<p>
  Ebenfalls verbreitet, aber wenig beworben: <strong>Werktagsmitgliedschaften</strong>. Wenn du zwei Vormittage
  oder Nachmittage pro Woche flexibel bist, bekommst du für 40 bis 60 Prozent des Vollbeitrags praktisch
  denselben Nutzen – denn an Werktagen ist auf den meisten Anlagen ohnehin frei.
</p>

${h2('Entscheidungshilfe', 'entscheidung')}
${table({
  head: ['Deine Situation', 'Empfehlung', 'Warum'],
  rows: [
    ['Erstes Jahr, unsicher ob Golf bleibt', 'Fernmitgliedschaft', 'Minimales Risiko, volle Handicap-Fähigkeit'],
    ['5–12 Runden pro Jahr, wechselnde Plätze', 'Fernmitgliedschaft + Greenfee', 'Break-even wird nie erreicht'],
    ['15–25 Runden, flexible Vormittage', 'Werktagsmitgliedschaft', 'Bester Preis pro Runde'],
    ['25+ Runden, feste Heimatanlage', 'Vollmitgliedschaft', 'Rechnet sich klar, plus Rangebälle und Anschluss'],
    ['Nur Urlaubsgolf, 2–4 Runden', 'Nur Greenfee', 'Kein Beitrag lohnt sich'],
    ['Familie mit Kindern', 'Familientarif erfragen', 'Oft 30–50 % Nachlass, kaum beworben'],
  ],
})}
${callout(
  'Ein Jahr Fernmitgliedschaft ist nie ein Fehler',
  '<p>Wer im ersten Jahr fern startet und im zweiten Jahr in eine Vollmitgliedschaft wechselt, verliert praktisch nichts – höchstens ein paar Greenfee-Euro. Wer umgekehrt sofort voll einsteigt und nach acht Monaten merkt, dass die Anlage oder der Sport doch nicht passt, verliert vierstellig. Das Risiko ist asymmetrisch, also entscheide asymmetrisch.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/einstieg/mitgliedschaft.html',
  kicker: 'Einstieg · Spielrecht',
  title: 'Club, Fernmitgliedschaft oder Greenfee?',
  metaTitle: 'Golf Mitgliedschaft: Fernmitgliedschaft oder Club? Vergleich 2026 | Fairway54',
  description:
    'Fernmitgliedschaft, Vollmitgliedschaft, Werktagstarif oder nur Greenfee: Vier Modelle im Vergleich mit Break-even-Rechnung, versteckten Kosten und einer klaren Entscheidungshilfe für Golfanfänger.',
  lead:
    'Vier Modelle, ein Break-even-Rechenweg und die Vertragsfallen, die im Kleingedruckten stehen – damit du nicht im ersten Jahr vierstellig zu viel bezahlst.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'wallet', text: 'Mit Break-even-Tabelle' },
    { icon: 'alert', text: 'Vertragsfallen benannt' },
  ],
  toc: [
    { label: 'Die vier Modelle', id: 'modelle' },
    { label: 'Ab wann sich was rechnet', id: 'rechnung' },
    { label: 'Fernmitgliedschaft im Detail', id: 'fern' },
    { label: 'Wann eine Vollmitgliedschaft passt', id: 'voll' },
    { label: 'Die Zwischenlösung', id: 'zwischen' },
    { label: 'Entscheidungshilfe', id: 'entscheidung' },
  ],
  content,
  faq: [
    {
      q: 'Brauche ich zwingend eine Mitgliedschaft?',
      a: '<p>Für vorgabenwirksame Runden und damit für jede Handicap-Verbesserung: ja. Ohne Mitgliedschaft in einem DGV-angeschlossenen Club gibt es keinen DGV-Ausweis und keine Handicap-Führung. Für reines Freizeitgolf auf öffentlichen Anlagen reicht die Platzreife.</p>',
    },
    {
      q: 'Kann ich mit einer Fernmitgliedschaft an Turnieren teilnehmen?',
      a: '<p>An offenen Turnieren auf fremden Anlagen in der Regel ja – du brauchst DGV-Ausweis und ein gültiges Handicap, beides liefert die Fernmitgliedschaft. Clubinterne Meisterschaften bleiben den Mitgliedern der jeweiligen Anlage vorbehalten.</p>',
    },
    {
      q: 'Was ist eine Aufnahmegebühr und ist sie verhandelbar?',
      a: '<p>Eine einmalige Zahlung beim Eintritt in einen Club, oft zwischen 200 und 3.000 Euro. Sie ist häufiger verhandelbar, als man denkt – vor allem gegen Jahresende, wenn Clubs ihre Mitgliederzahlen für das Folgejahr planen, und bei Neugolfern, die als langfristige Mitglieder interessant sind. Fragen kostet nichts.</p>',
    },
    {
      q: 'Kann ich mitten im Jahr wechseln?',
      a: '<p>Meist nur zum Jahresende, mit Kündigungsfristen von häufig drei Monaten. Manche Clubs bieten unterjährige Einstiege mit anteiligem Beitrag an – das lohnt vor allem ab August, wenn die Saison schon halb vorbei ist.</p>',
    },
  ],
  related: [
    { href: '/einstieg/was-kostet-golf.html', label: 'Was Golf wirklich kostet' },
    { href: '/platz/vorgabenwirksame-runden.html', label: 'Vorgabenwirksame Runden & EDS' },
    { href: '/einstieg/platzreife.html', label: 'Platzreife: Ablauf, Kosten, Prüfung' },
  ],
});
