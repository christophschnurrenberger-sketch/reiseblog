'use strict';

const { pageHero, section, h2, callout, checklist, doDont, table } = require('../components');
const { affiliates } = require('../config');

const content = `
<p class="lead-p">
  Fairway54 ist kostenlos und finanziert sich über Partnerlinks. Diese Seite erklärt vollständig, was
  das bedeutet, woran du solche Links erkennst, was sie dich kosten – nämlich nichts – und welche
  Regeln wir uns für Empfehlungen gegeben haben.
</p>

${callout(
  'Die Kurzfassung',
  `<p>${affiliates.disclosureLong}</p>`,
  'info'
)}

${h2('Woran du einen Partnerlink erkennst', 'erkennen')}
<p>
  Die Kennzeichnung erfolgt an vier Stellen gleichzeitig, damit sie nicht übersehen werden kann:
</p>
${checklist([
  '<strong>Am Link selbst:</strong> ein hochgestelltes Sternchen (*) direkt hinter dem Linktext oder im Button.',
  '<strong>Über jedem Empfehlungsblock:</strong> ein umrandeter Hinweiskasten mit dem Werbehinweis.',
  '<strong>Im Footer jeder Seite:</strong> der Standardhinweis zu Partnerlinks.',
  '<strong>Technisch:</strong> jeder Partnerlink trägt die Attribute <code>rel="sponsored nofollow"</code> und öffnet in einem neuen Tab.',
])}

${h2('Was das für dich kostet', 'kosten')}
${table({
  head: ['Frage', 'Antwort'],
  rows: [
    ['Zahle ich mehr, wenn ich über einen Partnerlink kaufe?', '<strong>Nein.</strong> Der Preis ist identisch mit dem Direktaufruf des Shops.'],
    ['Bekomme ich einen schlechteren Service?', 'Nein. Du bist ganz normaler Kunde des jeweiligen Shops.'],
    ['Gelten Rückgaberecht und Garantie normal?', 'Ja. Vertragspartner ist ausschließlich der Shop, nicht Fairway54.'],
    ['Muss ich Partnerlinks nutzen?', 'Nein. Du kannst jeden Shop auch direkt aufrufen – die Inhalte hier bleiben identisch.'],
    ['Werden meine Daten weitergegeben?', 'Von uns nicht. Der Zielanbieter kann eigene Cookies setzen – siehe <a href="/datenschutz.html">Datenschutz</a>.'],
  ],
})}

${h2('Unsere Regeln für Empfehlungen', 'regeln')}
<p>
  Eine über Provisionen finanzierte Website hat einen Interessenkonflikt. Den kann man nicht
  wegdiskutieren, aber man kann ihn durch Regeln begrenzen. Das sind unsere:
</p>
${doDont({
  doTitle: 'Was wir tun',
  doItems: [
    '<strong>Kategorien statt Artikelnummern.</strong> Wir empfehlen Spezifikationen – Schaftflex, Loft, Bounce, Preisrahmen. Die gelten jahrelang, einzelne Modelle wechseln jede Saison.',
    '<strong>Nachteile immer mitnennen.</strong> Jede Empfehlungsbox hat einen Abschnitt „Das solltest du wissen“.',
    '<strong>Auch abraten.</strong> Bei Golfanfängern lautet die ehrlichste Empfehlung oft „kauf das nicht“ – etwa beim Driver, beim Entfernungsmesser oder beim vollen 14er-Satz. Diese Empfehlung geben wir, obwohl sie Provision kostet.',
    '<strong>Preisrahmen statt Tagespreise.</strong> Preise ändern sich; maßgeblich ist immer die Anzeige im Shop.',
  ],
  dontTitle: 'Was wir nicht tun',
  dontItems: [
    '<strong>Keine erfundenen Testberichte.</strong> Nirgends auf dieser Seite steht, dass wir ein Produkt getestet hätten. Wir schreiben über Auswahlkriterien, nicht über Testsiege.',
    '<strong>Keine Reihung nach Provisionshöhe.</strong> Was empfohlen wird, hängt nicht davon ab, was am meisten einbringt.',
    '<strong>Keine künstliche Dringlichkeit.</strong> Keine Countdowns, keine „nur noch heute“-Rabatte, keine Verknappung.',
    '<strong>Keine getarnten Anzeigen.</strong> Kein Artikel ist von einem Hersteller bezahlt oder inhaltlich abgestimmt.',
  ],
})}

${h2('Warum kategoriebasiert statt artikelgenau', 'kategorien')}
<p>
  Die meisten Affiliate-Seiten verlinken auf einzelne Artikelnummern mit Tagespreisen. Das konvertiert
  kurzfristig besser, hat aber drei Nachteile, die für einen Anfänger-Ratgeber schwer wiegen:
</p>
${checklist(
  [
    '<strong>Artikel verschwinden.</strong> Golfschläger-Modelle wechseln jährlich – ein Deeplink von vor zwei Jahren führt ins Leere.',
    '<strong>Preise veralten.</strong> Eine im Artikel genannte Zahl ist nach wenigen Wochen falsch und wirkt dann unseriös.',
    '<strong>Es hilft dir nicht beim Lernen.</strong> „Kauf Modell X“ bringt dir nichts, wenn Modell X nicht mehr lieferbar ist. „Nimm ein Sand Wedge mit 56 Grad und 10 bis 14 Grad Bounce“ funktioniert dauerhaft.',
  ],
  { tone: 'dont' }
)}
<p>
  Deshalb nennen wir Spezifikationen und Preisrahmen und verlinken auf Produktkategorien. Das ist
  weniger effizient für uns – und deutlich brauchbarer für dich.
</p>

${h2('Welche Programme wir nutzen', 'programme')}
<p>
  <span class="ph">Trage hier die Partnerprogramme ein, bei denen du tatsächlich angemeldet bist –
  zum Beispiel Amazon PartnerNet, Awin, Golf House, all4golf oder Golfshop.de. Für einige Programme,
  insbesondere das Amazon PartnerNet, ist ein vom Programm vorgegebener Standardhinweis in der jeweils
  aktuellen Fassung verpflichtend; ergänze ihn an dieser Stelle wörtlich.</span>
</p>

${h2('Was du prüfen kannst', 'pruefen')}
<p>
  Du musst uns nicht glauben. Drei Prüfsteine, die bei jeder provisionsfinanzierten Website funktionieren:
</p>
${checklist([
  '<strong>Steht bei jeder Empfehlung auch, wann sie nicht passt?</strong> Wenn nur Vorteile genannt werden, ist es Werbung.',
  '<strong>Wird behauptet, etwas sei getestet worden?</strong> Prüfe, ob dazu Testbedingungen genannt werden. Fehlen sie, ist die Behauptung wertlos.',
  '<strong>Gibt es Artikel, die vom Kauf abraten?</strong> Eine Seite, die niemals abrät, verdient nur am Kaufen.',
])}
${callout(
  'Fragen oder ein Fehler entdeckt?',
  '<p>Wenn dir eine Empfehlung unausgewogen erscheint, eine Angabe veraltet ist oder ein Link nicht funktioniert: Schreib uns. Die Kontaktdaten stehen im <a href="/impressum.html">Impressum</a>. Korrekturen arbeiten wir zeitnah ein.</p>',
  'tip'
)}
`;

const body = `
${pageHero({
  kicker: 'Transparenz',
  title: 'Affiliate-Hinweis',
  lead:
    'Wie sich diese Seite finanziert, woran du Partnerlinks erkennst und nach welchen Regeln wir Empfehlungen aussprechen.',
  meta: [
    { icon: 'wallet', text: 'Keine Mehrkosten für dich' },
    { icon: 'shield', text: 'Vierfache Kennzeichnung' },
  ],
  tone: 'soft',
})}
${section(`<div class="prose">${content}</div>`, { tone: 'plain' })}
`;

module.exports = {
  href: '/affiliate-hinweis.html',
  title: 'Affiliate-Hinweis',
  navLabel: 'Affiliate-Hinweis',
  breadcrumb: 'Affiliate-Hinweis',
  metaTitle: 'Affiliate-Hinweis: Wie sich Fairway54 finanziert | Fairway54',
  description:
    'Transparenz zur Finanzierung von Fairway54: Woran du Partnerlinks erkennst, warum sie dich nichts kosten, nach welchen Regeln Empfehlungen entstehen und was du selbst überprüfen kannst.',
  bodyClass: 'legal',
  updated: '2026-07-31',
  noPager: true,
  body,
};
