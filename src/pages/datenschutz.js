'use strict';

const { pageHero, section, h2, h3, callout, toc } = require('../components');

const SECTIONS = [
  { id: 'verantwortlicher', label: 'Verantwortlicher' },
  { id: 'ueberblick', label: 'Überblick der Verarbeitungen' },
  { id: 'hosting', label: 'Hosting und Server-Logfiles' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'affiliate', label: 'Partner- und Affiliate-Links' },
  { id: 'tools', label: 'Rechner und Werkzeuge' },
  { id: 'cookies', label: 'Cookies und lokale Speicherung' },
  { id: 'kontakt', label: 'Kontaktaufnahme' },
  { id: 'rechte', label: 'Deine Rechte' },
  { id: 'dauer', label: 'Speicherdauer' },
  { id: 'aenderungen', label: 'Änderungen' },
];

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
</ul>
${callout(
  'Was diese Website nicht tut',
  '<p>Die Inhaltsseiten binden <strong>keine externen Schriften, keine CDN-Skripte und keine Analyse- oder Trackingdienste</strong> ein. Es findet kein serverseitiges Tracking deines Verhaltens statt, und es werden keine Profile gebildet. Sämtliche Berechnungen der bereitgestellten Rechner laufen ausschließlich in deinem Browser.</p>',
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

${h2('6. Rechner und Werkzeuge', 'tools')}
<p>
  Der Schläger-Finder und der Stableford-Rechner verarbeiten deine Eingaben ausschließlich lokal in
  deinem Browser mittels JavaScript. Es werden <strong>keine Eingaben an einen Server übertragen</strong>,
  nicht gespeichert und nicht ausgewertet. Nach dem Schließen oder Neuladen der Seite sind alle Eingaben
  gelöscht.
</p>

${h2('7. Cookies und lokale Speicherung', 'cookies')}
<p>
  Diese Website setzt <strong>keine eigenen Cookies</strong> und nutzt weder Local Storage noch Session
  Storage zur Speicherung personenbezogener Daten. Ein Cookie-Banner ist deshalb nicht erforderlich.
</p>
<p>
  Cookies können ausschließlich beim Zielanbieter gesetzt werden, nachdem du einen Partnerlink angeklickt
  hast und dessen Website aufgerufen wurde – also außerhalb dieser Website.
</p>
<p>
  <span class="ph">Falls du später Analyse-Werkzeuge, eingebettete Videos, Karten oder Schriftarten von
  Drittanbietern einbindest, musst du diesen Abschnitt anpassen und in aller Regel eine
  Einwilligungslösung nach § 25 TDDDG einsetzen.</span>
</p>

${h2('8. Kontaktaufnahme', 'kontakt')}
<p>
  Wenn du uns per E-Mail kontaktierst, verarbeiten wir die von dir übermittelten Daten (E-Mail-Adresse,
  Name, Inhalt der Nachricht), um deine Anfrage zu bearbeiten.
</p>
<p>
  <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO bei allgemeinen Anfragen bzw.
  Art. 6 Abs. 1 lit. b DSGVO, sofern die Anfrage der Anbahnung oder Erfüllung eines Vertrags dient.
</p>

${h2('9. Deine Rechte', 'rechte')}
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

${h2('10. Speicherdauer', 'dauer')}
<ul>
  <li><strong>Server-Logfiles:</strong> <span class="ph">Speicherdauer des Hosting-Anbieters eintragen, üblich sind 7 bis 30 Tage</span></li>
  <li><strong>Newsletter-Daten:</strong> bis zum Widerruf der Einwilligung</li>
  <li><strong>Einwilligungsnachweise:</strong> für die Dauer der Verjährungsfristen nach dem Widerruf</li>
  <li><strong>E-Mail-Anfragen:</strong> bis zur abschließenden Bearbeitung, sofern keine gesetzlichen Aufbewahrungspflichten bestehen</li>
</ul>

${h2('11. Änderungen dieser Datenschutzerklärung', 'aenderungen')}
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
