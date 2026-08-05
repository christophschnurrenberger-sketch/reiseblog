'use strict';

const { site, affiliates, analytics, absoluteUrl } = require('./config');
const { nav, legalNav, sectionFor } = require('./nav');
const { icon, esc } = require('./components');

/* ------------------------------------------------------------------ *
 * Header mit Mega-Dropdowns
 * ------------------------------------------------------------------ */

function buildNav(currentHref) {
  const activeSection = sectionFor(currentHref);

  const items = nav
    .map((sec) => {
      const isActive = activeSection && activeSection.id === sec.id;
      const panelId = `drop-${sec.id}`;

      const linkHtml = (child) => `<li>
            <a class="drop-link${child.href === currentHref ? ' is-current' : ''}" href="${esc(child.href)}">
              <span class="drop-link-label">${esc(child.label)}</span>
              <span class="drop-link-teaser">${esc(child.teaser)}</span>
            </a>
          </li>`;

      // Sind Gruppen hinterlegt, wird das Dropdown in beschriftete Bloecke
      // geteilt – sonst bleibt es eine einfache Liste.
      const hasGroups = sec.children.some((c) => c.group);
      let links;
      if (hasGroups) {
        const groups = [];
        sec.children.forEach((child) => {
          const name = child.group || 'Weitere';
          let bucket = groups.find((g) => g.name === name);
          if (!bucket) groups.push((bucket = { name, items: [] }));
          bucket.items.push(child);
        });
        links = groups
          .map(
            (g) =>
              `<li class="drop-group"><p class="drop-group-title">${esc(g.name)}</p></li>` +
              g.items.map(linkHtml).join('')
          )
          .join('');
      } else {
        links = sec.children.map(linkHtml).join('');
      }

      return `<li class="nav-item has-drop${isActive ? ' is-active' : ''}">
        <button type="button" class="nav-trigger" aria-expanded="false" aria-controls="${panelId}">
          ${esc(sec.label)}${icon('chevron', 'ico nav-caret')}
        </button>
        <div class="drop${sec.children.length > 8 ? ' drop--wide' : ''}" id="${panelId}" hidden>
          <div class="drop-inner">
            <div class="drop-intro">
              <p class="drop-eyebrow">${esc(sec.label)}</p>
              <p class="drop-text">${esc(sec.intro)}</p>
              <a class="drop-overview" href="${esc(sec.href)}">Rubrik-Übersicht ${icon('arrow', 'ico')}</a>
            </div>
            <ul class="drop-links">${links}</ul>
          </div>
        </div>
      </li>`;
    })
    .join('');

  return `<nav id="site-nav" class="site-nav" aria-label="Hauptnavigation">
  <ul class="nav-list">${items}</ul>
</nav>`;
}

/**
 * Zweizeiliger Kopfbereich nach Zeitungsvorbild:
 * oben die Marke, darunter die Ressortleiste. Beim Scrollen klappt die
 * Markenzeile weg und die Ressortleiste bleibt kompakt stehen.
 */
function header(currentHref) {
  return `<a class="skip-link" href="#main">Zum Inhalt springen</a>
<header class="site-header" id="site-header">
  <div class="wrap header-top">
    <a class="brand" href="/" aria-label="${esc(site.name)} Startseite">
      <span class="brand-name">Fairway<b>54</b></span>
      <span class="brand-claim">${esc(site.claim)}</span>
    </a>
    <div class="header-utility">
      <a href="/tools/schlaeger-finder.html">${icon('bag', 'ico')} Schläger-Finder</a>
      <a href="/newsletter.html">${icon('mail', 'ico')} Newsletter</a>
    </div>
  </div>
  <div class="wrap header-nav-row">
    <a class="nav-compact-brand" href="/">Fairway<b>54</b></a>
    ${buildNav(currentHref)}
    <button type="button" id="nav-toggle" class="nav-toggle" aria-controls="site-nav" aria-expanded="false" aria-label="Menü öffnen">
      ${icon('menu', 'ico')}
    </button>
  </div>
</header>`;
}

/* ------------------------------------------------------------------ *
 * Footer
 * ------------------------------------------------------------------ */

function footer() {
  const columns = nav
    .map(
      (sec) => `<div class="foot-col">
      <p class="foot-eyebrow">${esc(sec.label)}</p>
      <ul class="foot-links">
        ${sec.children
          .slice(0, 6)
          .map((c) => `<li><a href="${esc(c.href)}">${esc(c.label)}</a></li>`)
          .join('')}
      </ul>
    </div>`
    )
    .join('');

  return `<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-brand">
        <span class="brand-name">Fairway<b>54</b></span>
        <p class="foot-copy">Unabhängiger Einstiegs-Guide für Golfanfängerinnen und Golfanfänger im Handicap-Bereich 54 bis 36. Ohne Clubgeflüster, ohne Fachchinesisch, ohne Ausrüstungsmythen.</p>
        <a class="btn btn--ghost btn--sm" href="/newsletter.html">${icon('mail', 'ico')} Newsletter abonnieren</a>
        <p style="margin-top:1rem"><a href="/impressum.html" style="color:rgba(255,255,255,.55);font-size:.8rem">Impressum</a></p>
      </div>
      <div class="foot-cols">${columns}</div>
    </div>
    <div class="foot-legal">
      <p class="foot-disclosure">${esc(affiliates.disclosureShort)}</p>
      <div class="foot-bottom">
        <p>&copy; <span data-year>2026</span> ${esc(site.name)}. Alle Rechte vorbehalten.</p>
        <ul class="foot-legal-links">
          ${legalNav.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}
        </ul>
      </div>
    </div>
  </div>
</footer>`;
}

/* ------------------------------------------------------------------ *
 * Breadcrumbs
 * ------------------------------------------------------------------ */

