'use strict';

const {
  section, icon, stats, callout, newsletterBlock, faq, esc, checklist,
  figure, imageFor, teaser, magazine, sectionHead,
} = require('../components');
const { nav, allContentPages } = require('../nav');

/** Findet einen Artikel im Navigationsbaum anhand seines Pfads. */
function art(href) {
  const found = allContentPages().find((p) => p.href === href);
  return { href, title: found ? found.label : href, dek: found ? found.teaser : '', section: found ? found.sectionLabel : '' };
}

const faqBlock = faq(
  [
    {
      q: 'Bin ich mit 45, 55 oder 65 zu alt für den Golfeinstieg?',
      a: '<p>Nein – Golf ist eine der wenigen Sportarten, in denen später Einsteigende systematisch aufholen. Die Bewegung ist gelenkschonend, das Handicap-System gleicht Unterschiede aus, und der Anteil der über 50-Jährigen in deutschen Clubs ist hoch. Entscheidend ist nicht das Alter, sondern die Beweglichkeit der Wirbelsäule und der Hüfte.</p>',
    },
    {
      q: 'Wie lange dauert es wirklich von Handicap 54 auf 36?',
      a: '<p>Mit zwei bis drei Einheiten pro Woche und regelmäßigen vorgabenwirksamen Runden schaffen es die meisten in <strong>einer bis zwei Saisons</strong>. Wer nur alle paar Wochen spielt, braucht deutlich länger – nicht wegen fehlenden Talents, sondern weil das Handicap-System eine Mindestzahl gewerteter Runden verlangt.</p>',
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
      a: '<p>Realistisch <strong>900 bis 1.800 Euro</strong>, wenn du Platzreife, eine günstige Mitgliedschaft, eine gebrauchte Grundausstattung und rund 15 Greenfee-Runden zusammenrechnest. Es geht deutlich günstiger und beliebig teurer. Wir haben die Rechnung offengelegt.</p>',
    },
  ],
  { title: 'Häufig gefragt' }
);

/* ------------------------------------------------------------------ *
 * Aufmacher
 * ------------------------------------------------------------------ */

const hero = `<section class="hero">
  <div class="hero-img">
    ${
      require('../components').imageExists(imageFor('/'))
        ? `<img src="${imageFor('/')}" alt="Golfplatz im Morgenlicht" loading="eager" decoding="async">`
        : ''
    }
  </div>
  <div class="wrap">
    <div class="hero-inner">
      <p class="label label--light">Der Einstieg · Handicap 54 bis 36</p>
      <h1 class="hero-title">Golf lernen, ohne Lehrgeld zu zahlen</h1>
      <p class="hero-dek">
        Kein Clubgeflüster, kein Fachchinesisch, keine Ausrüstung, die du nicht brauchst.
        Sondern der komplette Weg von der ersten Stunde bis zur Handicap-36-Runde –
        mit offengelegten Kosten und Empfehlungen, die auch mal vom Kauf abraten.
      </p>
      <div class="hero-actions">
        <a class="btn btn--gold" href="/einstieg/golf-lernen-fahrplan.html">Beim Fahrplan starten ${icon('arrow', 'ico')}</a>
        <a class="btn btn--ghost" href="/ausruestung/erstausruestung-checkliste.html">Was brauche ich wirklich?</a>
      </div>
      <ul class="hero-facts">
        <li><b>${allContentPages().length}</b> Artikel</li>
        <li><b>94</b> Begriffe im Glossar</li>
        <li><b>2</b> kostenlose Rechner</li>
        <li><b>0 €</b> für alles</li>
      </ul>
    </div>
  </div>
</section>`;

/* ------------------------------------------------------------------ *
 * Aufmacher-Block: ein grosser Teaser, drei kleine daneben
 * ------------------------------------------------------------------ */

