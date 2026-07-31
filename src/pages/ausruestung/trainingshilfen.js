'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, steps } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Golf hat ein strukturelles Problem: Der Platz ist weit weg, die Range kostet Geld, und im Winter ist
  beides zu. Genau deshalb sind Trainingshilfen für zu Hause für Anfänger überdurchschnittlich wertvoll –
  vorausgesetzt, du kaufst die richtigen. Die Faustregel: Was du zu Hause üben kannst, ist genau das,
  was auf der Range am wenigsten trainiert wird, aber am meisten Schläge spart.
</p>

${callout(
  'Die Prioritätenliste',
  '<p><strong>1. Putten. 2. Chippen. 3. Bewegungsablauf ohne Ball.</strong> In dieser Reihenfolge. Wer zu Hause den vollen Schwung mit Ball trainieren will, braucht ein Netz, viel Platz und akzeptiert, dass die Rückmeldung fehlt – der Ball verschwindet nach zwei Metern im Stoff.</p>',
  'tip'
)}

${h2('Was zu Hause wirklich funktioniert', 'was-funktioniert')}
${table({
  head: ['Übungsbereich', 'Zu Hause trainierbar?', 'Platzbedarf', 'Effekt auf dein Handicap'],
  rows: [
    ['<strong>Putten</strong>', 'Sehr gut', '2–3 m Flur genügen', '<strong>Sehr hoch</strong> – 30–40 % aller Schläge'],
    ['<strong>Chippen</strong>', 'Gut (mit Netz oder Garten)', '4–6 m', '<strong>Sehr hoch</strong>'],
    ['<strong>Setup und Griff</strong>', 'Sehr gut (Spiegel genügt)', '2 m²', 'Hoch – hier entstehen 80 % der Fehler'],
    ['Rückschwung / Bewegungsablauf', 'Gut (ohne Ball, Spiegel)', '3 m Deckenhöhe', 'Mittel bis hoch'],
    ['Voller Schwung mit Ball', 'Nur mit Netz', 'Garten, 4×4 m', 'Gering – Feedback fehlt'],
    ['Bunker', 'Nein', '–', '–'],
  ],
})}

