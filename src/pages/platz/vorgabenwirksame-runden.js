'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont } = require('../../components');

const content = `
<p class="lead-p">
  Hier liegt der häufigste Grund, warum Golfanfänger monatelang besser werden und trotzdem bei
  Handicap 54 stehen bleiben: Sie spielen keine vorgabenwirksamen Runden. Der Handicap-Index bewegt
  sich ausschließlich über gewertete Runden – Übungsrunden zählen nicht, egal wie gut sie waren.
</p>

${callout(
  'Die Kernaussage',
  '<p>Warte nicht, bis du „gut genug“ bist. Da im World Handicap System nur die <strong>besten acht von zwanzig</strong> Runden zählen, können dir schwache Runden praktisch nicht schaden. Melde die Runde an – das Risiko ist strukturell klein, der Nutzen groß.</p>',
  'tip'
)}

${h2('Was eine Runde vorgabenwirksam macht', 'voraussetzungen')}
${checklist([
  '<strong>Anmeldung vor dem Start.</strong> Nicht während der Runde, nicht danach. Wer erst nach dem neunten Loch merkt, dass es gut läuft, kann die Runde nicht mehr werten lassen.',
  '<strong>Ein Zähler.</strong> Eine andere Person mit Handicap führt deine Karte und zeichnet sie gegen.',
  '<strong>Gültige Zählweise:</strong> Einzel-Zählspiel, Stableford, Maximum Score oder das seltene Par-/Bogey-Wettspiel.',
  '<strong>Gemessener Platz</strong> mit Course Rating und Slope für den gespielten Abschlag.',
  '<strong>Mitgliedschaft und DGV-Ausweis</strong> – ohne sie gibt es keine Handicap-Führung.',
  '<strong>Mindestens 9 Löcher</strong> vollständig gespielt.',
])}

${h2('Die zwei Wege zu einer gewerteten Runde', 'wege')}
${table({
  head: ['', 'Turnier', 'Registrierte Privatrunde (EDS)'],
  rows: [
    ['Organisation', 'Vom Club ausgeschrieben', 'Du meldest selbst an'],
    ['Anmeldung', 'Startliste, meist Tage vorher', 'Am Spieltag vor dem Start'],
    ['Kosten', '15–40 € Startgeld', 'Meist kostenlos, nur Greenfee'],
    ['Zähler', 'Wird zugelost', 'Musst du selbst mitbringen'],
    ['Atmosphäre', 'Etwas formeller', 'Wie eine normale Runde'],
    ['Für Anfänger', 'Gute Struktur, weniger Aufwand', '<strong>Flexibler, weniger Hemmschwelle</strong>'],
  ],
})}

${h3('Die registrierte Privatrunde im Detail', 'eds')}
<p>
  Früher hieß sie EDS (Extra Day Score), heute meist „registrierte Privatrunde“ oder „vorgabenwirksame
  Privatrunde“. Der Ablauf ist unkompliziert:
</p>
${steps([
  {
    title: 'Vor dem Start im Sekretariat anmelden',
    meta: 'Zwingend erforderlich',
    text: 'Sag, dass du eine vorgabenwirksame Privatrunde spielen möchtest. Du bekommst eine registrierte Scorekarte oder meldest die Runde über die App bzw. das Terminal an. Ohne diese Anmeldung zählt die Runde nicht – auch nicht rückwirkend.',
  },
  {
    title: 'Zähler organisieren',
    meta: 'Vorher klären',
    text: 'Ein Mitspieler mit Handicap, der deine Schläge notiert. Du zählst im Gegenzug für ihn. Das lässt sich meist unkompliziert am ersten Abschlag klären – frag einfach.',
  },
  {
    title: 'Normale Runde spielen',
    meta: 'Mit einem Unterschied',
    text: 'Es gelten die vollen Golfregeln: kein Ball besser legen, keine Mulligans, jeder Schlag zählt. Bei Stableford hebst du auf, sobald kein Punkt mehr möglich ist – das ist ausdrücklich erlaubt.',
  },
  {
    title: 'Karte unterschreiben und abgeben',
    meta: 'Direkt nach der Runde',
    text: 'Du und dein Zähler unterschreiben beide. Abgabe im Sekretariat oder Eingabe über das Terminal. Eine nicht unterschriebene Karte ist ungültig.',
  },
])}
${callout(
  'Wie viele registrierte Privatrunden sind erlaubt?',
  '<p>Im World Handicap System gibt es <strong>keine feste Obergrenze</strong> mehr – anders als im alten System, das EDS-Runden je nach Handicap-Klasse begrenzte. Einzelne Clubs können abweichende Regelungen haben. Frag im Sekretariat, wie es bei euch gehandhabt wird.</p>',
  'info'
)}

${h2('Was mit deinem Handicap passiert', 'auswirkung')}
${steps([
  {
    title: 'Aus deiner Runde wird ein Score Differential',
    text: 'Das System rechnet dein Ergebnis platzunabhängig um: (113 ÷ Slope) × (adjustierte Schläge − Course Rating). Damit wird eine Runde auf einem schweren Platz genauso vergleichbar wie eine auf einem leichten.',
  },
  {
    title: 'Nettodoppelbogey als Deckel',
    text: 'Für die Berechnung wird jedes Lochergebnis auf maximal Par + 2 + Vorgabenschläge begrenzt. Ein Loch mit 14 Schlägen wird also entschärft, bevor es in die Rechnung eingeht.',
  },
  {
    title: 'Die besten acht von zwanzig bilden den Index',
    text: 'Sobald du zwanzig gewertete Runden hast, wird der Durchschnitt der besten acht Score Differentials zu deinem Handicap-Index. Mit weniger Runden greifen Übergangsregeln, die anfangs großzügiger sind.',
  },
  {
    title: 'Sicherungsmechanismen',
    text: 'Eine Verschlechterung ist auf 5,0 Schläge gegenüber deinem Tiefstwert der letzten zwölf Monate gedeckelt. Außergewöhnlich gute Runden lösen umgekehrt eine zusätzliche Reduzierung aus.',
  },
])}
${table({
  head: ['Anzahl gewerteter Runden', 'Wie der Index gebildet wird'],
  rows: [
    ['1–2', 'Beste Runde minus Abschlag (Übergangsregel)'],
    ['3–5', 'Beste Runde, teils mit Anpassung'],
    ['6–8', 'Durchschnitt der besten zwei bis drei'],
    ['9–19', 'Durchschnitt der besten drei bis sieben'],
    ['ab 20', 'Durchschnitt der besten acht'],
  ],
  note: 'Die Übergangsregeln sind der Grund, warum sich das Handicap am Anfang schnell bewegt und ab etwa Handicap 30 spürbar zäher wird. Das ist normal und kein Zeichen von Stagnation.',
})}

${h2('Die häufigsten Denkfehler', 'denkfehler')}
${doDont({
  doTitle: 'So kommt dein Handicap in Bewegung',
  doItems: [
    'Mindestens eine gewertete Runde pro Monat einplanen – als festen Termin.',
    'Auch bei schlechtem Formgefühl anmelden. Schwache Runden fallen aus der Wertung.',
    'Neun-Loch-Runden nutzen: Sie sind ebenfalls vorgabenwirksam und deutlich schneller.',
    'Feste Spielpartner suchen, die gegenseitig zählen.',
    'Clubturniere für Anfänger mitspielen – dort ist alles organisiert.',
  ],
  dontTitle: 'Das hält dich bei Handicap 54',
  dontItems: [
    '<strong>Warten, bis man „gut genug“ ist.</strong> Der mit Abstand häufigste Fehler.',
    'Erst während der Runde anmelden wollen – geht nicht.',
    'Nur Übungsrunden spielen und sich über den stehenden Index wundern.',
    'Aus Angst vor einem schlechten Ergebnis nicht antreten.',
    'Ohne Zähler spielen und die Karte hinterher abgeben wollen.',
  ],
})}
${callout(
  'Die Rechnung, die alles erklärt',
  '<p>Angenommen, du spielst zwölf gewertete Runden pro Jahr. Davon sind vielleicht vier richtig gut. Genau diese vier bestimmen deinen Index – die anderen acht sind für die Berechnung praktisch irrelevant. Wer aus Angst vor schlechten Runden nur sechsmal antritt, hat statistisch nur zwei gute Runden im Topf. <strong>Mehr Runden bedeuten mehr gute Runden bedeuten ein besseres Handicap.</strong></p>',
  'money'
)}

${h2('Neun-Loch-Runden', 'neun-loch')}
<p>
  Neun-Loch-Runden sind vollwertig vorgabenwirksam und für Anfänger oft die bessere Wahl:
</p>
${checklist([
  'Die Hälfte deines Course Handicaps wird angesetzt (kaufmännisch gerundet).',
  '18 Stableford-Punkte entsprechen dem Spiel nach Vorgabe.',
  'Zwei Neuner werden im System zu einer 18-Loch-Wertung zusammengefasst oder einzeln gewertet, je nach Verbandsregelung.',
  'Deutlich günstiger und passt besser zur Konzentrationsspanne von Einsteigern.',
  'Nach etwa zwölf Löchern lassen bei den meisten Anfängern Technik und Fokus nach – neun Löcher liefern also oft die aussagekräftigere Runde.',
])}
`;

