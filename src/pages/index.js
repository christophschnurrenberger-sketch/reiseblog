'use strict';

const {
  section, icon, cards, stats, callout, newsletterBlock, faq, esc, checklist,
} = require('../components');
const { nav } = require('../nav');

const heroPath = [
  { label: 'Schnupperkurs', note: 'Erste Berührung, meist 30–60 €' },
  { label: 'Platzreife', note: '4–8 Wochen, 250–600 €' },
  { label: 'Handicap 54', note: 'Startwert nach der ersten gewerteten Runde' },
  { label: 'Erste eigene Ausrüstung', note: 'Halbsatz statt 14 Schläger' },
  { label: 'Handicap 36', note: 'Realistisch in 1–2 Saisons' },
];

const faqBlock = faq(
  [
    {
      q: 'Bin ich mit 45, 55 oder 65 zu alt für den Golfeinstieg?',
      a: '<p>Nein – Golf ist einer der wenigen Sportarten, in denen später Einsteigende systematisch aufholen. Die Bewegung ist gelenkschonend, das Handicap-System gleicht Unterschiede aus, und der Anteil der über 50-Jährigen in deutschen Clubs ist hoch. Entscheidend ist nicht das Alter, sondern die Beweglichkeit der Wirbelsäule und der Hüfte. Wer die pflegt, spielt bis ins hohe Alter.</p>',
    },
    {
      q: 'Wie lange dauert es wirklich von Handicap 54 auf 36?',
      a: '<p>Mit zwei bis drei Einheiten pro Woche und regelmäßigen vorgabenwirksamen Runden schaffen es die meisten in <strong>einer bis zwei Saisons</strong>. Wer nur alle paar Wochen spielt, braucht deutlich länger – nicht wegen fehlenden Talents, sondern weil das Handicap-System eine Mindestzahl gewerteter Runden verlangt. Der schnellste Hebel ist nicht der Schwung, sondern das Kurzspiel und die Platzstrategie.</p>',
    },
    {
      q: 'Brauche ich sofort eine eigene Ausrüstung?',
      a: '<p>Nein. Nahezu jede Golfschule verleiht Schläger für die Platzreife-Ausbildung. Kaufe erst, wenn du drei Monate durchgehalten hast – dann weißt du auch, welchen Schaftflex und welche Länge du brauchst. Der einzige Gegenstand, den du von Anfang an selbst besitzen solltest, ist ein Handschuh.</p>',
    },
    {
      q: 'Muss ich in einen Golfclub eintreten?',
      a: '<p>Für vorgabenwirksame Runden brauchst du eine Mitgliedschaft in einem Club, der dem DGV angeschlossen ist – das kann aber auch eine Fernmitgliedschaft ab etwa 60 bis 120 Euro im Jahr sein. Für reine Übungsrunden auf öffentlichen Anlagen reicht oft die Platzreife plus Greenfee.</p>',
    },
    {
      q: 'Was kostet das erste Golfjahr insgesamt?',
      a: '<p>Realistisch <strong>900 bis 1.800 Euro</strong>, wenn du Platzreife, eine günstige Mitgliedschaft, eine gebrauchte Grundausstattung und rund 15 Greenfee-Runden zusammenrechnest. Es geht deutlich günstiger (ab ca. 600 Euro) und beliebig teurer. Wir haben die Rechnung offengelegt.</p>',
    },
  ],
  { title: 'Die fünf Fragen, die jeder Anfänger stellt' }
);

