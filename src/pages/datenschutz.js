'use strict';

const { pageHero, section, h2, h3, callout, toc } = require('../components');
const { analytics } = require('../config');

const TRACKING_AKTIV = analytics.provider !== 'none';
// Mit Reichweitenmessung verschieben sich alle nachfolgenden Nummern um eins.
const OFF = TRACKING_AKTIV ? 1 : 0;

const SECTIONS = [
  { id: 'verantwortlicher', label: 'Verantwortlicher' },
  { id: 'ueberblick', label: 'Überblick der Verarbeitungen' },
  { id: 'hosting', label: 'Hosting und Server-Logfiles' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'affiliate', label: 'Partner- und Affiliate-Links' },
  ...(TRACKING_AKTIV ? [{ id: 'reichweitenmessung', label: 'Reichweitenmessung' }] : []),
  { id: 'tools', label: 'Rechner und Werkzeuge' },
  { id: 'cookies', label: 'Cookies und lokale Speicherung' },
  { id: 'kontakt', label: 'Kontaktaufnahme' },
  { id: 'rechte', label: 'Deine Rechte' },
  { id: 'dauer', label: 'Speicherdauer' },
  { id: 'aenderungen', label: 'Änderungen' },
];

/**
 * Abschnitt zur Reichweitenmessung.
 *
 * Wird ausschliesslich aus der Konfiguration erzeugt. Dadurch kann die
 * Datenschutzerklaerung nicht in Widerspruch zu dem geraten, was auf der
 * Seite tatsaechlich eingebunden ist.
 */
