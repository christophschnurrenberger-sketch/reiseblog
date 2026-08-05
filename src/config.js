'use strict';

/**
 * Zentrale Konfiguration der Website.
 *
 * Hier stehen alle Werte, die beim Livegang angepasst werden muessen.
 * Alles, was mit "DEIN_" oder "BITTE_" beginnt, ist ein Platzhalter.
 */

const site = {
  name: 'Fairway54',
  claim: 'Golf lernen von HCP 54 bis 36',
  // Ohne abschliessenden Slash. Wird fuer canonical, Open Graph und sitemap.xml genutzt.
  origin: 'https://www.fairway54.de',
  locale: 'de_DE',
  lang: 'de',
  themeColor: '#14432A',
  defaultDescription:
    'Fairway54 ist der Einstiegs-Guide für neue Golferinnen und Golfer mit Handicap 54 bis 36: Platzreife, Ausrüstung, Technik, Regeln und ein Trainingsplan, der wirklich funktioniert.',
  // Erscheint im Impressum und in strukturierten Daten.
  publisher: 'BITTE_BETREIBERNAME_EINTRAGEN',
  contactEmail: 'BITTE_E_MAIL_EINTRAGEN',
};

/**
 * Veroeffentlichung auf dem eigenen Webspace.
 */
const deploy = {
  // Zielordner des Builds. Dessen INHALT wird auf den Webspace geladen.
  outDir: 'dist',

  /**
   * Art der internen Verlinkung.
   *
   *   'relative'  → ../assets/site.css   (Vorgabe, empfohlen)
   *                 Funktioniert per Doppelklick ueber file://, an der
   *                 Domain-Wurzel und in jedem Unterverzeichnis – ohne
   *                 dass basePath gesetzt werden muss.
   *
   *   'absolute'  → /assets/site.css
   *                 Klassische absolute Pfade. Dann muss basePath stimmen,
   *                 und ein Vorschauen per Doppelklick ist nicht moeglich.
   */
  paths: 'relative',

  /**
   * Nur bei paths: 'absolute' relevant.
   * Unterverzeichnis, in dem die Seite auf dem Webspace liegt.
   *
   *   ''         → Seite liegt direkt unter www.deine-domain.de
   *   '/golf'    → Seite liegt unter www.deine-domain.de/golf
   *
   * Ohne abschliessenden Slash.
   */
  basePath: '',

  // Erzeugt eine .htaccess mit Komprimierung, Caching und Sicherheits-Headern.
  // Auf Apache-Webspace (die meisten Anbieter) sinnvoll, auf nginx wirkungslos.
  writeHtaccess: true,
};

/** Vollstaendige URL einer Seite – fuer canonical, Open Graph und sitemap.xml. */
function absoluteUrl(href) {
  return site.origin + deploy.basePath + href;
}

/**
 * Reichweitenmessung.
 *
 * WICHTIG: Die Wahl hier veraendert automatisch auch die
 * Datenschutzerklaerung. Sie beschreibt dann genau den Dienst, der
 * tatsaechlich eingebunden ist – so kann sie nicht unbemerkt falsch werden.
 *
 * provider:
 *   'none'      Kein Tracking. Vorgabe. Die Seite macht dann keine einzige
 *               externe Anfrage und braucht kein Einwilligungsbanner.
 *
 *   'plausible' Cookiefrei, keine personenbezogenen Daten, EU-Hosting.
 *               Laeuft nach ueberwiegender Auffassung ohne Banner –
 *               siehe Hinweis in der README.
 *
 *   'matomo'    Selbst gehostet oder Cloud. Ohne Cookies und mit
 *               anonymisierter IP ebenfalls meist bannerfrei betreibbar.
 *
 *   'ga4'       Google Analytics 4. Braucht in Deutschland zwingend eine
 *               Einwilligung, also ein Banner.
 *
 *   'self'      Eigenes Backend auf deinem Webspace (src/backend/).
 *               Kein Drittanbieter, keine Datenuebermittlung, keine Cookies,
 *               kostenlos – und die Daten gehoeren dir. Braucht PHP.
 */