const leadStory = teaser({
  ...art('/ausruestung/erstausruestung-checkliste.html'),
  title: 'Die elf Dinge, die du zum Start wirklich brauchst',
  dek:
    'Golfläden verkaufen gern ein Rundum-sorglos-Paket. Tatsächlich brauchst du elf Dinge – und drei davon leihst du dir besser. Die Checkliste trennt Pflicht, sinnvoll und überflüssig, gestaffelt nach drei Budgets.',
  section: 'Ausrüstung',
  meta: ['10 Min. Lesezeit', 'Ab 420 € komplett'],
  variant: 'lead',
});

const sideStories = [
  teaser({
    ...art('/training/kurzspiel-chippen-pitchen.html'),
    title: 'Der größte Hebel liegt auf den letzten 50 Metern',
    dek: '65 Prozent aller Schläge fallen innerhalb von 100 Metern – und genau dort trainiert kaum jemand.',
    section: 'Technik',
    variant: 'row',
  }),
  teaser({
    ...art('/einstieg/was-kostet-golf.html'),
    title: 'Was Golf wirklich kostet – drei Varianten durchgerechnet',
    dek: 'Von 830 Euro sparsam bis 5.300 Euro komfortabel, inklusive der Kosten, die niemand einplant.',
    section: 'Einstieg',
    variant: 'row',
  }),
  teaser({
    ...art('/platz/course-management.html'),
    title: 'Zehn Schläge sparen, ohne den Schwung zu ändern',
    dek: 'Course Management ist der einzige Bereich, in dem du sofort besser wirst.',
    section: 'Auf dem Platz',
    variant: 'row',
  }),
];

/* ------------------------------------------------------------------ *
 * Ressort-Strecken
 * ------------------------------------------------------------------ */

function ressort(sectionId, count = 3) {
  const sec = nav.find((s) => s.id === sectionId);
  return section(
    `${sectionHead(esc(sec.label), { more: { href: sec.href, label: 'Alle Artikel' } })}
     ${magazine(
       sec.children
         .slice(0, count)
         .map((c) =>
           teaser({
             href: c.href,
             title: esc(c.label),
             dek: esc(c.teaser),
             variant: 'standard',
           })
         ),
       count
     )}`,
    { tone: 'plain' }
  );
}

