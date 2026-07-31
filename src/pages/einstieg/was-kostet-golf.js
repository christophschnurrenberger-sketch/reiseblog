'use strict';

const article = require('../_article');
const { h2, h3, callout, table, stats, checklist, cards } = require('../../components');

const content = `
<p class="lead-p">
  Golf gilt als teuer. Das stimmt – und es stimmt nicht. Es gibt Wege, die im ersten Jahr unter 700 Euro
  bleiben, und es gibt Wege, die 5.000 Euro kosten, ohne dass du dadurch besser spielst. Der Unterschied
  liegt fast vollständig in drei Entscheidungen: Mitgliedschaftsmodell, Ausrüstungskauf und Spielhäufigkeit.
  Hier stehen die realen Zahlen, ohne Beschönigung in die eine oder andere Richtung.
</p>

${stats([
  { value: '600 €', label: 'Sparsames erstes Jahr', note: 'Platzreife im Gruppenkurs, Fernmitgliedschaft, gebrauchte Schläger.' },
  { value: '1.400 €', label: 'Typisches erstes Jahr', note: 'Der realistische Mittelwert für die meisten Einsteiger.' },
  { value: '3.500 €+', label: 'Komfortables erstes Jahr', note: 'Vollmitgliedschaft, neues Set, Einzelunterricht.' },
])}

${h2('Die vier Kostenblöcke', 'bloecke')}
${cards(
  [
    {
      icon: 'book',
      title: '1. Ausbildung',
      text: 'Platzreife-Kurs, danach optional weitere Stunden beim Pro. Einmalig 250–600 €, danach 0–600 € pro Jahr.',
    },
    {
      icon: 'users',
      title: '2. Spielrecht',
      text: 'Mitgliedschaft oder Greenfee. Die größte Stellschraube überhaupt: 60 € bis 2.500 € pro Jahr.',
    },
    {
      icon: 'bag',
      title: '3. Ausrüstung',
      text: 'Schläger, Bag, Schuhe, Kleidung, Bälle. Einmalig 250–2.000 €, danach 50–200 € pro Jahr Verschleiß.',
    },
    {
      icon: 'wallet',
      title: '4. Laufendes Spiel',
      text: 'Greenfees, Rangebälle, Turniergebühren, Fahrtkosten. 200–1.500 € pro Jahr, je nach Häufigkeit.',
    },
  ],
  { columns: 4 }
)}

${h2('Das erste Jahr in drei Varianten', 'erstes-jahr')}
${table({
  head: ['Position', 'Sparsam', 'Typisch', 'Komfortabel'],
  rows: [
    ['Platzreife', '250 € (Gruppenkurs)', '400 € (Gruppe + Einzelstunden)', '900 € (Einzelunterricht)'],
    ['Spielrecht', '80 € (Fernmitgliedschaft)', '350 € (günstiger Club / Fernmitgl. + Greenfees)', '1.400 € (Vollmitgliedschaft)'],
    ['Schläger', '180 € (gebrauchter Halbsatz)', '450 € (neues Komplettset)', '1.300 € (Einzelschläger + Fitting)'],
    ['Bag & Trolley', '40 € (gebraucht)', '120 € (Standbag)', '350 € (Bag + 3-Rad-Trolley)'],
    ['Schuhe & Kleidung', '90 €', '200 €', '450 €'],
    ['Bälle & Zubehör', '40 € (Lakeballs)', '90 €', '200 €'],
    ['Greenfees / Runden', '150 € (5 Runden)', '400 € (12 Runden)', '700 € (in Mitgliedschaft enthalten + Gastrunden)'],
    ['<strong>Summe Jahr 1</strong>', '<strong>ca. 830 €</strong>', '<strong>ca. 2.010 €</strong>', '<strong>ca. 5.300 €</strong>'],
  ],
  note: 'Die Spalten sind in sich konsistent gerechnet. Wer einzelne Positionen mischt – etwa Fernmitgliedschaft mit neuem Set – landet dazwischen. Regionale Unterschiede sind erheblich: Im Umland von München, Hamburg oder Düsseldorf liegen Beiträge und Greenfees deutlich über dem Bundesschnitt.',
})}
${callout(
  'Der ehrlichste Wert',
  '<p>Für die meisten Einsteiger, die es ernst meinen, aber nicht übertreiben, liegt das erste Jahr bei <strong>1.200 bis 1.800 Euro</strong>. Das ist die Spanne, in der Platzreife, eine günstige Mitgliedschaft, eine gebrauchte oder mittelpreisige Ausstattung und rund 12 bis 15 Runden zusammenkommen.</p>',
  'money'
)}

${h2('Ab Jahr 2 wird es deutlich günstiger', 'jahr-2')}
<p>
  Der große Einmalblock – Platzreife und Erstausrüstung – fällt weg. Was bleibt, ist das laufende Spiel:
</p>
${table({
  head: ['Position', 'Sparsam', 'Typisch', 'Komfortabel'],
  rows: [
    ['Mitgliedschaft', '80 €', '350 €', '1.400 €'],
    ['Greenfees', '250 € (8 Gastrunden)', '400 €', '500 € (Gastrunden auf Fremdplätzen)'],
    ['Training / Pro', '0 €', '180 € (3 Stunden)', '600 €'],
    ['Bälle & Verschleiß', '50 €', '110 €', '250 €'],
    ['Turniergebühren', '0 €', '80 €', '250 €'],
    ['<strong>Summe pro Jahr</strong>', '<strong>ca. 380 €</strong>', '<strong>ca. 1.120 €</strong>', '<strong>ca. 3.000 €</strong>'],
  ],
})}

${h2('Die drei größten Spar-Hebel', 'sparen')}
${h3('Hebel 1: Das Mitgliedschaftsmodell', 'hebel-mitgliedschaft')}
<p>
  Das ist mit Abstand der größte Posten – und der, bei dem Anfänger am häufigsten zu viel bezahlen. Eine
  Vollmitgliedschaft mit 1.400 Euro Jahresbeitrag rechnet sich erst ab etwa 25 bis 30 Runden im Jahr.
  Wer zehnmal spielt, fährt mit Fernmitgliedschaft plus Greenfee erheblich günstiger. Die vollständige
  Rechnung steht unter <a href="/einstieg/mitgliedschaft.html">Club, Fernmitgliedschaft oder Greenfee</a>.
</p>
${h3('Hebel 2: Gebraucht statt neu', 'hebel-gebraucht')}
<p>
  Golfschläger verlieren enorm an Wert, ohne wesentlich an Spielbarkeit zu verlieren. Ein Eisensatz, der
  vor vier Jahren 700 Euro kostete, liegt heute bei 200 bis 280 Euro – und er ist für Handicap 54 bis 36
  in keiner messbaren Weise schlechter als das aktuelle Modell. Worauf du achten musst, steht unter
  <a href="/ausruestung/gebraucht-kaufen.html">Gebraucht kaufen ohne Reinfall</a>.
</p>
${h3('Hebel 3: Die richtige Tageszeit und Saison', 'hebel-zeit')}
<p>
  Greenfees sind fast überall nach Nachfrage gestaffelt. Typische Ersparnisse:
</p>
${table({
  head: ['Variante', 'Ersparnis gegenüber Wochenende', 'Haken'],
  rows: [
    ['Werktags vormittags', '30–50 %', 'Nur mit flexibler Arbeitszeit'],
    ['Twilight / Nachmittagstarif', '30–60 %', 'Ab ca. 15–16 Uhr, im Herbst wird es knapp mit dem Licht'],
    ['9-Loch statt 18-Loch', '40–55 %', 'Für Anfänger ohnehin oft die bessere Wahl'],
    ['Nebensaison (März, Oktober)', '20–40 %', 'Nasser Boden, kürzere Tage'],
    ['Greenfee-Kooperationen der Mitgliedschaft', '20–50 %', 'Nur bei bestimmten Modellen'],
  ],
})}
${callout(
  'Für Anfänger doppelt sinnvoll',
  '<p>Neun Löcher statt achtzehn sparen nicht nur Geld, sondern passen auch besser zur Konzentrationsspanne beim Einstieg. Nach zwölf Löchern lassen bei den meisten Anfängern Technik und Fokus deutlich nach – die letzten sechs Löcher sind dann teuer bezahlter Frust.</p>',
  'tip'
)}

${h2('Kosten, die niemand einplant', 'versteckt')}
${checklist([
  '<strong>Fahrtkosten.</strong> 30 Kilometer pro Weg, zweimal pro Woche, sind über eine Saison schnell 400 bis 600 Euro. Die Platzwahl ist auch eine Kostenentscheidung.',
  '<strong>Rangebälle.</strong> 3 bis 5 Euro pro Korb. Wer zweimal pro Woche zwei Körbe schlägt, zahlt über die Saison 250 bis 400 Euro. Viele Mitgliedschaften enthalten Rangebälle – ein Kriterium, das kaum jemand vergleicht.',
  '<strong>Verlorene Bälle.</strong> Im ersten Jahr verlierst du realistisch 100 bis 200 Bälle. Mit Lakeballs sind das 60 bis 120 Euro, mit Premiumbällen das Fünffache.',
  '<strong>Gastronomie.</strong> Das Getränk nach der Runde gehört zur Kultur. 10 bis 20 Euro pro Runde summieren sich.',
  '<strong>Turniergebühren.</strong> 15 bis 40 Euro pro Turnier – dafür oft inklusive Verpflegung und Preisen.',
  '<strong>Verbands- und Sportbeitrag.</strong> Bei vielen günstigen Mitgliedschaften kommt ein Verbandsbeitrag von 25 bis 35 Euro obendrauf, der im Werbepreis nicht enthalten ist.',
])}

${h2('Der günstigste seriöse Einstieg', 'guenstigster-weg')}
<p>
  Wenn Budget der begrenzende Faktor ist, sieht der sinnvollste Weg so aus – und er ist ausdrücklich kein
  schlechterer Weg, sondern für viele sogar der bessere:
</p>
${checklist([
  'Platzreife im Gruppenkurs, ergänzt um zwei Einzelstunden für Griff und Setup (ca. 320 €).',
  'Fernmitgliedschaft mit DGV-Ausweis statt Vollmitgliedschaft (ca. 60–120 € pro Jahr).',
  'Gebrauchter Halbsatz mit sieben Schlägern statt neuem 14er-Set (ca. 180–280 €).',
  'Lakeballs statt Markenbälle, solange du mehr als fünf Bälle pro Runde verlierst (ca. 25 € pro 50 Stück).',
  'Neun-Loch-Runden werktags statt achtzehn Löcher am Wochenende (spart 50–70 % Greenfee).',
  'Gebrauchtes Standbag statt Trolley, solange du unter neun Löchern spielst (ca. 30–50 €).',
])}
<p>
  Damit landest du im ersten Jahr bei etwa <strong>700 bis 900 Euro</strong> inklusive rund zehn Runden.
  Ab dem zweiten Jahr sinkt der Betrag auf etwa 350 bis 450 Euro – das ist weniger, als viele Fitnessstudios
  kosten.
</p>
`;

