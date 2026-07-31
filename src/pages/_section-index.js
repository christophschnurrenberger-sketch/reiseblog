'use strict';

const { pageHero, section, icon, newsletterBlock, esc } = require('../components');

/**
 * Erzeugt die Uebersichtsseite einer Rubrik direkt aus dem Navigationsbaum.
 * Dadurch kann keine Rubrik-Seite veralten, wenn eine Unterseite dazukommt.
 */
module.exports = function buildSectionIndex(sec) {
  const rows = sec.children
    .map(
      (child, i) => `<a class="index-row" href="${esc(child.href)}">
      <span class="index-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="index-body">
        <span class="index-title">${esc(child.label)}</span>
        <span class="index-teaser">${esc(child.teaser)}</span>
      </span>
      ${icon('arrow', 'ico')}
    </a>`
    )
    .join('');

  const body = [
    pageHero({
      kicker: 'Rubrik',
      title: esc(sec.label),
      lead: esc(sec.intro),
      meta: [{ icon: 'book', text: `${sec.children.length} Artikel` }],
      tone: 'soft',
    }),
    section(`<div class="section-index">${rows}</div>`, { tone: 'plain' }),
    section(newsletterBlock({ variant: 'wide' }), { tone: 'soft' }),
  ].join('\n');

  return {
    href: sec.href,
    title: sec.label,
    navLabel: sec.label,
    breadcrumb: sec.label,
    metaTitle: `${sec.label} – Golf für Anfänger | Fairway54`,
    description: sec.intro,
    body,
    noPager: true,
  };
};