const body = `
${hero}

${section(
  `<div class="mag mag--lead">
    ${leadStory}
    <div class="mag-side">${sideStories.join('')}</div>
  </div>`,
  { tone: 'plain' }
)}

${section(
  `${sectionHead('Der Weg in fünf Schritten', {
    sub: 'So sieht die Reise vom Nullpunkt bis Handicap 36 in Deutschland aus – mit realistischem Zeit- und Kostenrahmen.',
  })}
  ${stats([
    { value: '30–60 €', label: 'Schnupperkurs', note: 'Zwei Termine auf zwei Anlagen, bevor du irgendetwas kaufst.' },
    { value: '250–600 €', label: 'Platzreife', note: 'Vier bis acht Wochen, danach darfst du auf den großen Platz.' },
    { value: '54,0', label: 'Handicap-Start', note: 'Der Höchstwert im World Handicap System. Hier fängt jeder an.' },
    { value: '150–900 €', label: 'Erste Ausrüstung', note: 'Halbsatz mit sieben Schlägern statt vollem 14er-Satz.' },
    { value: '1–2', label: 'Saisons bis 36', note: 'Bei zwei bis drei Einheiten pro Woche und monatlich gewerteten Runden.' },
  ])}
  <p style="margin-top:1.5rem"><a class="btn btn--secondary" href="/einstieg/golf-lernen-fahrplan.html">Der komplette Fahrplan ${icon('arrow', 'ico')}</a></p>`,
  { tone: 'soft' }
)}

${ressort('einstieg', 3)}
${ressort('ausruestung', 3)}

${section(
  `${sectionHead('Kaufberatung', {
    more: { href: '/kaufberatung/', label: 'Alle Kaufberatungen' },
    sub: 'Konkrete Kaufentscheidungen statt allgemeiner Grundlagen – inklusive der Fälle, in denen die ehrliche Antwort „noch nicht kaufen“ lautet.',
  })}
  ${magazine(
    [
      '/kaufberatung/schlaeger-hcp-54.html',
      '/kaufberatung/entfernungsmesser.html',
      '/kaufberatung/garmin-r10-vs-rapsodo.html',
      '/kaufberatung/golfsimulator-unter-5000.html',
    ].map((href) => {
      const a = art(href);
      return teaser({ href, title: esc(a.title), dek: esc(a.dek), variant: 'standard' });
    }),
    4
  )}`,
  { tone: 'plain' }
)}

${section(
  `${sectionHead('Technik &amp; Training', { more: { href: '/training/', label: 'Alle Artikel' } })}
  ${magazine(
    nav
      .find((s) => s.id === 'training')
      .children.slice(0, 4)
      .map((c, i) =>
        teaser({ href: c.href, title: esc(c.label), dek: esc(c.teaser), variant: 'numbered', index: i + 1 })
      ),
    2
  )}`,
  { tone: 'soft' }
)}

${ressort('platz', 3)}

${section(
  `${sectionHead('Zwei Rechner, die dir Fragen abnehmen', { tone: 'dark' })}
  <div class="mag mag--2">
    <div>
      <p class="label label--light">Werkzeug</p>
      <h3 class="teaser-title" style="color:#fff;font-size:1.4rem">Schläger-Finder</h3>
      <p style="margin-top:.5rem;line-height:1.6">
        Sieben Fragen zu Budget, Spielhäufigkeit, Körpergröße und Schwungtempo – heraus kommt eine
        konkrete Empfehlung mit Schaftflex, Längenanpassung und Preisrahmen.
      </p>
      <p style="margin-top:1rem"><a class="btn btn--gold btn--sm" href="/tools/schlaeger-finder.html">Finder starten</a></p>
    </div>
    <div>
      <p class="label label--light">Werkzeug</p>
      <h3 class="teaser-title" style="color:#fff;font-size:1.4rem">Stableford-Rechner</h3>
      <p style="margin-top:.5rem;line-height:1.6">
        Course Handicap berechnen, Vorgabenschläge nach Stroke Index verteilen und die Punkte Loch
        für Loch mitzählen – für neun und achtzehn Löcher.
      </p>
      <p style="margin-top:1rem"><a class="btn btn--gold btn--sm" href="/tools/stableford-rechner.html">Rechner öffnen</a></p>
    </div>
  </div>`,
  { tone: 'dark' }
)}

${section(
  `<div class="article-body">
    <div class="prose" style="max-width:none">
      ${sectionHead('Wie wir Empfehlungen aussprechen')}
      <p class="lead-p">
        Diese Seite finanziert sich über Partnerlinks. Das schafft einen Interessenkonflikt, den wir
        nicht wegdiskutieren, sondern durch feste Regeln begrenzen.
      </p>
      <div class="do-dont" style="margin-top:1.5rem">
        <div class="do-dont-col do-dont-col--do">
          <h3>${icon('check', 'ico')} Das machen wir</h3>
          ${checklist([
            'Wir empfehlen <strong>Kategorien und Spezifikationen</strong> – Schaftflex, Loft, Bounce, Preisrahmen. Die halten jahrelang.',
            'Wir schreiben dazu, <strong>wann du etwas nicht kaufen solltest</strong>. Bei Anfängern ist das überraschend oft der Fall.',
            'Wir kennzeichnen jeden Partnerlink mit einem Sternchen und erklären das Modell offen.',
          ])}
        </div>
        <div class="do-dont-col do-dont-col--dont">
          <h3>${icon('x', 'ico')} Das machen wir nicht</h3>
          ${checklist(
            [
              'Keine erfundenen Testberichte. Wir behaupten nicht, Schläger getestet zu haben.',
              'Keine Tagespreise als Fakten. Preise ändern sich – wir nennen Rahmen.',
              'Keine Empfehlung, nur weil die Provision höher ist.',
            ],
            { tone: 'dont' }
          )}
        </div>
      </div>
    </div>
    <aside class="article-aside">
      ${newsletterBlock({ variant: 'aside' })}
    </aside>
  </div>`,
  { tone: 'plain' }
)}

${section(`<div class="prose" style="max-width:none">${faqBlock.html}</div>`, { tone: 'soft' })}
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