module.exports = article({
  href: '/platz/vorgabenwirksame-runden.html',
  kicker: 'Auf dem Platz · Handicap',
  title: 'Vorgabenwirksame Runden und EDS',
  metaTitle: 'Vorgabenwirksame Runde & EDS: So senkst du dein Handicap | Fairway54',
  description:
    'Vorgabenwirksame Runden erklärt: Voraussetzungen, Turnier oder registrierte Privatrunde (EDS), der Ablauf Schritt für Schritt, wie das WHS deinen Index berechnet und die häufigsten Denkfehler.',
  lead:
    'Dein Handicap sinkt nur über gewertete Runden. Hier steht, wie du sie anmeldest, was dabei gilt – und warum Warten der teuerste Fehler ist.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'trend', text: 'Voraussetzung fürs Handicap' },
  ],
  toc: [
    { label: 'Was eine Runde vorgabenwirksam macht', id: 'voraussetzungen' },
    { label: 'Turnier oder Privatrunde', id: 'wege' },
    { label: 'Was mit deinem Handicap passiert', id: 'auswirkung' },
    { label: 'Die häufigsten Denkfehler', id: 'denkfehler' },
    { label: 'Neun-Loch-Runden', id: 'neun-loch' },
  ],
  content,
  faq: [
    {
      q: 'Was ist eine vorgabenwirksame Runde?',
      a: '<p>Eine Runde, die in dein Handicap einfließt. Sie muss vor dem Start angemeldet sein, von einem Zähler begleitet werden, auf einem gemessenen Platz stattfinden und in einer zulässigen Zählweise gespielt werden – Einzel-Zählspiel, Stableford oder Maximum Score.</p>',
    },
    {
      q: 'Was ist EDS?',
      a: '<p>Extra Day Score, heute meist „registrierte Privatrunde“ genannt: eine vorgabenwirksame Runde außerhalb eines Turniers. Du meldest sie vor dem Start im Sekretariat oder über die App an, spielst mit einem Zähler und gibst die unterschriebene Karte danach ab.</p>',
    },
    {
      q: 'Kann eine schlechte Runde mein Handicap verschlechtern?',
      a: '<p>Kaum. Für den Index zählen nur die besten acht deiner letzten zwanzig Runden – eine schwache Runde fällt schlicht aus der Wertung. Zusätzlich ist eine Verschlechterung auf 5,0 Schläge gegenüber deinem Tiefstwert der letzten zwölf Monate gedeckelt.</p>',
    },
    {
      q: 'Wie viele Runden brauche ich für ein aussagekräftiges Handicap?',
      a: '<p>Zwanzig gewertete Runden für die volle Berechnung aus den besten acht. Bis dahin greifen Übergangsregeln, die mit wenigen Runden großzügiger rechnen – deshalb bewegt sich das Handicap am Anfang schnell und wird ab etwa Handicap 30 zäher.</p>',
    },
    {
      q: 'Zählen Neun-Loch-Runden?',
      a: '<p>Ja, vollwertig. Es wird die Hälfte deines Course Handicaps angesetzt, und 18 Stableford-Punkte entsprechen dem Spiel nach Vorgabe. Für Anfänger sind neun Löcher oft die bessere Wahl: günstiger, schneller und näher an der realistischen Konzentrationsspanne.</p>',
    },
  ],
  related: [
    { href: '/einstieg/handicap-verstehen.html', label: 'Handicap 54 & WHS verstehen' },
    { href: '/platz/zaehlweisen-stableford.html', label: 'Zählweisen & Stableford' },
    { href: '/einstieg/mitgliedschaft.html', label: 'Club, Fernmitgliedschaft oder Greenfee?' },
    { href: '/tools/stableford-rechner.html', label: 'Stableford- & Handicap-Rechner' },
  ],
});