module.exports = article({
  href: '/einstieg/was-kostet-golf.html',
  kicker: 'Einstieg · Budget',
  title: 'Was Golf wirklich kostet',
  metaTitle: 'Was kostet Golf für Anfänger? Alle Kosten 2026 im Überblick | Fairway54',
  description:
    'Golf-Kosten für Anfänger ehrlich aufgeschlüsselt: Platzreife, Mitgliedschaft, Ausrüstung und Greenfees in drei Varianten – von 830 Euro sparsam bis 5.300 Euro komfortabel, plus die Kosten, die niemand einplant.',
  lead:
    'Drei durchgerechnete Varianten für dein erstes Jahr, die realen Folgekosten ab Jahr 2 – und die drei Hebel, mit denen du den Betrag halbierst, ohne schlechter zu spielen.',
  meta: [
    { icon: 'clock', text: '9 Minuten Lesezeit' },
    { icon: 'wallet', text: 'Vollständig durchgerechnet' },
    { icon: 'info', text: 'Inklusive versteckter Kosten' },
  ],
  toc: [
    { label: 'Die vier Kostenblöcke', id: 'bloecke' },
    { label: 'Das erste Jahr in drei Varianten', id: 'erstes-jahr' },
    { label: 'Ab Jahr 2 wird es günstiger', id: 'jahr-2' },
    { label: 'Die drei größten Spar-Hebel', id: 'sparen' },
    { label: 'Kosten, die niemand einplant', id: 'versteckt' },
    { label: 'Der günstigste seriöse Einstieg', id: 'guenstigster-weg' },
  ],
  content,
  faq: [
    {
      q: 'Ist Golf teurer als andere Sportarten?',
      a: '<p>Im ersten Jahr ja, ab dem zweiten Jahr nicht unbedingt. Wer mit Fernmitgliedschaft und Gebrauchtausrüstung startet, liegt ab Jahr 2 bei 350 bis 500 Euro jährlich – vergleichbar mit einem Fitnessstudio oder einer Skisaison. Teuer wird Golf durch Vollmitgliedschaften in Ballungsräumen und durch jährlich neue Ausrüstung.</p>',
    },
    {
      q: 'Lohnt sich eine Vollmitgliedschaft im ersten Jahr?',
      a: '<p>In den allermeisten Fällen nicht. Sie rechnet sich rechnerisch erst ab etwa 25 bis 30 Runden pro Jahr – eine Zahl, die im ersten Jahr fast niemand erreicht, weil die Platzreife Zeit kostet und das Selbstvertrauen erst wachsen muss. Steig im zweiten Jahr um, wenn du weißt, wie oft du wirklich spielst.</p>',
    },
    {
      q: 'Was kostet eine einzelne Runde als Gast?',
      a: '<p>Greenfees liegen in Deutschland typischerweise zwischen 40 und 90 Euro für 18 Löcher, mit deutlichen Ausschlägen nach oben in Ballungsräumen und Ferienregionen. Werktags, nachmittags und auf 9 Löchern zahlst du oft nur die Hälfte.</p>',
    },
    {
      q: 'Kann ich Golf ohne Mitgliedschaft spielen?',
      a: '<p>Öffentliche Anlagen und Pay-and-Play-Plätze ja. Für die meisten regulären 18-Loch-Plätze und für jede vorgabenwirksame Runde brauchst du aber einen DGV-Ausweis – und den bekommst du nur über eine Mitgliedschaft, wobei eine Fernmitgliedschaft ab etwa 60 Euro jährlich ausreicht.</p>',
    },
  ],
  related: [
    { href: '/einstieg/mitgliedschaft.html', label: 'Club, Fernmitgliedschaft oder Greenfee?' },
    { href: '/ausruestung/gebraucht-kaufen.html', label: 'Gebraucht kaufen ohne Reinfall' },
    { href: '/ausruestung/erstausruestung-checkliste.html', label: 'Erstausrüstung: Die Checkliste' },
    { href: '/einstieg/platzreife.html', label: 'Platzreife: Ablauf, Kosten, Prüfung' },
  ],
});