function abschnittReichweitenmessung() {
  if (!TRACKING_AKTIV) return '';

  const rechtsgrundlage = analytics.requiresConsent
    ? `<p><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO (Einwilligung) sowie
       § 25 Abs. 1 TDDDG. Die Verarbeitung findet ausschließlich statt, nachdem du im
       Einwilligungsbanner zugestimmt hast. Ohne Zustimmung wird das Analyse-Skript
       gar nicht erst geladen.</p>
       <p>Du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen:
       <a href="#" data-consent-reset>Einwilligung widerrufen und Auswahl zurücksetzen</a>.
       <span data-consent-note hidden>Deine Auswahl wurde zurückgesetzt.</span></p>`
    : `<p><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
       Interesse liegt in der statistischen Auswertung des Nutzungsverhaltens zur
       Verbesserung der Inhalte. Da keine Cookies gesetzt und keine personenbezogenen
       Daten gespeichert werden, ist nach überwiegender Auffassung keine Einwilligung
       nach § 25 TDDDG erforderlich.</p>`;

  const dienste = {
    self: `<h3 id="rw-dienst">Eigene Messung ohne Drittanbieter</h3>
      <p>
        Die Reichweitenmessung läuft vollständig auf unserem eigenen Server. Es ist
        <strong>kein Drittanbieter beteiligt</strong>, es werden keine Daten an andere
        Unternehmen übermittelt, und die Daten verlassen den Server nicht.
      </p>
      <p>Erfasst werden ausschließlich:</p>
      <ul>
        <li>der Pfad der aufgerufenen Seite (ohne Parameter)</li>
        <li>der Hostname der Verweisquelle – <strong>nicht</strong> die vollständige URL, damit keine Suchbegriffe gespeichert werden</li>
        <li>eine Geräteklasse (mobil, Tablet, Desktop), abgeleitet aus der Fensterbreite</li>
        <li>der Zeitpunkt des Aufrufs</li>
        <li>Klicks auf ausgehende Partnerlinks mit Ziel-Shop und Quellseite</li>
      </ul>
      <h4>Wiedererkennung ohne Cookie und ohne IP-Speicherung</h4>
      <p>
        Um Seitenaufrufe von Besuchen unterscheiden zu können, wird ein Kennwert gebildet.
        Dabei gilt:
      </p>
      <ul>
        <li>Es werden <strong>keine Cookies</strong> gesetzt und nichts im Browser gespeichert.</li>
        <li>Die <strong>IP-Adresse wird nicht gespeichert</strong>. Sie fließt lediglich flüchtig
            in die Berechnung eines Hashwerts ein und wird danach verworfen.</li>
        <li>In den Hash geht zusätzlich ein <strong>Zufallswert ein, der täglich neu erzeugt und
            dabei überschrieben wird</strong>. Der Wert des Vortags existiert danach nicht mehr.
            Dadurch lassen sich Besuche verschiedener Tage <strong>auch von uns nicht</strong>
            miteinander verknüpfen, und der Hash kann nicht zurückgerechnet werden.</li>
        <li>Es entstehen keine geräteübergreifenden Profile und keine dauerhafte Wiedererkennung.</li>
      </ul>
      <p>
        Wegen dieser Ausgestaltung ist nach unserer Einschätzung kein Personenbezug gegeben und
        kein Zugriff auf Informationen in deinem Endgerät im Sinne von § 25 TDDDG erforderlich.
      </p>
      <p>
        <span class="ph">Ergänze hier, auf welchem Server bzw. bei welchem Hoster die Messung
        läuft – in der Regel ist das derselbe Webspace, auf dem auch die Website liegt.
        Nenne außerdem die Aufbewahrungsdauer, die du in der Konfiguration eingestellt hast.</span>
      </p>`,

    plausible: `<h3 id="rw-dienst">Eingesetzter Dienst: Plausible Analytics</h3>
      <p>
        Wir nutzen Plausible Analytics zur Reichweitenmessung. Plausible arbeitet
        <strong>ohne Cookies</strong> und speichert nach Angaben des Anbieters keine
        personenbezogenen Daten. Es werden keine geräteübergreifenden Profile gebildet und
        keine Daten an Dritte weitergegeben.
      </p>
      <p>Erfasst werden insbesondere:</p>
      <ul>
        <li>aufgerufene Seite und Verweildauer</li>
        <li>Verweisquelle (Referrer)</li>
        <li>Gerätetyp, Browser und Betriebssystem in gruppierter Form</li>
        <li>Land, abgeleitet aus der IP-Adresse – die IP-Adresse selbst wird nicht gespeichert</li>
        <li>Klicks auf ausgehende Partnerlinks (siehe Abschnitt „Partner- und Affiliate-Links“)</li>
      </ul>
      <p>
        Die Domain, für die gemessen wird, lautet <span class="ph">${analytics.plausible.domain}</span>.
        <span class="ph">Ergänze hier den vollständigen Namen und die Anschrift des Anbieters
        sowie einen Link auf dessen Datenschutzhinweise. Falls du Plausible selbst hostest,
        beschreibe das stattdessen und nenne den Serverstandort.</span>
      </p>`,

    matomo: `<h3 id="rw-dienst">Eingesetzter Dienst: Matomo</h3>
      <p>
        Wir nutzen Matomo zur Reichweitenmessung.
        ${analytics.matomo.disableCookies
          ? 'Matomo ist bei uns so konfiguriert, dass <strong>keine Cookies</strong> gesetzt werden.'
          : 'Matomo setzt Cookies zur Wiedererkennung von Sitzungen.'}
        ${analytics.matomo.anonymizeIp
          ? 'IP-Adressen werden gekürzt verarbeitet, sodass kein Personenbezug hergestellt werden kann.'
          : ''}
      </p>
      <p>Erfasst werden insbesondere:</p>
      <ul>
        <li>aufgerufene Seiten und Verweildauer</li>
        <li>Verweisquelle (Referrer)</li>
        <li>Gerätetyp, Browser, Bildschirmauflösung und Betriebssystem</li>
        <li>gekürzte IP-Adresse zur groben geografischen Einordnung</li>
        <li>Klicks auf ausgehende Partnerlinks</li>
      </ul>
      <p>
        <span class="ph">Trage hier ein, ob Matomo auf einem eigenen Server oder in der
        Matomo Cloud betrieben wird. Beim Eigenbetrieb: Serverstandort nennen. Bei der
        Cloud: Anbieter, Anschrift und Auftragsverarbeitungsvertrag angeben.</span>
      </p>`,

    ga4: `<h3 id="rw-dienst">Eingesetzter Dienst: Google Analytics 4</h3>
      <p>
        Wir nutzen Google Analytics 4 zur Reichweitenmessung. Der Dienst setzt Cookies und
        verarbeitet Nutzungsdaten. Dabei kann es zu einer <strong>Übermittlung
        personenbezogener Daten in die USA</strong> kommen.
      </p>
      <p>Erfasst werden insbesondere:</p>
      <ul>
        <li>aufgerufene Seiten, Verweildauer und Interaktionen</li>
        <li>Verweisquelle und Kampagnenparameter</li>
        <li>Gerätetyp, Browser, Betriebssystem, ungefährer Standort</li>
        <li>gekürzte IP-Adresse</li>
        <li>Klicks auf ausgehende Partnerlinks</li>
      </ul>
      <p>
        <span class="ph">Ergänze hier: Anbieter mit vollständiger Anschrift, Verweis auf die
        Datenschutzhinweise von Google, die Grundlage der Drittlandübermittlung
        (EU-US Data Privacy Framework bzw. Standardvertragsklauseln), die konfigurierte
        Speicherdauer sowie einen Hinweis auf das Browser-Add-on zur Deaktivierung.</span>
      </p>
      <p>
        <strong>Hinweis:</strong> Der Einsatz von Google Analytics ist in Deutschland nur mit
        vorheriger, ausdrücklicher Einwilligung zulässig. Ohne Zustimmung im Banner wird
        kein Skript geladen und keine Verbindung zu Google hergestellt.
      </p>`,
  };

  return `
${h2('6. Reichweitenmessung', 'reichweitenmessung')}
${dienste[analytics.provider] || ''}
${rechtsgrundlage}
${
  analytics.trackAffiliateClicks
    ? `<h3 id="rw-klicks">Erfassung von Klicks auf Partnerlinks</h3>
       <p>
         Klickst du auf einen mit Sternchen gekennzeichneten Partnerlink, wird ein anonymes
         Ereignis erfasst: der Ziel-Shop, die Seite, von der aus geklickt wurde, und die Art
         des Elements. <strong>Es werden dabei keine personenbezogenen Daten erhoben</strong>,
         und es findet keine Zuordnung zu einer Person statt. Die Auswertung dient
         ausschließlich der Frage, welche Inhalte für Leserinnen und Leser nützlich sind.
       </p>`
    : ''
}
${callout(
  'Widerspruch und Do Not Track',
  `<p>Unabhängig von der oben beschriebenen Rechtsgrundlage kannst du der Reichweitenmessung
   jederzeit widersprechen. Sendet dein Browser ein „Do Not Track“- bzw.
   „Global Privacy Control“-Signal, respektieren wir das${
     analytics.provider === 'matomo' && analytics.matomo.anonymizeIp ? ' – Matomo ist entsprechend konfiguriert' : ''
   }. Zusätzlich verhindern gängige Inhaltsblocker die Messung vollständig; die Website
   funktioniert dadurch unverändert.</p>`,
  'info'
)}
`;
}

