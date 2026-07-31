'use strict';

// TODO: Ausfuehrlicher Artikel folgt. Struktur, Navigation und Verlinkung
// stehen bereits - hier fehlt nur noch der Fliesstext.

const article = require('../_article');
const { callout } = require('../../components');

module.exports = article({
  href: "/training/kurzspiel-chippen-pitchen.html",
  kicker: 'In Arbeit',
  title: "Kurzspiel: Chippen & Pitchen",
  lead: "Der schnellste Weg von 54 auf 36 führt über 50 Meter.",
  content: callout(
    'Dieser Artikel entsteht gerade',
    '<p>Der ausfuehrliche Text zu diesem Thema folgt in Kuerze. Trage dich in den Newsletter ein, wenn du Bescheid bekommen moechtest, sobald er online ist.</p>',
    'info'
  ),
});
