'use strict';

const article = require('../_article');
const { h2, callout, esc } = require('../../components');

/**
 * Begriffe alphabetisch. Wird unten automatisch nach Anfangsbuchstaben
 * gruppiert und mit Sprungnavigation versehen.
 */
const TERMS = [
  ['Abschlag', 'Sowohl der Bereich, von dem aus ein Loch begonnen wird (Tee-Box), als auch der erste Schlag selbst. Die farbigen Markierungen kennzeichnen unterschiedliche Längen: Rot und Gelb sind die vorderen, Weiß und Schwarz die hinteren Abschläge.'],
  ['Albatros', 'Drei Schläge unter Par auf einem Loch. Seltener als ein Hole-in-One und in einem Golferleben meist nie erlebt.'],
  ['Ansprechen', 'Die Position unmittelbar vor dem Schlag: Stand, Griff, Ballposition und Ausrichtung. Der englische Begriff ist „Address“.'],
  ['Approach', 'Der Annäherungsschlag zum Grün, unabhängig von der Entfernung.'],
  ['Aus (Out of Bounds)', 'Der Bereich außerhalb des Platzes, markiert durch weiße Pfähle oder Linien. Ein Ball im Aus kostet einen Strafschlag, und der Schlag muss vom ursprünglichen Ort wiederholt werden – zusammen also zwei Schläge Verlust.'],
  ['Backspin', 'Rückwärtsdrall des Balls. Er lässt den Ball höher fliegen und beim Aufkommen schneller stoppen. Für Anfänger kaum kontrollierbar und auch nicht nötig.'],
  ['Bag', 'Die Golftasche. Unterschieden werden Standbag (mit ausklappbaren Füßen, zum Tragen), Cartbag (für Trolley oder Cart) und Pencilbag (minimalistisch, für die Range).'],
  ['Ballmarker', 'Eine flache Münze oder Marke, mit der die Position des Balls auf dem Grün markiert wird, bevor man ihn aufnimmt.'],
  ['Birdie', 'Ein Schlag unter Par auf einem Loch. Auf einem Par 4 also drei Schläge.'],
  ['Blind Hole', 'Ein Loch, bei dem das Ziel vom Abschlag aus nicht sichtbar ist.'],
  ['Bogey', 'Ein Schlag über Par. Doppelbogey sind zwei, Triple Bogey drei Schläge über Par. Für Handicap 36 ist Doppelbogey auf jedem Loch genau das Ziel.'],
  ['Break', 'Die seitliche Krümmung, die ein Putt durch das Gefälle des Grüns nimmt.'],
  ['Brutto', 'Das Ergebnis ohne Berücksichtigung des Handicaps – die tatsächlich gespielten Schläge.'],
  ['Bunker', 'Ein mit Sand gefülltes Hindernis. Der Schläger darf den Sand vor dem Schlag nicht berühren. Nach dem Schlag wird geharkt.'],
  ['Caddie', 'Eine Person, die Schläger trägt und berät. Im Amateurgolf in Deutschland selten.'],
  ['Carry', 'Die reine Flugweite eines Schlags, ohne Rollstrecke.'],
  ['Cart', 'Das Golfauto (E-Cart). Auf manchen Anlagen nur mit ärztlichem Attest oder gegen Gebühr nutzbar.'],
  ['Chip', 'Ein kurzer, flacher Schlag aus Grünnähe, bei dem der Ball wenig fliegt und viel rollt. Der wichtigste Schlag für Hochhandicapper.'],
  ['Course Handicap', 'Die Anzahl der Vorgabenschläge auf einem konkreten Platz von einem konkreten Abschlag. Berechnet aus dem Handicap-Index, dem Slope und dem Course Rating.'],
  ['Course Rating (CR)', 'Die Schlagzahl, die ein Scratch-Spieler auf diesem Platz im Schnitt benötigen würde. Maß für die absolute Schwierigkeit.'],
  ['Divot', 'Das beim Schlag herausgeschlagene Rasenstück – und auch das entstandene Loch. Divots werden zurückgelegt oder mit Sandgemisch gefüllt.'],
  ['Dogleg', 'Ein Loch, dessen Spielbahn nach links oder rechts abknickt.'],
  ['Draw', 'Ein kontrollierter Flug, der beim Rechtshänder leicht nach links kurvt. Der unkontrollierte Bruder heißt Hook.'],
  ['Driver', 'Der längste Schläger mit dem größten Kopf und dem kleinsten Loft. Am schwersten zu treffen – für Anfänger oft der Schläger, den man am besten zuletzt lernt.'],
  ['Driving Range', 'Die Übungsanlage für lange Schläge.'],
  ['Eagle', 'Zwei Schläge unter Par auf einem Loch.'],
  ['EDS / Registrierte Privatrunde', 'Eine vorgabenwirksame Runde außerhalb eines Turniers. Muss vor dem Start angemeldet werden und braucht einen Zähler.'],
  ['Eisen', 'Schläger mit flachem Kopf, nummeriert von 3 bis 9 plus Wedges. Je höher die Zahl, desto kürzer und höher der Schlag.'],
  ['Etikette', 'Die Verhaltensregeln auf dem Platz: Sicherheit, Spieltempo, Platzpflege, Rücksicht. Kein Beiwerk, sondern Kern des Spiels.'],
  ['Fade', 'Ein kontrollierter Flug, der beim Rechtshänder leicht nach rechts kurvt. Die unkontrollierte Variante heißt Slice.'],
  ['Fairway', 'Die kurz gemähte Spielbahn zwischen Abschlag und Grün.'],
  ['Fitting', 'Die individuelle Anpassung von Schlägern an Körpermaße und Schwung: Länge, Lie-Winkel, Schaftflex, Griffstärke.'],
  ['Flight', 'Die Spielergruppe, meist zwei bis vier Personen.'],
  ['Fore!', 'Der Warnruf, wenn ein Ball auf andere Personen zufliegt. Laut, sofort und ohne Zögern rufen.'],
  ['Fringe', 'Der schmale Übergangsbereich zwischen Grün und Fairway, etwas höher gemäht als das Grün.'],
  ['Gap Wedge', 'Ein Wedge mit etwa 50 bis 52 Grad Loft, das die Lücke zwischen Pitching und Sand Wedge schließt.'],
  ['Greenfee', 'Die Gebühr für das Spielen als Gast auf einer Anlage.'],
  ['Grün (Green)', 'Die sehr kurz gemähte Fläche rund um das Loch.'],
  ['Griff', 'Sowohl die Art, wie die Hände den Schläger halten, als auch das Gummiteil am Schlägerende. Beide Bedeutungen sind für Anfänger wichtig: Der Handgriff verursacht die meisten Fehler, das Gummiteil verschleißt und gehört alle ein bis zwei Jahre erneuert.'],
  ['Grün lesen', 'Das Einschätzen von Gefälle und Geschwindigkeit vor dem Putt.'],
  ['Handicap-Index', 'Die platzunabhängige Kennzahl deines Spielpotenzials, geführt vom Verband. Startwert für Anfänger ist 54,0.'],
  ['Hole-in-One', 'Der Ball landet mit dem Abschlag direkt im Loch. Traditionell gibt der Spieler danach einen aus.'],
  ['Honour', 'Das Recht, zuerst abzuschlagen – steht der Gruppe bzw. dem Spieler mit dem besten Ergebnis am Vorloch zu. Beim Ready Golf spielt, wer bereit ist.'],
  ['Hook', 'Ein stark nach links kurvender Fehlschlag beim Rechtshänder.'],
  ['Hybrid (Rescue)', 'Eine Mischung aus Holz und Eisen. Ersetzt die schwer spielbaren langen Eisen und ist für Anfänger deutlich leichter zu treffen.'],
  ['Holz', 'Schläger mit voluminösem Kopf für lange Schläge, heute aus Metall. Holz 3 und Holz 5 sind die gängigen Fairwayhölzer.'],
  ['Lag Putt', 'Ein langer Putt, bei dem es nicht ums Lochen geht, sondern darum, nah genug für den nächsten Putt zu liegen.'],
  ['Lakeball', 'Ein aus Wasserhindernissen geborgener und aufbereiteter Ball. Für Anfänger die vernünftigste Ballwahl.'],
  ['Lie', 'Die Lage des Balls im Gelände. Auch: der Lie-Winkel des Schlägers zwischen Schaft und Sohle.'],
  ['Loft', 'Der Neigungswinkel der Schlagfläche. Mehr Loft bedeutet höheren, kürzeren Flug.'],
  ['Loose Impediment', 'Loser Naturstoff wie Blätter, Steine oder Zweige. Darf straflos entfernt werden.'],
  ['Marshal', 'Die Person, die auf dem Platz das Spieltempo überwacht und Startzeiten kontrolliert.'],
  ['Matchplay', 'Lochwettspiel: Es zählt, wer das einzelne Loch gewinnt, nicht die Gesamtzahl der Schläge.'],
  ['Maximum Score', 'Eine Zählweise mit festgelegtem Höchstergebnis pro Loch. Für Anfängerturniere ideal, weil ein Katastrophenloch die Runde nicht ruiniert.'],
  ['Mulligan', 'Ein Wiederholungsschlag ohne Strafe – ein Freundschaftsdienst unter Freizeitspielern, regelwidrig und in gewerteten Runden nicht zulässig.'],
  ['Netto', 'Das Ergebnis nach Abzug der Vorgabenschläge.'],
  ['Nettodoppelbogey', 'Das maximale Lochergebnis für die Handicap-Berechnung: Par plus zwei plus erhaltene Vorgabenschläge.'],
  ['Par', 'Die für ein Loch vorgesehene Schlagzahl: Par 3, Par 4 oder Par 5. Ein Standardplatz hat Par 72.'],
  ['Penalty Area', 'Straf-Bereich, markiert mit roten oder gelben Pfählen. Meist Wasser, manchmal auch dichtes Gelände. Erleichterung ist mit einem Strafschlag möglich.'],
  ['Pitch', 'Ein hoher, kurzer Schlag mit viel Flug und wenig Rollstrecke, typischerweise aus 20 bis 80 Metern.'],
  ['Pitchgabel', 'Werkzeug zum Ausbessern der Einschlaglöcher auf dem Grün. Gehört in jede Hosentasche.'],
  ['Pitching Wedge (PW)', 'Wedge mit etwa 44 bis 48 Grad Loft, meist Teil des Eisensatzes.'],
  ['Platzreife', 'Der Nachweis über Grundschläge, Regel- und Etikettekenntnis. Voraussetzung, um auf den meisten Anlagen spielen zu dürfen.'],
  ['Pro', 'Der Golflehrer (PGA Professional).'],
  ['Provisorischer Ball', 'Ein Ersatzball, der gespielt wird, wenn der ursprüngliche Ball möglicherweise verloren oder im Aus ist. Spart Zeit und muss vor dem Schlag angekündigt werden.'],
  ['Putt', 'Der Rollschlag auf dem Grün.'],
  ['Putter', 'Der Schläger für das Grün. Wird auf einer Runde häufiger benutzt als jeder andere Schläger.'],
  ['Ready Golf', 'Spielweise, bei der schlägt, wer bereit ist – statt strikt nach Reihenfolge. Ausdrücklich empfohlen, um das Spieltempo zu halten.'],
  ['Rough', 'Das höhere Gras neben dem Fairway.'],
  ['Sand Wedge (SW)', 'Wedge mit etwa 54 bis 58 Grad Loft und breiter Sohle, hauptsächlich für Bunker und hohe kurze Schläge.'],
  ['Schaftflex', 'Die Biegsamkeit des Schafts: L (Ladies), A (Senior), R (Regular), S (Stiff), X (Extra Stiff). Für die meisten Anfänger ist R oder A richtig.'],
  ['Scorekarte', 'Die Karte, auf der Schläge, Par und Stroke Index jedes Lochs eingetragen sind.'],
  ['Scramble', 'Ein Teamformat, bei dem alle vom besten Ball des Teams weiterspielen. Das anfängerfreundlichste Turnierformat überhaupt.'],
  ['Scratch-Spieler', 'Ein Spieler mit Handicap 0.'],
  ['Semi-Rough', 'Der Übergangsbereich zwischen Fairway und hohem Rough.'],
  ['Shank', 'Ein Fehlschlag, bei dem der Ball vom Schlägerhals getroffen wird und scharf nach rechts abfliegt. Gefürchtet, aber behebbar.'],
  ['Slice', 'Der häufigste Fehlschlag überhaupt: Der Ball kurvt beim Rechtshänder stark nach rechts. Ursachen liegen fast immer im Griff und in der Schwungbahn.'],
  ['Slope', 'Maß für die relative Schwierigkeit eines Platzes für höhere Handicaps. Standardwert 113, Spanne etwa 55 bis 155.'],
  ['Stableford', 'Punktezählweise: Für jedes Loch gibt es Punkte je nach Nettoergebnis. Zwei Punkte bedeuten „nach Vorgabe gespielt“. 36 Punkte auf 18 Löchern entsprechen dem eigenen Handicap.'],
  ['Stroke Index (SI)', 'Die Schwierigkeitsrangfolge der 18 Löcher von 1 (schwerstes) bis 18 (leichtestes). Bestimmt, auf welchen Löchern du Vorgabenschläge bekommst.'],
  ['Tee', 'Der kleine Stift, auf den der Ball beim Abschlag gelegt wird – und zugleich der Abschlagbereich selbst.'],
  ['Topfen / Top', 'Ein Schlag, bei dem der Schlägerkopf den Ball oben trifft. Der Ball rollt flach über den Boden. Ein klassischer Anfängerfehler.'],
  ['Trolley', 'Der Wagen für das Bag, drei- oder vierrädrig, manuell oder elektrisch.'],
  ['Vorgabenwirksam', 'Eine Runde, die in die Handicap-Berechnung einfließt. Erfordert Anmeldung vor dem Start und einen Zähler.'],
  ['Wedge', 'Sammelbegriff für die Schläger mit dem höchsten Loft: Pitching, Gap, Sand und Lob Wedge.'],
  ['WHS', 'World Handicap System – das seit 2020 weltweit einheitliche Handicap-System, in Deutschland seit 2021 in Kraft.'],
  ['Whiff', 'Ein Luftschlag: Der Schläger verfehlt den Ball vollständig. Zählt als Schlag, wenn er als Schlagversuch ausgeführt wurde.'],
  ['Yardage', 'Die Entfernungsangabe, klassisch in Yards. Ein Yard entspricht etwa 0,91 Metern.'],
  ['Zähler', 'Die Person, die auf einer gewerteten Runde deine Schläge notiert und die Scorekarte gegenzeichnet.'],
  ['Zählspiel', 'Wettspielform, bei der die Gesamtzahl der Schläge über alle Löcher zählt (Stroke Play).'],
];

