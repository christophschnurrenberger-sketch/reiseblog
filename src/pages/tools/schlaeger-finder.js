'use strict';

const article = require('../_article');
const { h2, callout, checklist, esc } = require('../../components');

/**
 * Die sieben Fragen des Finders.
 * `key` landet als data-key am Schritt, `value` am jeweiligen Button –
 * die Auswertung passiert in src/assets/site.js (initFinder).
 */
const QUESTIONS = [
  {
    key: 'frequency',
    q: 'Wie oft wirst du in den nächsten zwölf Monaten realistisch spielen oder trainieren?',
    hint: 'Bitte ehrlich schätzen, nicht optimistisch. Die meisten Anfänger überschätzen sich um den Faktor zwei – und kaufen deshalb zu viel.',
    options: [
      { value: 'selten', label: 'Seltener als zweimal im Monat', note: 'Gelegenheitsspiel, Urlaubsgolf, unregelmäßig' },
      { value: 'regelmaessig', label: 'Zwei- bis viermal im Monat', note: 'Der typische Einsteiger-Rhythmus' },
      { value: 'oft', label: 'Wöchentlich oder öfter', note: 'Du meinst es ernst und hast die Zeit dafür' },
    ],
  },
  {
    key: 'budget',
    q: 'Was willst du insgesamt für die erste Ausrüstung ausgeben?',
    hint: 'Gemeint ist alles zusammen: Schläger, Bag, Bälle und Zubehör. Schuhe und Kleidung sind nicht eingerechnet.',
    options: [
      { value: 'klein', label: 'Bis 400 Euro', note: 'Gebraucht oder leihen – funktioniert erstaunlich gut' },
      { value: 'mittel', label: '400 bis 900 Euro', note: 'Der Bereich für ein neues Komplettset' },
      { value: 'gross', label: 'Über 900 Euro', note: 'Einzelschläger mit Fitting werden interessant' },
    ],
  },
  {
    key: 'platzreife',
    q: 'Wie weit bist du mit der Platzreife?',
    hint: 'Der Zeitpunkt des Kaufs ist fast so wichtig wie das, was du kaufst.',
    options: [
      { value: 'nein', label: 'Noch nicht begonnen', note: 'In der Ausbildung sind Leihschläger meist enthalten' },
      { value: 'laeuft', label: 'Mitten in der Ausbildung', note: 'Du weißt langsam, wie du schwingst' },
      { value: 'ja', label: 'Bestanden', note: 'Der richtige Zeitpunkt zum Kaufen' },
    ],
  },
  {
    key: 'height',
    q: 'Wie groß bist du?',
    hint: 'Standardschläger sind auf etwa 175 bis 180 cm ausgelegt. Wer deutlich darüber oder darunter liegt, spielt mit Schlägern von der Stange objektiv falsch.',
    options: [
      { value: 'klein', label: 'Unter 165 cm', note: 'Kürzere Schäfte nötig' },
      { value: 'normal', label: '165 bis 180 cm', note: 'Standardlänge passt meist' },
      { value: 'gross', label: '180 bis 190 cm', note: 'Etwas länger und aufrechter' },
      { value: 'sehrgross', label: 'Über 190 cm', note: 'Anpassung fast immer nötig' },
    ],
  },
  {
    key: 'tempo',
    q: 'Wie würdest du dein Schwungtempo einschätzen?',
    hint: 'Ein guter Anhaltspunkt: Wie weit fliegt dein Eisen 7? Unter 105 Metern ist ruhig, über 125 Metern kraftvoll.',
    options: [
      { value: 'ruhig', label: 'Eher ruhig', note: 'Eisen 7 unter 105 m – weicher Schaft passt' },
      { value: 'mittel', label: 'Durchschnittlich', note: 'Eisen 7 zwischen 105 und 125 m' },
      { value: 'kraftvoll', label: 'Kraftvoll und schnell', note: 'Eisen 7 über 125 m' },
    ],
  },
  {
    key: 'hand',
    q: 'Rechts- oder Linkshänder?',
    hint: 'Für Linkshänder ist die Auswahl kleiner und der Gebrauchtmarkt deutlich dünner – das solltest du bei der Planung wissen.',
    options: [
      { value: 'rechts', label: 'Rechtshänder', note: 'Volle Auswahl, Handschuh an der linken Hand' },
      { value: 'links', label: 'Linkshänder', note: 'Auf die Kennzeichnung „LH“ achten' },
    ],
  },
  {
    key: 'transport',
    q: 'Willst du dein Bag tragen oder ziehen?',
    hint: 'Auf 18 Löchern gehst du sechs bis acht Kilometer. Müdigkeit am Ende der Runde kostet mehr Schläge, als die meisten erwarten.',
    options: [
      { value: 'tragen', label: 'Tragen', note: 'Vor allem für 9-Loch-Runden sinnvoll' },
      { value: 'ziehen', label: 'Trolley nutzen', note: 'Ab regelmäßigen 18 Löchern die bessere Wahl' },
    ],
  },
];

