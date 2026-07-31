'use strict';

const {
  pageHero, section, toc, faq, related, newsletterBlock,
} = require('../components');

/**
 * Standardgeruest einer Inhaltsseite.
 *
 * Nimmt der einzelnen Seite die Wiederholung ab: Kopf, Inhaltsverzeichnis,
 * Fliesstext, FAQ (inkl. strukturierter Daten), Querverweise, Newsletter.
 */
module.exports = function article(page) {
  const faqBlock = page.faq && page.faq.length ? faq(page.faq, { title: page.faqTitle || 'Häufige Fragen' }) : null;

  const bodyParts = [
    pageHero({
      kicker: page.kicker,
      title: page.title,
      lead: page.lead,
      meta: page.meta || [],
      tone: 'soft',
    }),
    section(
      `<div class="prose">
        ${page.toc && page.toc.length ? toc(page.toc) : ''}
        ${page.content}
      </div>`,
      { tone: 'plain' }
    ),
  ];

  if (faqBlock) {
    bodyParts.push(section(`<div class="prose" style="max-width:none">${faqBlock.html}</div>`, { tone: 'soft' }));
  }

  if (page.related && page.related.length) {
    bodyParts.push(section(related(page.related), { tone: 'plain' }));
  }

  bodyParts.push(section(newsletterBlock({ variant: 'wide' }), { tone: faqBlock ? 'plain' : 'soft' }));

  return {
    href: page.href,
    title: page.title,
    navLabel: page.navLabel,
    breadcrumb: page.breadcrumb,
    metaTitle: page.metaTitle,
    description: page.description,
    updated: page.updated || '2026-07-31',
    article: true,
    jsonLd: faqBlock ? [faqBlock.jsonLd] : [],
    body: bodyParts.join('\n'),
  };
};