const analytics = {
  provider: 'none',

  // Nur bei 'self'
  self: {
    // Pfad zum Sammelpunkt, relativ zur Domainwurzel
    endpoint: '/tracking/track.php',
  },

  // Nur bei 'plausible'
  plausible: {
    // Deine Domain, so wie im Plausible-Konto eingetragen
    domain: 'deine-domain.de',
    // Bei Selbsthosting die eigene Adresse eintragen
    scriptUrl: 'https://plausible.io/js/script.outbound-links.js',
  },

  // Nur bei 'matomo'
  matomo: {
    // Mit abschliessendem Slash, z. B. 'https://analytics.deine-domain.de/'
    url: 'BITTE_MATOMO_URL_EINTRAGEN',
    siteId: '1',
    // Empfohlen: beides an, dann laeuft Matomo in der Regel bannerfrei
    disableCookies: true,
    anonymizeIp: true,
  },

  // Nur bei 'ga4'
  ga4: {
    measurementId: 'G-XXXXXXXXXX',
  },

  /**
   * Braucht der gewaehlte Dienst eine vorherige Einwilligung?
   * Bei true erscheint ein Banner, und das Skript wird erst nach
   * Zustimmung geladen. Bei 'ga4' muss dieser Wert true sein.
   */
  requiresConsent: false,

  /**
   * Klicks auf Partnerlinks als Ereignis erfassen.
   * Fuer eine Affiliate-Seite die wichtigste Kennzahl ueberhaupt:
   * Sie zeigt, welche Artikel und welche Empfehlungsboxen tatsaechlich
   * zum Shop fuehren. Funktioniert mit allen drei Anbietern.
   */
  trackAffiliateClicks: true,
};

/**
 * Newsletter-Anbindung.
 *
 * Die Seite ist rein statisch. Der Formular-Endpunkt muss auf einen
 * Double-Opt-in-faehigen Dienst zeigen (CleverReach, Brevo, MailerLite,
 * Rapidmail ...). Solange hier der Platzhalter steht, zeigt das Formular
 * einen Hinweis statt zu senden.
 */
const newsletter = {
  action: 'BITTE_NEWSLETTER_ENDPUNKT_EINTRAGEN',
  // Feldnamen des jeweiligen Anbieters
  emailField: 'email',
  nameField: 'first_name',
  leadMagnet: 'Die 54-auf-36-Checkliste als PDF',
};

/**
 * Affiliate-Konfiguration.
 *
 * Es werden bewusst keine Deeplinks auf einzelne Artikelnummern gesetzt:
 * Artikelnummern und Preise veralten, Kategorielinks nicht. Trage hier deine
 * echten Partner-IDs bzw. Netzwerk-Deeplinks ein.
 *
 * `template` enthaelt {{url}} (die Ziel-URL, URL-kodiert) und wird vom
 * Link-Builder in src/components.js ausgewertet. Wer direkt mit Partner-Tags
 * arbeitet, nutzt stattdessen `suffix`.
 */
const affiliates = {
  // Globaler Schalter: solange false, werden alle Partnerlinks als normale
  // Links ohne Tracking ausgegeben (nuetzlich vor der Programm-Freischaltung).
  enabled: true,

  partners: {
    amazon: {
      label: 'Amazon',
      // Amazon PartnerNet: eigenes Tag eintragen, z. B. 'fairway54-21'
      tag: 'DEIN-AMAZON-TAG-21',
      base: 'https://www.amazon.de/s',
      suffix: '?tag=DEIN-AMAZON-TAG-21',
    },
    golfhouse: {
      label: 'Golf House',
      // z. B. Awin-Deeplink: https://www.awin1.com/cread.php?awinmid=11593&awinaffid=DEINE_ID&ued={{url}}
      template: 'BITTE_DEEPLINK_TEMPLATE_EINTRAGEN',
      base: 'https://www.golfhouse.de',
    },
    all4golf: {
      label: 'all4golf',
      template: 'BITTE_DEEPLINK_TEMPLATE_EINTRAGEN',
      base: 'https://www.all4golf.de',
    },
    golfshop: {
      label: 'Golfshop.de',
      template: 'BITTE_DEEPLINK_TEMPLATE_EINTRAGEN',
      base: 'https://www.golfshop.de',
    },
  },

  // Pflichtangaben nach dem UWG bzw. der Preisangabenverordnung.
  disclosureShort:
    'Anzeige: Die mit * markierten Links sind Partnerlinks. Kaufst du darüber, erhalten wir eine Provision. Für dich ändert sich der Preis nicht.',
  disclosureLong:
    'Alle mit einem Sternchen (*) gekennzeichneten Links sind Provisions- bzw. Partnerlinks. Wenn du über einen solchen Link etwas kaufst, erhält Fairway54 eine Vergütung vom jeweiligen Händler. Der Preis für dich bleibt exakt gleich. Preise und Verfügbarkeiten können sich jederzeit ändern – maßgeblich ist immer die Anzeige im Shop zum Zeitpunkt des Kaufs.',
};

module.exports = { site, deploy, analytics, newsletter, affiliates, absoluteUrl };