function buildQuiz() {
  const progress = `<div class="quiz-progress" aria-hidden="true">${QUESTIONS.map(() => '<span></span>').join('')}</div>`;

  const stepsHtml = QUESTIONS.map(
    (question, i) => `<div class="quiz-step${i === 0 ? ' is-active' : ''}" data-key="${esc(question.key)}">
      <p class="quiz-q"><span style="color:var(--c-gold);font-family:var(--font-num);font-size:.85rem">${String(i + 1).padStart(2, '0')} / ${String(QUESTIONS.length).padStart(2, '0')}</span><br>${esc(question.q)}</p>
      <p class="quiz-hint">${esc(question.hint)}</p>
      <div class="quiz-options">
        ${question.options
          .map(
            (o) => `<button type="button" class="quiz-option" data-value="${esc(o.value)}">
            <strong>${esc(o.label)}</strong>
            <span>${esc(o.note)}</span>
          </button>`
          )
          .join('')}
      </div>
      ${i > 0 ? '<p style="margin-top:1rem"><button type="button" class="btn btn--secondary btn--sm" data-back>Zurück</button></p>' : ''}
    </div>`
  ).join('');

  return `<div class="tool" id="finder">
    ${progress}
    ${stepsHtml}
    <div class="tool-result" data-result hidden></div>
  </div>`;
}

const content = `
<p class="lead-p">
  Sieben Fragen zu Budget, Spielhäufigkeit, Körpergröße und Schwungtempo – heraus kommt eine konkrete
  Empfehlung mit Schaftflex, Längenanpassung, Bag-Typ und Preisrahmen. Der Finder rechnet vollständig
  in deinem Browser; es werden keine Daten übertragen und nichts gespeichert.
</p>

${buildQuiz()}

${h2('Worauf die Empfehlung beruht', 'grundlage')}
<p>
  Der Finder wendet vier Regeln an, die sich für Handicap 54 bis 36 durchgängig bewährt haben:
</p>
${checklist([
  '<strong>Zeitpunkt vor Ausrüstung.</strong> Wer noch in der Platzreife-Ausbildung steckt, bekommt keine Kaufempfehlung, sondern den Rat zu leihen. Leihschläger sind dort fast immer enthalten.',
  '<strong>Halbsatz statt Vollsatz.</strong> Sieben bis acht Schläger decken jede Anfängersituation ab. Für sechs Schläger zu bezahlen, die du nie benutzt, ergibt keinen Sinn.',
  '<strong>Im Zweifel weicherer Schaft.</strong> Ein zu weicher Schaft kostet ein paar Meter, ein zu harter kostet das gesamte Schlaggefühl und bestraft jeden unsauberen Treffer.',
  '<strong>Länge vor Marke.</strong> Bei deutlich abweichender Körpergröße ist die Schaftlänge wichtiger als jedes Markenlogo – falsche Länge erzeugt Ausgleichsbewegungen, die später mühsam zu korrigieren sind.',
])}

${callout(
  'Was der Finder nicht kann',
  '<p>Er ersetzt kein Fitting und keinen Probeschlag. Gerade beim <strong>Putter</strong> zählt das Gefühl mehr als jede Spezifikation – den solltest du immer auf einem Übungsgrün ausprobieren, bevor du ihn kaufst. Der Finder liefert dir den Rahmen, innerhalb dessen du suchst.</p>',
  'info'
)}

${h2('Und danach?', 'danach')}
<p>
  Wenn du dein Ergebnis hast, führen diese drei Artikel weiter:
</p>
${checklist([
  '<a href="/ausruestung/erstausruestung-checkliste.html">Erstausrüstung: Die Checkliste</a> – alle elf Positionen mit Preisen für drei Budgetstufen.',
  '<a href="/ausruestung/golfschlaeger-anfaenger.html">Golfschläger für Anfänger</a> – welche Schläger im Halbsatz stecken und warum kein Driver.',
  '<a href="/ausruestung/gebraucht-kaufen.html">Gebraucht kaufen ohne Reinfall</a> – die zehn Prüfpunkte, falls dein Ergebnis Richtung Gebrauchtkauf zeigt.',
])}
`;