${h2('Die vier sinnvollen Anschaffungen', 'anschaffungen')}
${steps([
  {
    title: 'Puttingmatte',
    meta: '20–90 € · Der klare Nummer-eins-Kauf',
    text: 'Auf der Runde brauchst du als Anfänger 36 bis 45 Putts. Ein guter Wert wären 32. Diese Differenz allein sind bis zu 13 Schläge – mehr, als du durch jede Schwungverbesserung im ersten Jahr gewinnst. Und Putten ist die einzige Golfbewegung, die sich zu Hause vollständig realistisch trainieren lässt.',
    list: [
      'Mindestens 2,5 m lang, besser 3 m',
      'Ohne Ballrückführung mit Steigung – die verfälscht die Rolllinie',
      'Ebener Untergrund, sonst trainierst du falsche Breaks',
    ],
  },
  {
    title: 'Alignment Sticks',
    meta: '10–25 € · Bestes Preis-Leistungs-Verhältnis überhaupt',
    text: 'Zwei einfache Stäbe, die auf den Boden gelegt deine Ausrichtung sichtbar machen. Falsche Ausrichtung ist einer der häufigsten Anfängerfehler – und einer, den man ohne Hilfsmittel schlicht nicht bemerkt, weil sich der eigene Stand immer korrekt anfühlt.',
    list: [
      'Einer parallel zur Ziellinie an den Füßen',
      'Einer auf der Ziellinie zeigend',
      'Funktioniert zu Hause, auf der Range und im Garten',
    ],
  },
  {
    title: 'Chipping-Netz oder Zielmatte',
    meta: '20–60 € · Für Garten oder großes Wohnzimmer',
    text: 'Chippen aus 5 bis 15 Metern ist der zweitgrößte Handicap-Hebel. Mit Schaumstoffbällen funktioniert es sogar in der Wohnung. Wichtig ist ein definiertes Ziel – wer ohne Ziel chippt, trainiert nur Wiederholung, nicht Kontrolle.',
    list: [
      'Netz mit mehreren Zielzonen ist besser als eines mit nur einem Loch',
      'Schaumstoff- oder Filzbälle für die Wohnung',
      'Auf Bodenschutz achten: Eine Schlagmatte verhindert Kratzer',
    ],
  },
  {
    title: 'Spiegel oder Handy-Stativ',
    meta: '0–30 € · Oft schon vorhanden',
    text: 'Das unterschätzteste Trainingsmittel überhaupt. Griff, Stand und Wirbelsäulenwinkel lassen sich nur korrigieren, wenn du sie siehst. Ein großer Spiegel oder ein Handy auf einem Stativ liefert genau das – kostenlos und sofort.',
    list: [
      'Aufnahme von hinten (Ziellinie) und von vorn (Ansicht)',
      'Immer aus derselben Position filmen, sonst sind Vergleiche wertlos',
      'Einmal pro Woche filmen genügt – öfter macht selbstkritisch, nicht besser',
    ],
  },
])}

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Nummer 1',
      title: 'Puttingmatte, 3 Meter',
      forWhom: 'Der wirksamste Kauf für zu Hause, ohne Konkurrenz.',
      price: 'ca. 25 – 90 €',
      specs: [
        { k: 'Länge', v: 'Mindestens 2,5 m, besser 3 m' },
        { k: 'Oberfläche', v: 'Kurzflorig, gleichmäßig' },
        { k: 'Rückführung', v: 'Optional – ohne Steigung wählen' },
      ],
      pros: [
        'Trainiert 30–40 % aller Schläge einer Runde',
        'Funktioniert im Flur, ganzjährig, ohne Anfahrt',
        'Zehn Minuten täglich reichen für sichtbaren Fortschritt',
      ],
      cons: [
        'Echte Grüns sind unebener – Distanzgefühl bleibt Range-Aufgabe',
        'Matten mit Steigung zur Ballrückführung verfälschen die Linie',
      ],
      partner: 'amazon',
      url: shops.puttingmatte,
      ctaLabel: 'Puttingmatten ansehen',
    },
    {
      badge: 'Bestes Verhältnis',
      title: 'Alignment Sticks (2er-Set)',
      forWhom: 'Jeder Anfänger. Zehn Euro, riesiger Effekt.',
      price: 'ca. 10 – 25 €',
      specs: [
        { k: 'Länge', v: '120 cm typisch' },
        { k: 'Einsatz', v: 'Zu Hause, Range, Platz (im Training)' },
        { k: 'Alternative', v: 'Zwei alte Schläger tun es zur Not auch' },
      ],
      pros: [
        'Macht Ausrichtungsfehler sofort sichtbar',
        'Vielseitig: Ausrichtung, Ballposition, Schwungebene',
        'Passen längs ins Bag',
      ],
      cons: ['Kein Ersatz für Feedback durch einen Pro'],
      partner: 'amazon',
      url: shops.alignmentsticks,
      ctaLabel: 'Alignment Sticks ansehen',
    },
    {
      badge: 'Für den Garten',
      title: 'Abschlagnetz mit Schlagmatte',
      forWhom: 'Wer Garten oder Garage hat und im Winter weitertrainieren will.',
      price: 'ca. 70 – 200 €',
      specs: [
        { k: 'Maße', v: 'Mindestens 2,5 × 2,5 m Netzfläche' },
        { k: 'Abstand', v: '2,5–3 m zum Netz' },
        { k: 'Untergrund', v: 'Schlagmatte mit dicker Unterlage – schont Gelenke' },
      ],
      pros: [
        'Ganzjährig volle Schwünge möglich',
        'Spart auf Dauer Rangebälle-Kosten',
        'Ideal für Wiederholungen des Bewegungsablaufs',
      ],
      cons: [
        '<strong>Kein Flugfeedback</strong> – du siehst nicht, ob der Ball slice-t',
        'Dünne Matten belasten Handgelenke und Ellenbogen',
        'Braucht Platz und einen Nachbarn mit Humor',
      ],
      partner: 'amazon',
      url: shops.schlagnetz,
      ctaLabel: 'Abschlagnetze ansehen',
      note: 'Wichtig: Netztraining ersetzt keine Range. Ohne sichtbare Flugkurve merkst du nicht, ob dein Ball nach rechts kurvt – und genau das ist der häufigste Anfängerfehler.',
    },
  ],
  { columns: 3 }
)}

