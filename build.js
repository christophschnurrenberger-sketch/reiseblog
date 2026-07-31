#!/usr/bin/env node
'use strict';

/**
 * Statischer Seitengenerator fuer Fairway54.
 *
 * Ohne npm-Abhaengigkeiten. Aufruf:  node build.js
 * Ergebnis liegt in ./docs und kann direkt ueber GitHub Pages
 * (Branch: main, Ordner: /docs) ausgeliefert werden.
 */

const fs = require('fs');
const path = require('path');

const { site, newsletter, affiliates } = require('./src/config');
const { nav, allContentPages, siblings } = require('./src/nav');
const { renderPage } = require('./src/layout');
const { pager } = require('./src/components');
const buildSectionIndex = require('./src/pages/_section-index');

const OUT = path.join(__dirname, 'docs');
const ASSETS_SRC = path.join(__dirname, 'src', 'assets');

/* ------------------------------------------------------------------ *
 * Hilfsfunktionen
 * ------------------------------------------------------------------ */

function write(relativePath, contents) {
  const target = path.join(OUT, relativePath.replace(/^\//, ''));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents, 'utf8');
  return target;
}

/** Wandelt /pfad/ in /pfad/index.html um, sonst unveraendert. */
function fileFor(href) {
  return href.endsWith('/') ? `${href}index.html` : href;
}

/* ------------------------------------------------------------------ *
 * Seiten einsammeln
 * ------------------------------------------------------------------ */

const PAGE_MODULES = [
  // Startseite
  './src/pages/index',

  // Einstieg
  './src/pages/einstieg/golf-lernen-fahrplan',
  './src/pages/einstieg/platzreife',
  './src/pages/einstieg/handicap-verstehen',
  './src/pages/einstieg/was-kostet-golf',
  './src/pages/einstieg/mitgliedschaft',
  './src/pages/einstieg/golf-glossar',

  // Ausruestung
  './src/pages/ausruestung/erstausruestung-checkliste',
  './src/pages/ausruestung/golfschlaeger-anfaenger',
  './src/pages/ausruestung/komplettsets',
  './src/pages/ausruestung/golfbaelle',
  './src/pages/ausruestung/golfschuhe',
  './src/pages/ausruestung/bag-und-trolley',
  './src/pages/ausruestung/kleidung-dresscode',
  './src/pages/ausruestung/zubehoer',
  './src/pages/ausruestung/trainingshilfen',
  './src/pages/ausruestung/gebraucht-kaufen',

  // Technik & Training
  './src/pages/training/grundlagen-griff-stand',
  './src/pages/training/golfschwung',
  './src/pages/training/kurzspiel-chippen-pitchen',
  './src/pages/training/putten',
  './src/pages/training/bunker',
  './src/pages/training/trainingsplan-54-auf-36',
  './src/pages/training/driving-range',

  // Auf dem Platz
  './src/pages/platz/erste-runde',
  './src/pages/platz/golfregeln-kompakt',
  './src/pages/platz/etikette',
  './src/pages/platz/zaehlweisen-stableford',
  './src/pages/platz/vorgabenwirksame-runden',
  './src/pages/platz/course-management',

  // Werkzeuge & Service
  './src/pages/tools/schlaeger-finder',
  './src/pages/tools/stableford-rechner',
  './src/pages/newsletter',
  './src/pages/faq',
  './src/pages/ueber-uns',

  // Recht
  './src/pages/impressum',
  './src/pages/datenschutz',
  './src/pages/affiliate-hinweis',
];

function collectPages() {
  const pages = PAGE_MODULES.map((modulePath) => require(modulePath));

  // Rubrik-Uebersichten werden aus dem Navigationsbaum erzeugt.
  nav.forEach((section) => pages.push(buildSectionIndex(section)));

  return pages;
}

/* ------------------------------------------------------------------ *
 * Ausgabe
 * ------------------------------------------------------------------ */

function buildSitemap(pages) {
  const today = new Date().toISOString().slice(0, 10);
  const priority = (href) => {
    if (href === '/') return '1.0';
    if (href.endsWith('/')) return '0.8';
    if (href.startsWith('/impressum') || href.startsWith('/datenschutz') || href.startsWith('/affiliate')) return '0.2';
    return '0.7';
  };
  const urls = pages
    .map(
      (p) => `  <url>
    <loc>${site.origin}${p.href}</loc>
    <lastmod>${p.updated || today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority(p.href)}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobots() {
  return `# robots.txt fuer ${site.name}
User-agent: *
Allow: /

Sitemap: ${site.origin}/sitemap.xml
`;
}

function buildClientConfig() {
  return `/* Automatisch erzeugt von build.js - nicht direkt bearbeiten. */
window.F54 = ${JSON.stringify(
    {
      site: { name: site.name, origin: site.origin },
      newsletter: { action: newsletter.action, leadMagnet: newsletter.leadMagnet },
      affiliates: { enabled: affiliates.enabled },
    },
    null,
    2
  )};
`;
}

function copyAssets() {
  const targetDir = path.join(OUT, 'assets');
  fs.mkdirSync(targetDir, { recursive: true });
  fs.readdirSync(ASSETS_SRC).forEach((file) => {
    fs.copyFileSync(path.join(ASSETS_SRC, file), path.join(targetDir, file));
  });
  fs.writeFileSync(path.join(targetDir, 'config.js'), buildClientConfig(), 'utf8');
}

/* ------------------------------------------------------------------ *
 * Pruefungen: verhindern, dass tote Links live gehen
 * ------------------------------------------------------------------ */

function verify(pages) {
  const problems = [];
  const known = new Set(pages.map((p) => p.href));

  // 1. Jede in nav.js verlinkte Seite muss existieren.
  allContentPages().forEach((entry) => {
    if (!known.has(entry.href)) problems.push(`Navigation verweist auf fehlende Seite: ${entry.href}`);
  });
  nav.forEach((section) => {
    if (!known.has(section.href)) problems.push(`Rubrik-Übersicht fehlt: ${section.href}`);
  });

  // 2. Jeder interne Link im erzeugten HTML muss ein Ziel haben.
  pages.forEach((page) => {
    const hrefs = page.html.match(/href="\/[^"#]*"/g) || [];
    hrefs.forEach((raw) => {
      const href = raw.slice(6, -1);
      if (href.startsWith('/assets/')) return;
      if (!known.has(href)) problems.push(`${page.href} verlinkt auf unbekanntes Ziel: ${href}`);
    });
  });

  // 3. Doppelte Seitenpfade
  const seen = new Set();
  pages.forEach((p) => {
    if (seen.has(p.href)) problems.push(`Doppelter Pfad: ${p.href}`);
    seen.add(p.href);
  });

  return [...new Set(problems)];
}

/* ------------------------------------------------------------------ *
 * Hauptlauf
 * ------------------------------------------------------------------ */

function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const pages = collectPages();

  // Weiterlesen-Navigation automatisch anhaengen.
  pages.forEach((page) => {
    if (page.noPager) return;
    const rel = siblings(page.href);
    if (rel.prev || rel.next) page.body += `<section class="band band--soft"><div class="wrap">${pager(rel)}</div></section>`;
  });

  pages.forEach((page) => {
    page.html = renderPage(page);
  });

  const problems = verify(pages);
  if (problems.length) {
    console.error('\nBuild abgebrochen – bitte zuerst beheben:\n');
    problems.forEach((p) => console.error('  ✗ ' + p));
    process.exit(1);
  }

  pages.forEach((page) => write(fileFor(page.href), page.html));

  copyAssets();
  write('/sitemap.xml', buildSitemap(pages));
  write('/robots.txt', buildRobots());
  // Verhindert, dass GitHub Pages den Jekyll-Renderer dazwischenschaltet.
  write('/.nojekyll', '');

  const bytes = pages.reduce((sum, p) => sum + Buffer.byteLength(p.html, 'utf8'), 0);
  console.log(`✓ ${pages.length} Seiten erzeugt (${(bytes / 1024).toFixed(0)} kB HTML) → docs/`);
  console.log(`  Rubriken: ${nav.length} · Inhaltsseiten: ${allContentPages().length}`);
}

main();
