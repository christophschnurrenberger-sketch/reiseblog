'use strict';

// TODO: Ausfuehrlicher Artikel folgt. Struktur, Navigation und Verlinkung
// stehen bereits - hier fehlt nur noch der Fliesstext.

const article = require('./_article');
const { callout } = require('../components');

module.exports = article({
  href: "/ueber-uns.html",
  kicker: 'In Arbeit',
  title: "Über Fairway54",
  lead: "Wer hinter der Seite steckt und wie wir Empfehlungen aussprechen.",
  content: callout(
    'Dieser Artikel entsteht gerade',
    '<p>Der ausfuehrliche Text zu diesem Thema folgt in Kuerze. Trage dich in den Newsletter ein, wenn du Bescheid bekommen moechtest, sobald er online ist.</p>',
    'info'
  ),
});
