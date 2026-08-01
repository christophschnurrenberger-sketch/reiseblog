'use strict';

const article = require('../_article');
const { h2, h3, callout, checklist, table } = require('../../components');

const tool = `<div class="tool" id="scorer">
  <h2 style="margin-top:0;color:var(--c-ink);font-size:1.25rem;font-weight:800">1. Platzdaten und dein Handicap</h2>
  <p style="margin:.4rem 0 1.2rem;color:var(--c-muted);font-size:.92rem">
    Course Rating, Slope und Par stehen auf der Scorekarte – jeweils für den Abschlag, von dem du spielst.
  </p>
  <div class="tool-grid">
    <div class="field">
      <label for="sc-hi">Handicap-Index</label>
      <input type="number" id="sc-hi" data-hi value="54" min="-10" max="54" step="0.1">
    </div>
    <div class="field">
      <label for="sc-slope">Slope</label>
      <input type="number" id="sc-slope" data-slope value="113" min="55" max="155" step="1">
    </div>
    <div class="field">
      <label for="sc-cr">Course Rating</label>
      <input type="number" id="sc-cr" data-cr value="72" min="50" max="85" step="0.1">
    </div>
    <div class="field">
      <label for="sc-par">Par des Platzes</label>
      <input type="number" id="sc-par" data-par value="72" min="27" max="78" step="1">
    </div>
    <div class="field">
      <label for="sc-holes">Anzahl Löcher</label>
      <select id="sc-holes" data-holes>
        <option value="18">18 Löcher</option>
        <option value="9">9 Löcher</option>
      </select>
    </div>
  </div>

  <h2 style="margin-top:2rem;color:var(--c-ink);font-size:1.25rem;font-weight:800">2. Deine Schläge Loch für Loch</h2>
  <p style="margin:.4rem 0 1.2rem;color:var(--c-muted);font-size:.92rem">
    Par und Stroke Index (SI) sind mit Standardwerten vorbelegt – trag deine echten Werte von der
    Scorekarte ein. Die Punkte erscheinen sofort.
  </p>
  <div data-holes-grid></div>

  <div class="tool-actions">
    <button type="button" class="btn btn--secondary" data-scorer-reset>Zurücksetzen</button>
  </div>

  <div class="tool-result" data-scorer-result hidden></div>
</div>`;

const content = `
<p class="lead-p">
  Zwei Rechnungen in einem Werkzeug: Wie viele Vorgabenschläge bekommst du auf diesem Platz – und was
  ergibt deine Runde in Stableford-Punkten? Der Rechner verteilt die Vorgabenschläge nach Stroke Index
  auf die einzelnen Löcher und ordnet am Ende ein, ob die Runde dein Handicap bewegen würde.
</p>

${tool}

${h2('Wie gerechnet wird', 'formel')}
${h3('Course Handicap', 'formel-ch')}
<blockquote>Course Handicap = Handicap-Index × (Slope ÷ 113) + (Course Rating − Par)</blockquote>
<p>
  Dein <strong>Handicap-Index</strong> ist platzunabhängig. Das <strong>Course Handicap</strong> ist die
  Zahl, die auf der Runde tatsächlich zählt: Sie berücksichtigt, wie schwer dieser konkrete Platz von
  diesem konkreten Abschlag ist. Auf einem schweren Platz bekommst du entsprechend mehr Vorgabenschläge.
</p>

${h3('Verteilung der Vorgabenschläge', 'formel-verteilung')}
<p>
  Die Schläge werden nach dem <strong>Stroke Index (SI)</strong> verteilt – der Schwierigkeitsrangfolge
  der Löcher von 1 (schwerstes) bis 18 (leichtestes):
</p>
${checklist([
  '<strong>Course Handicap 18:</strong> genau ein Schlag auf jedem Loch.',
  '<strong>Course Handicap 24:</strong> ein Schlag überall, plus ein zweiter auf den Löchern mit SI 1 bis 6.',
  '<strong>Course Handicap 36:</strong> zwei Schläge auf jedem Loch.',
  '<strong>Course Handicap 54:</strong> drei Schläge auf jedem Loch.',
])}

${h3('Stableford-Punkte', 'formel-punkte')}
${table({
  head: ['Nettoergebnis auf dem Loch', 'Punkte'],
  rows: [
    ['2 oder mehr über Par', '0'],
    ['1 über Par (Netto-Bogey)', '1'],
    ['Par (Netto-Par)', '2'],
    ['1 unter Par (Netto-Birdie)', '3'],
    ['2 unter Par (Netto-Eagle)', '4'],
  ],
  note: 'Netto = deine Schläge auf dem Loch minus die Vorgabenschläge, die dir auf diesem Loch zustehen.',
})}
<p>
  <strong>36 Punkte auf 18 Löchern</strong> bedeuten: exakt nach deiner Vorgabe gespielt. Auf neun
  Löchern ist der entsprechende Wert 18 Punkte, und es wird die Hälfte deines Course Handicaps angesetzt.
</p>

${callout(
  'Wofür der Rechner gut ist – und wofür nicht',
  '<p>Er bildet die Systematik ab und hilft dir, sie zu verstehen. <strong>Verbindlich ist immer die Berechnung deines Clubs</strong> bzw. des DGV-Serviceportals: Dort fließen Faktoren wie das Play-Condition-Calculation-Verfahren ein, die ein einfacher Rechner nicht abbilden kann. Nutze ihn zum Nachvollziehen und Üben, nicht als offizielle Auskunft.</p>',
  'info'
)}

${h2('Drei typische Anwendungsfälle', 'anwendung')}
${checklist([
  '<strong>Vor der Runde:</strong> Handicap-Index und die Platzdaten von der Scorekarte eintragen – du siehst sofort, wie viele Vorgabenschläge du bekommst und auf welchen Löchern.',
  '<strong>Nach der Runde:</strong> Schläge Loch für Loch eintragen und die Stableford-Punkte prüfen. Gut, um die Rechnung nachzuvollziehen, bevor du dich auf die Software im Sekretariat verlässt.',
  '<strong>Zur Zielsetzung:</strong> Durchspielen, welches Ergebnis pro Loch für 36 Punkte nötig wäre. Bei Handicap 36 ist das ein Doppelbogey auf jedem Loch – eine Erkenntnis, die vielen Anfängern erheblich Druck nimmt.',
])}

${callout(
  'Der Blick, der am meisten hilft',
  '<p>Trag eine deiner letzten Runden ein und schau dir an, wie viele Löcher <strong>null Punkte</strong> ergeben haben. Genau dort liegt dein Handicap – nicht bei den Löchern mit einem Punkt. Katastrophenlöcher zu vermeiden bringt dich schneller voran als gute Löcher zu verbessern. Wie das geht, steht unter <a href="/platz/course-management.html">Course Management</a>.</p>',
  'tip'
)}
`;

