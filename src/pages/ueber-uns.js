'use strict';

const article = require('./_article');
const { h2, callout, checklist, doDont, stats, cards } = require('../components');

const content = `
<p class="lead-p">
  Fairway54 ist aus einer Beobachtung entstanden: Für Golfanfänger in Deutschland gibt es entweder
  Clubwebsites, die Vorwissen voraussetzen, oder Shops, die etwas verkaufen wollen. Was fehlt, ist eine
  Stelle, die den Einstieg von Anfang bis Ende erklärt – inklusive der Kosten, der ungeschriebenen
  Regeln und der Frage, was man ausdrücklich <em>nicht</em> kaufen sollte.
</p>

${stats([
  { value: '54–36', label: 'Zielgruppe', note: 'Ausschließlich Handicap 54 bis 36 – dafür konsequent.' },
  { value: '34', label: 'Artikel', note: 'Vom ersten Schlag bis zur vorgabenwirksamen Runde.' },
  { value: '2', label: 'Rechner', note: 'Kostenlos, ohne Anmeldung, ohne Datenübertragung.' },
])}

${h2('Wofür diese Seite steht', 'haltung')}
${cards(
  [
    {
      icon: 'target',
      title: 'Eine Zielgruppe, konsequent',
      text: 'Alles hier ist für Handicap 54 bis 36 geschrieben. Kein Artikel erklärt, wie du deinen Draw formst oder ob ein Blade-Eisen besser aussieht – das ist für dich in den ersten zwei Jahren irrelevant.',
    },
    {
      icon: 'wallet',
      title: 'Kosten offen benennen',
      text: 'Golf gilt als teuer, und die Branche redet ungern darüber. Wir legen die Zahlen offen: was das erste Jahr kostet, wo man spart und wo Sparen falsch ist.',
    },
    {
      icon: 'shield',
      title: 'Auch mal abraten',
      text: 'Die ehrlichste Empfehlung lautet bei Golfanfängern überraschend oft: Kauf das nicht. Diese Empfehlung geben wir, obwohl sie uns Provision kostet.',
    },
  ],
  { columns: 3 }
)}

${h2('Wie wir Empfehlungen aussprechen', 'empfehlungen')}
<p>
  Diese Seite finanziert sich über Partnerlinks. Das schafft einen Interessenkonflikt, den wir nicht
  wegdiskutieren, sondern durch feste Regeln begrenzen:
</p>
${doDont({
  doTitle: 'Unsere Regeln',
  doItems: [
    '<strong>Kategorien statt Artikelnummern.</strong> Wir empfehlen Spezifikationen – Schaftflex, Loft, Bounce, Preisrahmen. Die gelten jahrelang, während einzelne Modelle jede Saison wechseln.',
    '<strong>Nachteile stehen dabei.</strong> Jede Empfehlungsbox hat einen Abschnitt „Das solltest du wissen“. Wenn dort nichts stünde, wäre die Empfehlung unvollständig.',
    '<strong>Kennzeichnung überall.</strong> Sternchen am Link, Hinweis über jedem Empfehlungsblock, Disclosure im Footer, eigene Seite mit den Details.',
    '<strong>Provisionshöhe spielt keine Rolle</strong> für die Frage, was empfohlen wird.',
  ],
  dontTitle: 'Was wir nicht tun',
  dontItems: [
    '<strong>Keine erfundenen Testberichte.</strong> Nirgends auf dieser Seite steht, dass wir ein Produkt getestet hätten. Wir schreiben über Auswahlkriterien, nicht über Testsiege.',
    '<strong>Keine Tagespreise als Fakten.</strong> Preise ändern sich – wir nennen Rahmen und verweisen für den aktuellen Stand auf den Shop.',
    '<strong>Keine künstliche Dringlichkeit.</strong> Keine Countdowns, keine „nur noch heute“-Rabatte.',
    '<strong>Keine Empfehlung ohne Begründung.</strong> Wenn wir nicht erklären können, warum etwas passt, steht es nicht drin.',
  ],
})}
${callout(
  'Der Interessenkonflikt, offen benannt',
  '<p>Wir verdienen Geld, wenn du etwas kaufst. Das ist ein Grund, unseren Empfehlungen nicht blind zu vertrauen – bei keiner Website, die so finanziert ist. Was du prüfen kannst: Steht bei jeder Empfehlung dabei, wann sie <em>nicht</em> passt? Wird irgendwo behauptet, etwas sei getestet worden? Werden Preise als feste Zahlen ausgegeben? Bei dieser Seite lautet die Antwort jeweils: ja, nein, nein.</p>',
  'info'
)}

${h2('Woher die Informationen stammen', 'quellen')}
${checklist([
  '<strong>Regelwerk und Handicap-System:</strong> die offiziellen Vorgaben des Deutschen Golf Verbands zum World Handicap System und zu den Golfregeln.',
  '<strong>Kosten:</strong> öffentlich einsehbare Beitrags- und Greenfee-Übersichten deutscher Anlagen sowie Angebote von Fernmitgliedschaftsanbietern.',
  '<strong>Ausrüstung:</strong> Herstellerangaben zu Spezifikationen, Marktpreise aus dem Fachhandel, verbreitete Empfehlungen von Golflehrern.',
  '<strong>Schlagstatistiken:</strong> veröffentlichte Auswertungen zur Schlagverteilung von Hochhandicappern.',
])}
${callout(
  'Was das heißt – und was nicht',
  '<p>Die Angaben auf dieser Seite sind sorgfältig recherchiert, aber sie sind <strong>keine Rechtsauskunft und keine offizielle Verbandsinformation</strong>. Bei Regelfragen im Turnier gilt das Regelwerk des DGV, bei Handicap-Fragen die Berechnung deines Clubs. Preise und Konditionen ändern sich laufend – maßgeblich ist immer die Angabe des jeweiligen Anbieters.</p>',
  'warn'
)}

${h2('Wie diese Seite gebaut ist', 'technik')}
<p>
  Ein Detail, das die meisten Besucher nicht interessiert und einige sehr: Fairway54 ist eine rein
  statische Website ohne Framework, ohne externe Schriften und ohne CDN-Aufrufe. Konkret bedeutet das:
</p>
${checklist([
  '<strong>Keine Tracking-Skripte von Drittanbietern</strong> auf den Inhaltsseiten.',
  '<strong>Keine externen Requests</strong> – Schriften sind Systemschriften, Icons sind inline eingebettetes SVG.',
  '<strong>Die beiden Rechner laufen vollständig im Browser.</strong> Es werden keine Eingaben übertragen und nichts gespeichert.',
  '<strong>Jede Seite unter 60 kB</strong> – lädt auch mit schlechtem Empfang auf dem Parkplatz vor der Runde.',
])}

${h2('Kontakt und Korrekturen', 'kontakt')}
<p>
  Wenn dir ein Fehler auffällt – eine veraltete Zahl, eine falsche Regelauslegung, ein toter Link –,
  schreib uns. Korrekturen werden zeitnah eingearbeitet. Die Kontaktdaten stehen im
  <a href="/impressum.html">Impressum</a>. Fragen, die häufiger kommen, landen in den
  <a href="/faq.html">häufigen Fragen</a> und im Newsletter.
</p>
`;