const body = `
<section class="home-hero">
  <div class="wrap">
    <div class="home-hero-grid">
      <div>
        <p class="kicker kicker--light">Für Handicap 54 bis 36</p>
        <h1 class="home-title">Golf lernen, ohne <em>Lehrgeld</em> zu zahlen.</h1>
        <p class="home-lead">
          Fairway54 ist der Einstiegs-Guide für alle, die gerade angefangen haben oder es vorhaben.
          Kein Clubgeflüster, kein Fachchinesisch, keine Ausrüstung, die du nicht brauchst –
          sondern der komplette Weg von der ersten Stunde bis zur Handicap-36-Runde.
        </p>
        <div class="home-cta">
          <a class="btn btn--gold" href="/einstieg/golf-lernen-fahrplan.html">Beim Fahrplan starten ${icon('arrow', 'ico')}</a>
          <a class="btn btn--ghost" href="/ausruestung/erstausruestung-checkliste.html">Was brauche ich wirklich?</a>
        </div>
        <ul class="home-trust">
          <li>${icon('check', 'ico')} 38 Seiten Anfängerwissen</li>
          <li>${icon('check', 'ico')} Kosten offengelegt</li>
          <li>${icon('check', 'ico')} Zwei kostenlose Rechner</li>
          <li>${icon('check', 'ico')} Empfehlungen mit Begründung</li>
        </ul>
      </div>
      <aside class="hero-panel">
        <p class="hero-panel-title">Dein Weg in fünf Schritten</p>
        <p class="hero-panel-sub">So sieht die Reise vom Nullpunkt bis Handicap 36 in Deutschland aus.</p>
        <ol class="hero-path">
          ${heroPath
            .map(
              (item, i) => `<li>
            <span class="hero-path-step">${i + 1}</span>
            <span><span class="hero-path-label">${esc(item.label)}</span>
            <span class="hero-path-note">${esc(item.note)}</span></span>
          </li>`
            )
            .join('')}
        </ol>
      </aside>
    </div>
  </div>
</section>

${section(
  `<div class="section-head section-head--center">
    <p class="kicker">Warum diese Seite</p>
    <h2 class="section-title">Anfänger scheitern selten am Schwung</h2>
    <p class="section-sub">Sie scheitern an fehlender Orientierung: falsche Reihenfolge, falsche Ausrüstung, falsche Erwartungen. Genau diese drei Punkte räumen wir aus dem Weg.</p>
  </div>
  ${cards(
    [
      {
        icon: 'flag',
        title: 'Die richtige Reihenfolge',
        text: 'Erst Griff und Setup, dann Kurzspiel, dann Platzstrategie – und ganz zum Schluss der Driver. Wer diese Reihenfolge umdreht, verliert eine ganze Saison.',
      },
      {
        icon: 'bag',
        title: 'Nur die nötige Ausrüstung',
        text: 'Du brauchst keine 14 Schläger. Sieben bis acht reichen, sind günstiger und machen dich auf dem Platz nachweislich schneller und entschlossener.',
      },
      {
        icon: 'target',
        title: 'Realistische Erwartungen',
        text: 'Handicap 36 heißt: rund 108 Schläge auf einem Par-72-Platz. Das sind gut sechs Schläge pro Loch. Wer das weiß, spielt entspannter – und besser.',
      },
    ],
    { columns: 3 }
  )}`,
  { tone: 'plain' }
)}

${section(
  `<div class="section-head">
    <p class="kicker kicker--light">Zahlen, die den Einstieg erklären</p>
    <h2 class="section-title">Was dich im ersten Jahr erwartet</h2>
  </div>
  ${stats([
    { value: '54', label: 'Dein Start-Handicap', note: 'Der höchste Wert im World Handicap System – jeder fängt hier an.' },
    { value: '108', label: 'Schläge für Handicap 36', note: 'Auf einem Par-72-Platz. Sechs Schläge pro Loch im Schnitt.' },
    { value: '65 %', label: 'aller Schläge', note: 'fallen innerhalb von 100 Metern zur Fahne – dort wird dein Handicap entschieden.' },
    { value: '7', label: 'Schläger genügen', note: 'Ein Halbsatz deckt jede Situation ab, die du als Anfänger spielst.' },
  ])}
  <p style="margin-top:1.5rem;font-size:.9rem;color:rgba(255,255,255,.62)">
    Die Werte stammen aus dem DGV-Regelwerk zum World Handicap System und aus veröffentlichten Schlagstatistiken für Hochhandicapper.
  </p>`,
  { tone: 'dark' }
)}

${section(
  `<div class="section-head">
    <p class="kicker">Die vier Rubriken</p>
    <h2 class="section-title">Such dir aus, wo du gerade stehst</h2>
    <p class="section-sub">Jede Rubrik ist als Strecke aufgebaut: Du kannst von oben nach unten durchlesen oder gezielt springen.</p>
  </div>
  ${cards(
    nav
      .filter((s) => s.id !== 'service')
      .map((s) => ({
        icon: { einstieg: 'flag', ausruestung: 'bag', training: 'target', platz: 'users' }[s.id],
        title: esc(s.label),
        text: esc(s.intro),
        href: s.href,
        badge: `${s.children.length} Artikel`,
        linkLabel: 'Rubrik öffnen',
      })),
    { columns: 4 }
  )}`,
  { tone: 'soft' }
)}

${section(
  `<div class="section-head">
    <p class="kicker">Wenn du nur drei Dinge liest</p>
    <h2 class="section-title">Die Artikel mit dem größten Hebel</h2>
  </div>
  ${cards(
    [
      {
        badge: 'Meistgelesen',
        title: 'Erstausrüstung: Die Checkliste',
        text: 'Elf Positionen, sauber getrennt in Pflicht, sinnvoll und überflüssig – mit Preisrahmen für drei Budgets.',
        href: '/ausruestung/erstausruestung-checkliste.html',
        linkLabel: 'Zur Checkliste',
      },
      {
        badge: 'Größter Effekt',
        title: 'Kurzspiel: Chippen & Pitchen',
        text: 'Der schnellste Weg von 54 auf 36 führt nicht über die Range, sondern über die 50 Meter vor dem Grün.',
        href: '/training/kurzspiel-chippen-pitchen.html',
        linkLabel: 'Kurzspiel lernen',
      },
      {
        badge: 'Ohne Training besser',
        title: 'Course Management',
        text: 'Dieselbe Technik, zehn Schläge weniger – nur durch bessere Entscheidungen auf dem Platz.',
        href: '/platz/course-management.html',
        linkLabel: 'Taktik ansehen',
      },
    ],
    { columns: 3 }
  )}`,
  { tone: 'plain' }
)}

${section(
  `<div class="section-head">
    <p class="kicker">Kostenlose Werkzeuge</p>
    <h2 class="section-title">Zwei Rechner, die dir Fragen abnehmen</h2>
  </div>
  ${cards(
    [
      {
        icon: 'bag',
        title: 'Schläger-Finder',
        text: 'Sieben Fragen zu Budget, Spielhäufigkeit, Körpergröße und Schwungtempo – heraus kommt eine konkrete Ausrüstungsempfehlung samt Schaftflex und Preisrahmen.',
        href: '/tools/schlaeger-finder.html',
        linkLabel: 'Finder starten',
      },
      {
        icon: 'trend',
        title: 'Stableford- & Handicap-Rechner',
        text: 'Course Handicap berechnen, Vorgabenschläge pro Loch verteilen und Stableford-Punkte Loch für Loch mitzählen – inklusive Einordnung, ob die Runde dein Handicap senkt.',
        href: '/tools/stableford-rechner.html',
        linkLabel: 'Rechner öffnen',
      },
    ],
    { columns: 2 }
  )}`,
  { tone: 'soft' }
)}

${section(
  `<div class="prose" style="max-width:none">
    <div class="section-head">
      <p class="kicker">Ehrlichkeit vorweg</p>
      <h2 class="section-title">Wie wir Empfehlungen aussprechen</h2>
    </div>
    <div class="do-dont">
      <div class="do-dont-col do-dont-col--do">
        <h3>${icon('check', 'ico')} Das machen wir</h3>
        ${checklist([
          'Wir empfehlen <strong>Produktkategorien und Spezifikationen</strong> – Schaftflex, Länge, Lofts, Preisrahmen. Die halten jahrelang.',
          'Wir schreiben dazu, <strong>wann du etwas nicht kaufen solltest</strong>. Das ist bei Golf-Anfängern überraschend oft der Fall.',
          'Wir kennzeichnen jeden Partnerlink mit einem Sternchen (*) und erklären das Modell offen.',
        ])}
      </div>
      <div class="do-dont-col do-dont-col--dont">
        <h3>${icon('x', 'ico')} Das machen wir nicht</h3>
        ${checklist(
          [
            'Keine erfundenen Testberichte. Wir behaupten nicht, Schläger getestet zu haben, die wir nicht getestet haben.',
            'Keine Tagespreise als Fakten. Preise ändern sich – wir nennen Rahmen und verweisen auf den Shop.',
            'Keine Empfehlung, nur weil die Provision höher ist.',
          ],
          { tone: 'dont' }
        )}
      </div>
    </div>
    ${callout(
      'Transparenz',
      '<p>Fairway54 finanziert sich über Partnerlinks und den Newsletter. Kaufst du über einen mit * markierten Link, erhalten wir eine Provision – dein Preis bleibt identisch. Die vollständigen Details stehen im <a href="/affiliate-hinweis.html">Affiliate-Hinweis</a>.</p>',
      'info'
    )}
  </div>`,
  { tone: 'plain' }
)}

${section(newsletterBlock({ variant: 'wide' }), { tone: 'soft' })}

${section(`<div class="prose" style="max-width:none">${faqBlock.html}</div>`, { tone: 'plain' })}
`;

module.exports = {
  href: '/',
  title: 'Golf für Anfänger',
  metaTitle: 'Golf für Anfänger: Der Einstiegs-Guide für Handicap 54 bis 36 | Fairway54',
  description:
    'Golf lernen von Anfang an richtig: Platzreife, Handicap 54 verstehen, die erste Ausrüstung, Technik-Grundlagen, Regeln und ein Trainingsplan von Handicap 54 auf 36. Kostenlos und ohne Fachchinesisch.',
  noCrumbs: true,
  noPager: true,
  jsonLd: [faqBlock.jsonLd],
  body,
};