const content = `
${callout(
  'Vorlage – bitte anpassen und prüfen lassen',
  '<p>Diese Datenschutzerklärung beschreibt die Verarbeitungen, die diese Website in ihrer ausgelieferten Form tatsächlich vornimmt. Alle <span class="ph">gelb markierten</span> Stellen musst du ergänzen – insbesondere Hosting-Anbieter, Newsletter-Dienstleister und die eingesetzten Partnerprogramme. Der Text ersetzt <strong>keine Rechtsberatung</strong>; lass ihn vor dem Livegang fachkundig prüfen.</p>',
  'warn'
)}

${toc(SECTIONS, 'Inhalt')}

${h2('1. Verantwortlicher', 'verantwortlicher')}
<p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
<address class="legal-address">
  <span class="ph">Vorname Nachname / Firmenname</span><br>
  <span class="ph">Straße und Hausnummer</span><br>
  <span class="ph">PLZ Ort</span><br>
  E-Mail: <span class="ph">deine-adresse@beispiel.de</span>
</address>
<p>
  <span class="ph">Falls du einen Datenschutzbeauftragten benannt hast, ergänze hier dessen Kontaktdaten.
  Für die meisten kleinen Websites besteht diese Pflicht nicht.</span>
</p>

${h2('2. Überblick der Verarbeitungen', 'ueberblick')}
<p>Diese Website verarbeitet personenbezogene Daten in folgenden Zusammenhängen:</p>
<ul>
  <li><strong>Aufruf der Website:</strong> technisch notwendige Verbindungsdaten (Server-Logfiles)</li>
  <li><strong>Newsletter-Anmeldung:</strong> E-Mail-Adresse und optional Vorname</li>
  <li><strong>Kontaktaufnahme per E-Mail:</strong> die von dir übermittelten Angaben</li>
  <li><strong>Klick auf einen Partnerlink:</strong> Weiterleitung an den jeweiligen Händler bzw. das Affiliate-Netzwerk</li>
  ${TRACKING_AKTIV ? '<li><strong>Reichweitenmessung:</strong> anonyme Nutzungsstatistik (siehe Abschnitt 6)</li>' : ''}
</ul>
${callout(
  'Was diese Website nicht tut',
  TRACKING_AKTIV
    ? `<p>Die Inhaltsseiten binden <strong>keine externen Schriften und keine CDN-Skripte</strong> ein.
       Es werden keine geräteübergreifenden Profile gebildet und keine Daten zu Werbezwecken an Dritte
       weitergegeben. Sämtliche Berechnungen der bereitgestellten Rechner laufen ausschließlich in
       deinem Browser. Zur Reichweitenmessung ist ein Dienst eingebunden – welcher und mit welchen
       Daten, steht in Abschnitt 6.</p>`
    : `<p>Die Inhaltsseiten binden <strong>keine externen Schriften, keine CDN-Skripte und keine
       Analyse- oder Trackingdienste</strong> ein. Es findet kein serverseitiges Tracking deines
       Verhaltens statt, und es werden keine Profile gebildet. Sämtliche Berechnungen der
       bereitgestellten Rechner laufen ausschließlich in deinem Browser.</p>`,
  'info'
)}

${h2('3. Hosting und Server-Logfiles', 'hosting')}
<p>
  Diese Website wird bei <span class="ph">Name und Anschrift des Hosting-Anbieters, z. B. GitHub Pages,
  GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA</span> gehostet.
</p>
<p>
  Beim Aufruf der Website erhebt der Hosting-Anbieter automatisch Informationen, die dein Browser
  übermittelt und die technisch erforderlich sind, um die Seite auszuliefern:
</p>
<ul>
  <li>gekürzte oder vollständige IP-Adresse des anfragenden Geräts</li>
  <li>Datum und Uhrzeit des Zugriffs</li>
  <li>Name und URL der abgerufenen Datei</li>
  <li>übertragene Datenmenge und Meldung über den Erfolg des Abrufs</li>
  <li>verwendeter Browsertyp und dessen Version sowie das Betriebssystem</li>
  <li>gegebenenfalls die zuvor besuchte Seite (Referrer)</li>
</ul>
<p>
  <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der
  technisch fehlerfreien Bereitstellung und der Sicherheit der Website.
</p>
<p>
  <span class="ph">Sofern dein Hosting-Anbieter außerhalb der EU sitzt – etwa GitHub Pages in den USA –,
  ergänze hier die Grundlage der Datenübermittlung in ein Drittland, in der Regel Standardvertragsklauseln
  oder das EU-US Data Privacy Framework. Ergänze außerdem einen Hinweis auf einen bestehenden
  Auftragsverarbeitungsvertrag.</span>
</p>

${h2('4. Newsletter', 'newsletter')}
${h3('Umfang der Verarbeitung', 'newsletter-umfang')}
<p>
  Wenn du unseren Newsletter abonnierst, verarbeiten wir deine E-Mail-Adresse sowie – sofern angegeben –
  deinen Vornamen. Zusätzlich speichern wir zum Nachweis der Einwilligung den Zeitpunkt der Anmeldung
  und der Bestätigung sowie die dabei verwendete IP-Adresse.
</p>
${h3('Double-Opt-in-Verfahren', 'newsletter-doi')}
<p>
  Die Anmeldung erfolgt im Double-Opt-in-Verfahren: Nach dem Absenden des Formulars erhältst du eine
  E-Mail mit einem Bestätigungslink. Erst wenn du diesen Link anklickst, wird deine Adresse in den
  Verteiler aufgenommen. Damit wird sichergestellt, dass niemand fremde Adressen anmelden kann.
</p>
${h3('Rechtsgrundlage und Widerruf', 'newsletter-recht')}
<p>
  <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO (Einwilligung) in Verbindung mit
  § 7 Abs. 2 Nr. 3 UWG.
</p>
<p>
  Du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Am Ende jeder
  Newsletter-E-Mail befindet sich dafür ein Abmeldelink. Nach dem Widerruf werden deine Daten aus dem
  Verteiler gelöscht, sofern keine gesetzliche Aufbewahrungspflicht entgegensteht.
</p>
${h3('Versanddienstleister', 'newsletter-dienstleister')}
<p>
  Für den Versand nutzen wir <span class="ph">Name und Anschrift des Newsletter-Dienstleisters, z. B.
  CleverReach, Brevo, MailerLite, Rapidmail</span>. Der Dienstleister verarbeitet die Daten
  ausschließlich in unserem Auftrag; es besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.
</p>
<p>
  <span class="ph">Ergänze hier, ob der Dienstleister Öffnungs- und Klickraten misst. Falls ja, muss das
  hier ausdrücklich beschrieben und von der Einwilligung gedeckt sein.</span>
</p>

${h2('5. Partner- und Affiliate-Links', 'affiliate')}
<p>
  Diese Website enthält Links zu Online-Shops, die als Provisions- bzw. Partnerlinks ausgestaltet und
  mit einem Sternchen (*) gekennzeichnet sind. Wenn du einen solchen Link anklickst, wirst du auf die
  Seite des jeweiligen Händlers oder eines Affiliate-Netzwerks weitergeleitet.
</p>
<p>
  Dabei kann der Zielanbieter Cookies setzen oder vergleichbare Technologien einsetzen, um einen
  späteren Kauf unserer Website zuzuordnen. Auf diese Verarbeitung haben wir <strong>keinen Einfluss</strong>;
  sie erfolgt in der Verantwortung des jeweiligen Anbieters. Es findet keine Übermittlung
  personenbezogener Daten von unserer Website an den Anbieter statt, die über den bloßen Aufruf des
  Links hinausgeht.
</p>
<p>
  <strong>Rechtsgrundlage</strong> für die Bereitstellung der Links: Art. 6 Abs. 1 lit. f DSGVO
  (berechtigtes Interesse an der Finanzierung des Angebots).
</p>
<p>
  <span class="ph">Liste hier die konkret eingesetzten Partnerprogramme mit Namen und Anbieter auf,
  z. B. Amazon PartnerNet (Amazon EU S.à r.l.), Awin, Tradedoubler. Verlinke jeweils auf deren
  Datenschutzhinweise.</span>
</p>
<p>
  Details zum Modell stehen im <a href="/affiliate-hinweis.html">Affiliate-Hinweis</a>.
</p>

${abschnittReichweitenmessung()}

${h2(`${6 + OFF}. Rechner und Werkzeuge`, 'tools')}
<p>
  Der Schläger-Finder und der Stableford-Rechner verarbeiten deine Eingaben ausschließlich lokal in
  deinem Browser mittels JavaScript. Es werden <strong>keine Eingaben an einen Server übertragen</strong>,
  nicht gespeichert und nicht ausgewertet. Nach dem Schließen oder Neuladen der Seite sind alle Eingaben
  gelöscht.
</p>

${h2(`${7 + OFF}. Cookies und lokale Speicherung`, 'cookies')}
${
  !TRACKING_AKTIV
    ? `<p>
  Diese Website setzt <strong>keine eigenen Cookies</strong> und nutzt weder Local Storage noch Session
  Storage zur Speicherung personenbezogener Daten. Ein Cookie-Banner ist deshalb nicht erforderlich.