module.exports = article({
  href: '/ueber-uns.html',
  kicker: 'Service · Transparenz',
  title: 'Über Fairway54',
  metaTitle: 'Über Fairway54: Wer hinter dem Golf-Einstiegsguide steckt | Fairway54',
  description:
    'Wofür Fairway54 steht: ein Einstiegsguide ausschließlich für Handicap 54 bis 36, offen benannte Kosten, klare Regeln für Produktempfehlungen und volle Transparenz über die Finanzierung durch Partnerlinks.',
  lead:
    'Wer hinter der Seite steckt, wie Empfehlungen zustande kommen – und wo der Interessenkonflikt liegt, den eine über Partnerlinks finanzierte Seite nun einmal hat.',
  meta: [
    { icon: 'clock', text: '5 Minuten Lesezeit' },
    { icon: 'shield', text: 'Transparenz zur Finanzierung' },
  ],
  toc: [
    { label: 'Wofür diese Seite steht', id: 'haltung' },
    { label: 'Wie wir Empfehlungen aussprechen', id: 'empfehlungen' },
    { label: 'Woher die Informationen stammen', id: 'quellen' },
    { label: 'Wie diese Seite gebaut ist', id: 'technik' },
    { label: 'Kontakt und Korrekturen', id: 'kontakt' },
  ],
  content,
  related: [
    { href: '/affiliate-hinweis.html', label: 'Affiliate-Hinweis im Detail' },
    { href: '/datenschutz.html', label: 'Datenschutzerklärung' },
    { href: '/faq.html', label: 'Häufige Fragen' },
  ],
});