module.exports = article({
  href: '/tools/stableford-rechner.html',
  kicker: 'Werkzeug · Kostenlos',
  title: 'Stableford- und Handicap-Rechner',
  metaTitle: 'Stableford-Rechner & Course Handicap berechnen | Fairway54',
  description:
    'Kostenloser Stableford-Rechner: Course Handicap aus Index, Slope und Course Rating berechnen, Vorgabenschläge nach Stroke Index verteilen und Stableford-Punkte Loch für Loch ermitteln – inklusive Einordnung.',
  lead:
    'Course Handicap berechnen, Vorgabenschläge verteilen, Stableford-Punkte Loch für Loch mitzählen – mit Einordnung, ob die Runde dein Handicap bewegt.',
  meta: [
    { icon: 'trend', text: 'Für 9 und 18 Löcher' },
    { icon: 'target', text: 'Mit Vorgabenverteilung' },
    { icon: 'shield', text: 'Keine Datenübertragung' },
  ],
  content,
  faq: [
    {
      q: 'Wie berechnet sich das Course Handicap?',
      a: '<p>Course Handicap = Handicap-Index × (Slope ÷ 113) + (Course Rating − Par). Der Index ist platzunabhängig, das Course Handicap berücksichtigt die Schwierigkeit des konkreten Platzes vom konkreten Abschlag. Auf einem schweren Platz bekommst du entsprechend mehr Vorgabenschläge.</p>',
    },
    {
      q: 'Wo finde ich Slope und Course Rating?',
      a: '<p>Auf der Scorekarte, jeweils getrennt nach Abschlagfarbe. Standard-Slope ist 113, die Spanne reicht etwa von 55 bis 155. Am ersten Abschlag hängt außerdem meist eine Umrechnungstabelle, die dir das Course Handicap direkt ablesbar macht.</p>',
    },
    {
      q: 'Wie viele Stableford-Punkte sind gut?',
      a: '<p>36 Punkte auf 18 Löchern bedeuten, dass du exakt nach deiner Vorgabe gespielt hast. Mehr als 36 heißt besser als dein Handicap – eine solche Runde senkt deinen Index. Auf neun Löchern ist der entsprechende Wert 18 Punkte.</p>',
    },
    {
      q: 'Ist das Ergebnis offiziell?',
      a: '<p>Nein. Der Rechner bildet die Systematik korrekt ab, aber verbindlich ist immer die Berechnung deines Clubs bzw. des DGV-Serviceportals. Dort fließen zusätzliche Faktoren ein, etwa die Anpassung an die Spielbedingungen des Tages.</p>',
    },
    {
      q: 'Gilt der Rechner auch für 9-Loch-Runden?',
      a: '<p>Ja – im Auswahlfeld auf neun Löcher umstellen. Es wird dann die Hälfte deines Course Handicaps angesetzt, und das Vorgabenziel liegt bei 18 statt 36 Punkten.</p>',
    },
  ],
  related: [
    { href: '/platz/zaehlweisen-stableford.html', label: 'Zählweisen & Stableford' },
    { href: '/einstieg/handicap-verstehen.html', label: 'Handicap 54 & WHS verstehen' },
    { href: '/platz/vorgabenwirksame-runden.html', label: 'Vorgabenwirksame Runden & EDS' },
  ],
});