function buildGlossary() {
  const groups = new Map();
  TERMS.forEach(([term, definition]) => {
    const letter = term[0].toUpperCase();
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push([term, definition]);
  });

  const letters = [...groups.keys()].sort((a, b) => a.localeCompare(b, 'de'));

  const jump = `<nav class="glossary-nav" aria-label="Alphabet-Sprungnavigation">${letters
    .map((l) => `<a href="#buchstabe-${l}">${l}</a>`)
    .join('')}</nav>`;

  const body = letters
    .map(
      (letter) => `<section class="glossary-group" id="buchstabe-${letter}">
      <p class="glossary-letter" aria-hidden="true">${letter}</p>
      <h2 class="sr-only-heading" style="position:absolute;left:-9999px">Begriffe mit ${letter}</h2>
      <dl class="glossary-list">
        ${groups
          .get(letter)
          .map(([term, def]) => `<div><dt>${esc(term)}</dt><dd>${esc(def)}</dd></div>`)
          .join('')}
      </dl>
    </section>`
    )
    .join('');

  return `${jump}<div class="glossary">${body}</div>`;
}

const content = `
<p class="lead-p">
  Golf hat eine eigene Sprache, und sie wird auf dem Platz einfach vorausgesetzt. Niemand erklärt dir, was
  „Stroke Index“ heißt oder warum jemand „Fore!“ ruft. Hier stehen ${TERMS.length} Begriffe, sortiert und in
  verständlichem Deutsch – ohne die Zirkelschlüsse, an denen Golf-Lexika oft scheitern.
</p>

${callout(
  'Die zwölf wichtigsten für den Anfang',
  '<p>Wenn du nur zwölf Begriffe lernst, dann diese: <strong>Par, Bogey, Stableford, Stroke Index, Vorgabenschläge, Aus, Penalty Area, provisorischer Ball, Divot, Pitchmarke, Fore! und Ready Golf.</strong> Damit kommst du durch jede Anfängerrunde.</p>',
  'tip'
)}

${h2('Alle Begriffe von A bis Z', 'begriffe')}
${buildGlossary()}
`;

module.exports = article({
  href: '/einstieg/golf-glossar.html',
  kicker: 'Einstieg · Nachschlagewerk',
  title: 'Golf-Glossar von A bis Z',
  metaTitle: `Golf-Glossar: ${TERMS.length} Begriffe für Anfänger einfach erklärt | Fairway54`,
  description: `Golf-Fachbegriffe verständlich erklärt: ${TERMS.length} Begriffe von Abschlag bis Zählspiel – Par, Stableford, Stroke Index, Slope, Penalty Area und alles, was auf dem Platz vorausgesetzt wird.`,
  lead: `${TERMS.length} Fachbegriffe in verständlichem Deutsch – von Abschlag bis Zählspiel, mit Sprungnavigation.`,
  meta: [
    { icon: 'book', text: `${TERMS.length} Begriffe` },
    { icon: 'target', text: 'Ohne Fachchinesisch' },
  ],
  content,
  related: [
    { href: '/platz/golfregeln-kompakt.html', label: 'Golfregeln kompakt' },
    { href: '/platz/zaehlweisen-stableford.html', label: 'Zählweisen & Stableford' },
    { href: '/einstieg/handicap-verstehen.html', label: 'Handicap 54 & WHS verstehen' },
  ],
});