</p>`
    : analytics.requiresConsent
      ? `<p>
  Diese Website speichert genau einen Wert lokal in deinem Browser: <strong>deine Entscheidung im
  Einwilligungsbanner</strong>. Sie wird im Local Storage abgelegt, damit du nicht bei jedem Aufruf
  erneut gefragt wirst. Dieser Wert enthält keine personenbezogenen Daten und wird nicht übertragen.
  Er gilt nach § 25 Abs. 2 TDDDG als unbedingt erforderlich und benötigt daher selbst keine Einwilligung.
</p>
<p>
  Weitere Cookies oder Speichervorgänge finden nur statt, wenn du der Reichweitenmessung zugestimmt
  hast – siehe Abschnitt 6.
</p>`
      : `<p>
  Diese Website setzt <strong>keine eigenen Cookies</strong>. Auch die eingesetzte Reichweitenmessung
  arbeitet cookiefrei; es werden weder Local Storage noch Session Storage zur Wiedererkennung genutzt.
  Ein Einwilligungsbanner ist deshalb nach überwiegender Auffassung nicht erforderlich – Einzelheiten
  stehen in Abschnitt 6.
</p>`
}
<p>
  Cookies können ausschließlich beim Zielanbieter gesetzt werden, nachdem du einen Partnerlink angeklickt
  hast und dessen Website aufgerufen wurde – also außerhalb dieser Website.
</p>
<p>
  <span class="ph">Falls du später eingebettete Videos, Karten oder Schriftarten von Drittanbietern
  einbindest, musst du diesen Abschnitt anpassen und in aller Regel eine Einwilligungslösung nach
  § 25 TDDDG einsetzen.</span>
</p>

${h2(`${8 + OFF}. Kontaktaufnahme`, 'kontakt')}
<p>
  Wenn du uns per E-Mail kontaktierst, verarbeiten wir die von dir übermittelten Daten (E-Mail-Adresse,
  Name, Inhalt der Nachricht), um deine Anfrage zu bearbeiten.
</p>
<p>
  <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO bei allgemeinen Anfragen bzw.
  Art. 6 Abs. 1 lit. b DSGVO, sofern die Anfrage der Anbahnung oder Erfüllung eines Vertrags dient.
</p>

${h2(`${9 + OFF}. Deine Rechte`, 'rechte')}
<p>Als betroffene Person stehen dir folgende Rechte zu:</p>
<ul>
  <li><strong>Auskunft</strong> über die zu deiner Person verarbeiteten Daten (Art. 15 DSGVO)</li>
  <li><strong>Berichtigung</strong> unrichtiger Daten (Art. 16 DSGVO)</li>
  <li><strong>Löschung</strong> deiner Daten (Art. 17 DSGVO)</li>
  <li><strong>Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO)</li>
  <li><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
  <li><strong>Widerspruch</strong> gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
  <li><strong>Widerruf einer Einwilligung</strong> mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
</ul>
<p>
  Zur Ausübung dieser Rechte genügt eine formlose Nachricht an die oben genannte Adresse.
</p>
<p>
  Unabhängig davon steht dir ein <strong>Beschwerderecht bei einer Aufsichtsbehörde</strong> zu
  (Art. 77 DSGVO), insbesondere in dem Mitgliedstaat deines Aufenthaltsorts, deines Arbeitsplatzes oder
  des Orts des mutmaßlichen Verstoßes. Die für uns zuständige Aufsichtsbehörde ist
  <span class="ph">zuständige Landesdatenschutzbehörde nach Sitz eintragen</span>.
</p>

${h2(`${10 + OFF}. Speicherdauer`, 'dauer')}
<ul>
  <li><strong>Server-Logfiles:</strong> <span class="ph">Speicherdauer des Hosting-Anbieters eintragen, üblich sind 7 bis 30 Tage</span></li>
  <li><strong>Newsletter-Daten:</strong> bis zum Widerruf der Einwilligung</li>
  <li><strong>Einwilligungsnachweise:</strong> für die Dauer der Verjährungsfristen nach dem Widerruf</li>
  <li><strong>E-Mail-Anfragen:</strong> bis zur abschließenden Bearbeitung, sofern keine gesetzlichen Aufbewahrungspflichten bestehen</li>
</ul>

${h2(`${11 + OFF}. Änderungen dieser Datenschutzerklärung`, 'aenderungen')}
<p>
  Wir passen diese Datenschutzerklärung an, sobald sich die zugrunde liegenden Verarbeitungen oder die
  Rechtslage ändern. Es gilt jeweils die auf dieser Seite veröffentlichte Fassung.
</p>
<p><strong>Stand:</strong> <span class="ph">Datum der letzten Aktualisierung eintragen</span></p>
`;

const body = `
${pageHero({
  kicker: 'Rechtliches',
  title: 'Datenschutzerklärung',
  lead: 'Welche Daten diese Website verarbeitet – und welche ausdrücklich nicht.',
  tone: 'soft',
})}
${section(`<div class="prose">${content}</div>`, { tone: 'plain' })}
`;

module.exports = {
  href: '/datenschutz.html',
  title: 'Datenschutzerklärung',
  navLabel: 'Datenschutz',
  breadcrumb: 'Datenschutz',
  metaTitle: 'Datenschutzerklärung | Fairway54',
  description:
    'Datenschutzerklärung von Fairway54: Verarbeitung beim Seitenaufruf, Newsletter im Double-Opt-in, Umgang mit Partnerlinks, keine Cookies und keine Trackingdienste.',
  bodyClass: 'legal',
  updated: '2026-07-31',
  noPager: true,
  body,
};
