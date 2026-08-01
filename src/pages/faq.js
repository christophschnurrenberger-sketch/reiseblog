'use strict';

const { pageHero, section, newsletterBlock, faq, toc, kicker } = require('../components');

/** Gruppierte Fragen. Jede Gruppe wird zu einem eigenen Akkordeon-Block. */
const GROUPS = [
  {
    id: 'einstieg',
    title: 'Einstieg und Voraussetzungen',
    items: [
      {
        q: 'Bin ich zu alt, um mit Golf anzufangen?',
        a: '<p>Nein. Golf ist eine der wenigen Sportarten, in denen späte Einsteiger systematisch aufholen: Die Bewegung ist gelenkschonend, das Handicap-System gleicht Unterschiede aus, und der Anteil der über 50-Jährigen in deutschen Clubs ist hoch. Entscheidend ist nicht das Alter, sondern die Beweglichkeit von Wirbelsäule und Hüfte.</p>',
      },
      {
        q: 'Muss ich sportlich sein?',
        a: '<p>Nein. Golf verlangt keine besondere Kraft oder Ausdauer – vier Stunden zügiges Gehen über sechs bis acht Kilometer sind die eigentliche körperliche Anforderung. Hilfreich sind Rumpfstabilität und Beweglichkeit in Schultern und Hüfte. Beides lässt sich mit zehn Minuten Dehnen täglich deutlich verbessern.</p>',
      },
      {
        q: 'Brauche ich die Platzreife?',
        a: '<p>Für reguläre 18-Loch-Plätze praktisch immer. Auf öffentlichen Anlagen und Kurzplätzen gelegentlich nicht. Selbst dort, wo es ohne ginge, ist sie sinnvoll: Der Kurs vermittelt Regeln und Etikette, ohne die du auf dem Platz permanent unsicher bist. Details unter <a href="/einstieg/platzreife.html">Platzreife</a>.</p>',
      },
      {
        q: 'Wie lange dauert es, bis ich auf den Platz darf?',
        a: '<p>Vier bis acht Wochen bei regelmäßigem Training – das ist die übliche Dauer der Platzreife-Ausbildung. Intensivkurse komprimieren das auf ein Wochenende, aber die Bewegung sitzt danach selten, und die ersten Runden werden entsprechend frustrierend.</p>',
      },
      {
        q: 'Kann ich Golf allein lernen?',
        a: '<p>Teilweise. Regeln, Etikette und Trainingsstruktur lassen sich gut selbst erarbeiten. Griff und Setup nicht: Dort entstehen laut Schwunganalysen die meisten Anfängerfehler, und man sieht sie bei sich selbst nicht. Zwei bis drei Einzelstunden im ersten Jahr sind die effizienteste Investition überhaupt.</p>',
      },
    ],
  },
  {
    id: 'kosten',
    title: 'Kosten und Mitgliedschaft',
    items: [
      {
        q: 'Was kostet das erste Golfjahr?',
        a: '<p>Realistisch 1.200 bis 1.800 Euro für Platzreife, günstige Mitgliedschaft, Grundausstattung und rund zwölf Runden. Sparsam geht es ab etwa 830 Euro, komfortabel werden es 5.000 Euro und mehr. Die vollständige Aufschlüsselung steht unter <a href="/einstieg/was-kostet-golf.html">Was Golf wirklich kostet</a>.</p>',
      },
      {
        q: 'Muss ich in einen Golfclub eintreten?',
        a: '<p>Für vorgabenwirksame Runden und damit für jede Handicap-Verbesserung ja – aber eine Fernmitgliedschaft ab etwa 60 bis 120 Euro im Jahr genügt. Eine Vollmitgliedschaft rechnet sich erst ab etwa 25 bis 30 Runden pro Jahr.</p>',
      },
      {
        q: 'Was kostet eine einzelne Runde?',
        a: '<p>Greenfees liegen in Deutschland typischerweise zwischen 40 und 90 Euro für 18 Löcher. Werktags, nachmittags oder auf neun Löchern zahlst du oft nur die Hälfte. In Ballungsräumen und Ferienregionen liegt es deutlich darüber.</p>',
      },
      {
        q: 'Wie kann ich beim Einstieg sparen?',
        a: '<p>Drei Hebel: Fernmitgliedschaft statt Vollmitgliedschaft (spart bis zu 1.300 Euro pro Jahr), gebrauchte Schläger statt neuer (spart 50 bis 70 Prozent) und Neun-Loch-Runden werktags statt achtzehn am Wochenende (spart 50 bis 70 Prozent Greenfee).</p>',
      },
    ],
  },
  {
    id: 'ausruestung',
    title: 'Ausrüstung',
    items: [
      {
        q: 'Was brauche ich als Allererstes?',
        a: '<p>Einen Golfhandschuh für 15 bis 25 Euro. Alles andere – Schläger, Bälle, Bag – ist in der Platzreife-Ausbildung meist gestellt. Kaufe eigene Schläger bewusst erst danach: Dann weißt du, wie du schwingst, und kannst Schaftflex und Länge passend wählen.</p>',
      },
      {
        q: 'Wie viele Schläger brauche ich?',
        a: '<p>Sieben bis acht. Ein Halbsatz aus Holz 5 oder Hybrid, Hybrid 5, Eisen 7, Eisen 9, Pitching Wedge, Sand Wedge und Putter deckt jede Anfängersituation ab. Die erlaubten 14 Schläger sind eine Obergrenze, keine Empfehlung.</p>',
      },
      {
        q: 'Brauche ich einen Driver?',
        a: '<p>In den ersten Monaten nicht. Er ist der schwierigste Schläger im Bag: längster Schaft, wenig Loft, Ball auf dem Tee. Mit einem Holz 5 kommst du als Anfänger im Schnitt weiter, weil du es zuverlässiger triffst.</p>',
      },
      {
        q: 'Lohnt sich ein Komplettset?',
        a: '<p>Für die ersten ein bis zwei Jahre ja, wenn Schaftflex und Länge passen. Zwei Lücken sind typisch: Das Sand Wedge fehlt oft, und der Set-Putter ist meist das schwächste Teil. Plane 100 bis 200 Euro für diese Nachkäufe ein.</p>',
      },
      {
        q: 'Welche Golfbälle für Anfänger?',
        a: '<p>Lakeballs in Qualität AAA oder günstige 2-Piece-Bälle mit niedriger Compression. Premium-Tourbälle bringen bei Handicap 54 bis 36 keinen Vorteil und verstärken sogar den Seitendrall – ein Slice fliegt mit Tourball weiter ins Aus.</p>',
      },
      {
        q: 'Lohnt sich ein Fitting?',
        a: '<p>Für Anfänger meist nicht, weil sich dein Schwung in den ersten zwölf Monaten stark verändert. Die Ausnahme: sehr große oder sehr kleine Körpergröße – dann passen Standardlängen objektiv nicht. Ansonsten lohnt sich ein Fitting eher ab Handicap 30.</p>',
      },
    ],
  },
  {
    id: 'handicap',
    title: 'Handicap und Wertung',
    items: [
      {
        q: 'Warum starte ich bei Handicap 54?',
        a: '<p>54,0 ist der höchstmögliche Handicap-Index im World Handicap System und entspricht drei Vorgabenschlägen pro Loch. Wer noch keine vorgabenwirksame Runde gespielt hat, bekommt diesen Startwert – das ist keine Bewertung, sondern ein Ausgangspunkt.</p>',
      },
      {
        q: 'Wie lange dauert es von 54 auf 36?',
        a: '<p>Mit zwei bis drei Einheiten pro Woche und mindestens einer gewerteten Runde pro Monat schaffen es die meisten in einer bis zwei Saisons. Der begrenzende Faktor ist fast nie die Technik, sondern die Anzahl vorgabenwirksamer Runden.</p>',
      },
      {
        q: 'Was bedeutet Handicap 36 konkret?',
        a: '<p>Zwei Vorgabenschläge pro Loch. Auf einem Par-72-Platz brauchst du also 108 Schläge, um nach Vorgabe zu spielen – im Stableford-System entspricht das 36 Punkten. Das sind sechs Schläge pro Loch im Durchschnitt.</p>',
      },
      {
        q: 'Können schlechte Runden mein Handicap ruinieren?',
        a: '<p>Nein. Für den Index zählen nur die besten acht deiner letzten zwanzig Runden – eine schwache Runde fällt schlicht aus der Wertung. Zusätzlich ist eine Verschlechterung auf 5,0 Schläge gegenüber deinem Tiefstwert der letzten zwölf Monate gedeckelt.</p>',
      },
      {
        q: 'Warum bewegt sich mein Handicap nicht?',
        a: '<p>Weil du vermutlich keine vorgabenwirksamen Runden spielst. Übungsrunden zählen nicht, egal wie gut sie waren. Melde regelmäßig registrierte Privatrunden an oder spiele Turniere – Details unter <a href="/platz/vorgabenwirksame-runden.html">Vorgabenwirksame Runden &amp; EDS</a>.</p>',
      },
    ],
  },
  {
    id: 'spiel',
    title: 'Auf dem Platz',
    items: [
      {
        q: 'Wie viele Schläge braucht man als Anfänger?',
        a: '<p>Auf der ersten 18-Loch-Runde sind 120 bis 140 Schläge normal. Handicap 54 entspricht rechnerisch 126 Schlägen auf einem Par-72-Platz. Wer darunter bleibt, hat gut gespielt.</p>',
      },
      {
        q: 'Störe ich als Anfänger die anderen?',
        a: '<p>Nein – solange du zügig spielst, den Platz pflegst und niemanden gefährdest. Erfahrene Golfer haben mit hohen Handicaps kein Problem. Was stört, ist Rücksichtslosigkeit, nicht mangelndes Können.</p>',
      },
      {
        q: 'Was ziehe ich an?',
        a: '<p>Polo mit Kragen, Stoffhose oder knielange Bermuda, Golfschuhe. Keine Jeans, keine T-Shirts, keine Turnschuhe. Eine vollständige Grundausstattung gibt es für unter 150 Euro – Details unter <a href="/ausruestung/kleidung-dresscode.html">Kleidung &amp; Dresscode</a>.</p>',
      },
      {
        q: 'Wie lange dauert eine Runde?',
        a: '<p>Etwa vier bis viereinhalb Stunden für 18 Löcher, zwei Stunden für neun. Als Anfänger solltest du neun Löcher spielen: Nach etwa zwölf Löchern lassen bei den meisten Einsteigern Konzentration und Technik deutlich nach.</p>',
      },
      {
        q: 'Was mache ich, wenn ich einen Ball verliere?',
        a: '<p>Du hast drei Minuten Suchzeit. Ahnst du schon beim Schlag, dass der Ball weg sein könnte, kündige laut einen provisorischen Ball an und spiele ihn sofort – das spart erheblich Zeit.</p>',
      },
      {
        q: 'Darf ich allein spielen?',
        a: '<p>Auf den meisten Anlagen ja, oft aber mit eingeschränktem Vorrang: Einzelspieler müssen größere Gruppen durchspielen lassen. Für vorgabenwirksame Runden brauchst du ohnehin einen Zähler, also mindestens eine zweite Person.</p>',
      },
    ],
  },
  {
    id: 'training',
    title: 'Training und Fortschritt',
    items: [
      {
        q: 'Was soll ich zuerst trainieren?',
        a: '<p>Putten, dann Chippen, dann Eisen 7 – in dieser Reihenfolge. Rund 65 Prozent aller Schläge fallen innerhalb von 100 Metern, und die größten Verluste entstehen durch 3-Putts und missglückte Chips. Der Driver kommt zuletzt.</p>',
      },
      {
        q: 'Wie oft muss ich trainieren?',
        a: '<p>Zwei Trainingseinheiten und eine Runde pro Woche sind ideal. Wichtiger als die Häufigkeit ist die Regelmäßigkeit: Zweimal 45 Minuten schlagen eine Vier-Stunden-Session am Wochenende deutlich.</p>',
      },
      {
        q: 'Warum slice ich ständig?',
        a: '<p>Meist wegen des Griffs: Liegt die Führungshand zu weit unter dem Schläger, lässt sich die Schlagfläche im Treffmoment kaum schließen. Dreh sie so weit, dass du zwei bis drei Knöchel siehst. Zweithäufigste Ursache ist ein Abschwung, der mit den Armen statt mit dem Gewicht beginnt.</p>',
      },
      {
        q: 'Kann ich zu Hause trainieren?',
        a: '<p>Ja, und zwar genau die Bereiche mit dem größten Effekt: Putten funktioniert im Flur, Chippen mit Schaumstoffbällen im Wohnzimmer, Griff und Setup vor dem Spiegel. Eine Puttingmatte für 25 bis 90 Euro ist die wirksamste Anschaffung fürs Heimtraining.</p>',
      },
      {
        q: 'Wie finde ich Mitspieler?',
        a: '<p>Über Anfängerturniere und Scrambles im Club, über den Clubaushang, über die Startzeitenbuchung als Einzelspieler (du wirst dann einem Flight zugeteilt) oder über den Platzreife-Kurs – die Gruppe dort ist der naheliegendste Ausgangspunkt.</p>',
      },
    ],
  },
];