function breadcrumbs(page) {
  const section = sectionFor(page.href);
  const trail = [{ href: '/', label: 'Start' }];
  if (section && section.href !== page.href) trail.push({ href: section.href, label: section.label });
  trail.push({ href: page.href, label: page.breadcrumb || page.navLabel || page.title });

  const html = `<nav class="crumbs" aria-label="Brotkrümelnavigation">
  <ol>${trail
    .map((t, i) =>
      i === trail.length - 1
        ? `<li aria-current="page">${esc(t.label)}</li>`
        : `<li><a href="${esc(t.href)}">${esc(t.label)}</a></li>`
    )
    .join('')}</ol>
</nav>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.label,
      item: absoluteUrl(t.href),
    })),
  };
  return { html, jsonLd };
}

/* ------------------------------------------------------------------ *
 * Reichweitenmessung
 * ------------------------------------------------------------------ */

/**
 * Liefert das Analyse-Skript.
 *
 * Ist eine Einwilligung erforderlich, wird hier nichts eingebunden – das
 * Laden uebernimmt dann site.js, sobald zugestimmt wurde. Andernfalls
 * kommt das Skript direkt in die Seite.
 */
function analyticsTag() {
  if (analytics.provider === 'none' || analytics.requiresConsent) return '';

  if (analytics.provider === 'plausible') {
    const p = analytics.plausible;
    return `<script defer data-domain="${esc(p.domain)}" src="${esc(p.scriptUrl)}"></script>`;
  }

  if (analytics.provider === 'matomo') {
    const m = analytics.matomo;
    return `<script>
    var _paq = window._paq = window._paq || [];
    ${m.disableCookies ? "_paq.push(['disableCookies']);" : ''}
    ${m.anonymizeIp ? "_paq.push(['setDoNotTrack', true]);" : ''}
    _paq.push(['trackPageView']);
    _paq.push(['enableLinkTracking']);
    (function () {
      var u = ${JSON.stringify(m.url)};
      _paq.push(['setTrackerUrl', u + 'matomo.php']);
      _paq.push(['setSiteId', ${JSON.stringify(String(m.siteId))}]);
      var d = document, g = d.createElement('script'), s = d.getElementsByTagName('script')[0];
      g.async = true; g.src = u + 'matomo.js'; s.parentNode.insertBefore(g, s);
    })();
  </script>`;
  }

  // GA4 ohne Einwilligung waere in Deutschland unzulaessig – deshalb nur
  // ueber den Einwilligungsweg, nie direkt.
  return '';
}

/** Einwilligungsbanner – nur wenn der gewaehlte Dienst es verlangt. */
function consentBanner() {
  if (analytics.provider === 'none' || !analytics.requiresConsent) return '';

  return `<div class="consent" id="consent-banner" role="dialog" aria-modal="false"
     aria-labelledby="consent-title" aria-describedby="consent-text" hidden>
  <div class="consent-inner">
    <div class="consent-copy">
      <p class="consent-title" id="consent-title">Dürfen wir messen, welche Artikel gelesen werden?</p>
      <p class="consent-text" id="consent-text">
        Wir würden gern eine anonyme Reichweitenmessung einsetzen, um zu sehen, welche Themen
        gebraucht werden. Ohne deine Zustimmung passiert das nicht – die Seite funktioniert
        vollständig ohne. Details stehen in der <a href="/datenschutz.html">Datenschutzerklärung</a>.
      </p>
    </div>
    <div class="consent-actions">
      <button type="button" class="btn btn--secondary" data-consent="deny">Ablehnen</button>
      <button type="button" class="btn btn--primary" data-consent="allow">Einverstanden</button>
    </div>
  </div>
</div>`;
}

/* ------------------------------------------------------------------ *
 * Vollständiges Dokument
 * ------------------------------------------------------------------ */

/**
 * @param {object} page  { href, title, metaTitle, description, body, kicker,
 *                         jsonLd[], noCrumbs, bodyClass, updated }
 */
function renderPage(page) {
  const url = absoluteUrl(page.href);
  const metaTitle = page.metaTitle || `${page.title} | ${site.name}`;
  const description = page.description || site.defaultDescription;

  const crumbs = page.noCrumbs ? { html: '', jsonLd: null } : breadcrumbs(page);

  const structured = [];
  if (crumbs.jsonLd) structured.push(crumbs.jsonLd);
  if (page.href === '/') {
    structured.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: absoluteUrl('/'),
      description: site.defaultDescription,
      inLanguage: 'de-DE',
    });
  }
  if (page.article) {
    structured.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: page.title,
      description,
      inLanguage: 'de-DE',
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: site.name },
      publisher: { '@type': 'Organization', name: site.name },
      dateModified: page.updated || '2026-07-31',
    });
  }
  (page.jsonLd || []).forEach((j) => structured.push(j));

  const structuredHtml = structured
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`)
    .join('\n    ');

  return `<!DOCTYPE html>
<html lang="${site.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(metaTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${page.noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
  <meta name="author" content="${esc(site.name)}">
  <meta name="theme-color" content="${site.themeColor}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <link rel="canonical" href="${esc(url)}">
  <meta property="og:locale" content="${site.locale}">
  <meta property="og:type" content="${page.href === '/' ? 'website' : 'article'}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:title" content="${esc(metaTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(metaTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/site.css">
  ${structuredHtml}
  ${analyticsTag()}
</head>
<body class="${page.bodyClass || ''}">
${header(page.href)}
<main id="main" class="site-main">
${crumbs.html ? `<div class="wrap">${crumbs.html}</div>` : ''}
${page.body}
</main>
${footer()}
${consentBanner()}
<script src="/assets/config.js"></script>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

module.exports = { renderPage, header, footer, breadcrumbs };