module.exports = article({
  href: '/tools/schlaeger-finder.html',
  kicker: 'Werkzeug · Kostenlos',
  title: 'Schläger-Finder',
  metaTitle: 'Golfschläger-Finder: Passende Ausrüstung in 7 Fragen | Fairway54',
  description:
    'Kostenloser Schläger-Finder für Golfanfänger: Sieben Fragen zu Budget, Spielhäufigkeit, Körpergröße und Schwungtempo – heraus kommt eine konkrete Empfehlung mit Schaftflex, Länge und Preisrahmen.',
  lead:
    'Sieben Fragen, eine konkrete Empfehlung mit Schaftflex, Längenanpassung und Preisrahmen. Läuft komplett im Browser, ohne Datenübertragung.',
  meta: [
    { icon: 'clock', text: '2 Minuten' },
    { icon: 'bag', text: 'Konkrete Empfehlung' },
    { icon: 'shield', text: 'Keine Datenübertragung' },
  ],
  content,
  faq: [
    {
      q: 'Werden meine Antworten gespeichert?',
      a: '<p>Nein. Der Finder rechnet vollständig in deinem Browser. Es werden keine Daten an einen Server übertragen, nichts gespeichert und keine Cookies gesetzt. Lädst du die Seite neu, ist alles zurückgesetzt.</p>',
    },
    {
      q: 'Ersetzt der Finder ein Fitting?',
      a: '<p>Nein. Ein Fitting misst deinen konkreten Schwung mit echten Schlägern. Der Finder liefert dir den sinnvollen Rahmen – Setgröße, Flex, Länge, Budget – innerhalb dessen du suchst. Für Anfänger ist dieser Rahmen meist ausreichend; ein Fitting lohnt sich vor allem bei sehr großer oder kleiner Körpergröße.</p>',
    },
    {
      q: 'Warum empfiehlt der Finder mir, nichts zu kaufen?',
      a: '<p>Weil das bei seltener Spielhäufigkeit und kleinem Budget objektiv die beste Entscheidung ist. In der Platzreife-Ausbildung sind Leihschläger fast immer enthalten, und erst danach weißt du, wie du schwingst. Wer zu früh kauft, kauft in der Regel zweimal.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/erstausruestung-checkliste.html', label: 'Erstausrüstung: Die Checkliste' },
    { href: '/ausruestung/golfschlaeger-anfaenger.html', label: 'Golfschläger für Anfänger' },
    { href: '/ausruestung/komplettsets.html', label: 'Komplettsets im Vergleich' },
  ],
});