const blocks = GROUPS.map((group) => {
  const built = faq(group.items, { title: group.title });
  return { id: group.id, html: built.html, jsonLd: built.jsonLd };
});

/** Alle Fragen in einem einzigen FAQPage-Objekt zusammenfassen. */
const combinedJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: blocks.flatMap((b) => b.jsonLd.mainEntity),
};

const body = `
${pageHero({
  kicker: 'Service',
  title: 'Häufige Fragen',
  lead: `${GROUPS.reduce((sum, g) => sum + g.items.length, 0)} Antworten auf die Fragen, die Golfanfängern am häufigsten begegnen – von „Bin ich zu alt?“ bis „Warum bewegt sich mein Handicap nicht?“.`,
  meta: [
    { icon: 'book', text: `${GROUPS.reduce((sum, g) => sum + g.items.length, 0)} Fragen` },
    { icon: 'users', text: '6 Themenbereiche' },
  ],
  tone: 'soft',
})}

${section(
  `<div class="prose" style="max-width:none">
    ${toc(GROUPS.map((g) => ({ label: g.title, id: g.id })), 'Themenbereiche')}
    ${blocks
      .map(
        (b) => `<div id="${b.id}" style="margin-top:2.75rem;scroll-margin-top:calc(var(--header-h) + 20px)">${b.html}</div>`
      )
      .join('')}
  </div>`,
  { tone: 'plain' }
)}

${section(
  `<div class="prose" style="max-width:none">
    ${kicker('Nichts gefunden?')}
    <h2 style="margin-top:0">Deine Frage ist nicht dabei?</h2>
    <p>
      Schreib sie uns – die häufigsten Einsendungen landen hier auf der Seite und im Newsletter.
      Die Kontaktadresse steht im <a href="/impressum.html">Impressum</a>.
    </p>
  </div>`,
  { tone: 'soft' }
)}

${section(newsletterBlock({ variant: 'wide' }), { tone: 'plain' })}
`;

module.exports = {
  href: '/faq.html',
  title: 'Häufige Fragen',
  navLabel: 'Häufige Fragen',
  breadcrumb: 'Häufige Fragen',
  metaTitle: 'Golf für Anfänger: Häufige Fragen und Antworten | Fairway54',
  description:
    'Die häufigsten Fragen von Golfanfängern beantwortet: Einstieg, Kosten, Mitgliedschaft, Ausrüstung, Handicap 54, Verhalten auf dem Platz und Training – kompakt und ohne Fachchinesisch.',
  updated: '2026-07-31',
  jsonLd: [combinedJsonLd],
  body,
};