${h2('Der 15-Minuten-Plan für zu Hause', 'plan')}
<p>
  Kurz und täglich schlägt lang und selten. Dieser Ablauf dauert eine Viertelstunde und lässt sich
  jeden Abend durchziehen:
</p>
${checklist([
  '<strong>3 Minuten Griff und Setup vor dem Spiegel.</strong> Nur Position prüfen, nicht schwingen.',
  '<strong>5 Minuten Putten aus 1 bis 1,5 Metern.</strong> Ziel: zehn in Folge treffen, dann Abstand vergrößern.',
  '<strong>4 Minuten Putten auf Distanz.</strong> Ball soll 30 cm hinter dem Ziel stoppen – Distanzkontrolle statt Lochen.',
  '<strong>3 Minuten Chippen</strong> mit Schaumstoffbällen auf ein Handtuch als Zielzone.',
])}
${callout(
  'Was du zu Hause nicht trainieren solltest',
  '<p>Den vollen Schwung mit voller Kraft in einem zu kleinen Raum. Das Verletzungs- und Sachschadenrisiko ist real, und die Bewegung wird durch die Platzangst unwillkürlich verkürzt – du trainierst dir also einen kürzeren, verkrampfteren Schwung an. Wenn kein Netz und keine drei Meter Deckenhöhe vorhanden sind: Schwing ohne Ball und mit halber Geschwindigkeit.</p>',
  'warn'
)}
`;

module.exports = article({
  href: '/ausruestung/trainingshilfen.html',
  kicker: 'Ausrüstung · Training',
  title: 'Trainingshilfen für zu Hause',
  metaTitle: 'Golf Trainingshilfen für zu Hause: Was bringt wirklich etwas? | Fairway54',
  description:
    'Golf zu Hause trainieren: welche Trainingshilfen wirklich helfen, Puttingmatte und Alignment Sticks im Detail, Abschlagnetze richtig einschätzen und ein 15-Minuten-Plan für jeden Abend.',
  lead:
    'Putten, Chippen, Setup – drei Bereiche lassen sich zu Hause trainieren, und ausgerechnet sie sparen die meisten Schläge. Plus ein 15-Minuten-Plan für jeden Abend.',
  meta: [
    { icon: 'clock', text: '7 Minuten Lesezeit' },
    { icon: 'target', text: 'Mit 15-Minuten-Plan' },
  ],
  toc: [
    { label: 'Was zu Hause funktioniert', id: 'was-funktioniert' },
    { label: 'Die vier sinnvollen Anschaffungen', id: 'anschaffungen' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Der 15-Minuten-Plan', id: 'plan' },
  ],
  content,
  faq: [
    {
      q: 'Welche Trainingshilfe bringt am meisten?',
      a: '<p>Die Puttingmatte, mit deutlichem Abstand. Putten macht 30 bis 40 Prozent deiner Schläge aus und ist die einzige Golfbewegung, die sich zu Hause vollständig realistisch trainieren lässt. Zehn Minuten täglich schlagen jede Wochenend-Session auf der Range.</p>',
    },
    {
      q: 'Bringt ein Abschlagnetz etwas?',
      a: '<p>Für den Bewegungsablauf ja, für die Fehlerkorrektur nur bedingt. Im Netz siehst du nicht, ob dein Ball nach rechts kurvt – und der Slice ist der häufigste Anfängerfehler. Nutze es für Wiederholungen und den Rhythmus, aber gehe zusätzlich auf die Range, um die Flugkurve zu sehen.</p>',
    },
    {
      q: 'Kann ich in der Wohnung mit echten Bällen üben?',
      a: '<p>Beim Putten ja, beim Chippen nur mit Schaumstoff- oder Filzbällen. Für volle Schwünge braucht es ein Netz, mindestens drei Meter Deckenhöhe und Abstand zu allem, was zerbrechen kann. Im Zweifel: ohne Ball schwingen – der Bewegungsablauf profitiert auch davon.</p>',
    },
  ],
  related: [
    { href: '/training/putten.html', label: 'Putten' },
    { href: '/training/kurzspiel-chippen-pitchen.html', label: 'Kurzspiel: Chippen & Pitchen' },
    { href: '/training/trainingsplan-54-auf-36.html', label: 'Trainingsplan: 54 auf 36' },
  ],
});
