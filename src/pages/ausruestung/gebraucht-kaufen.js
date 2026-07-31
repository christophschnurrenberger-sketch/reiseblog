'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont, stats } = require('../../components');

const content = `
<p class="lead-p">
  Golfschläger verlieren dramatisch an Wert, ohne dabei nennenswert an Spielbarkeit zu verlieren. Ein
  Eisensatz, der vor vier Jahren 800 Euro kostete, liegt heute bei 220 bis 300 Euro – und er ist für
  Handicap 54 bis 36 in keiner messbaren Weise schlechter als das aktuelle Modell. Diese Lücke zwischen
  Preisverfall und Nutzwertverfall ist der größte Spar-Hebel im Golf.
</p>

${stats([
  { value: '50–65 %', label: 'Ersparnis', note: 'gegenüber dem Neupreis bei Modellen von vor 3–5 Jahren.' },
  { value: '0', label: 'Nachteile', note: 'für Handicap 54–36 bei technisch einwandfreiem Material.' },
  { value: '40–70 €', label: 'Neue Griffe', note: 'machen aus einem gebrauchten Satz gefühlt einen neuen.' },
])}

${h2('Was du gebraucht kaufen kannst – und was nicht', 'was')}
${table({
  head: ['Bauteil', 'Gebraucht?', 'Verschleißpunkt', 'Prüfaufwand'],
  rows: [
    ['<strong>Eisen</strong>', 'Ja, uneingeschränkt', 'Rillen', 'Gering'],
    ['<strong>Hybrid / Fairwayholz</strong>', 'Ja', 'Sohlenkratzer (kosmetisch)', 'Gering'],
    ['<strong>Putter</strong>', 'Ja, ideal', 'Praktisch nichts', 'Sehr gering'],
    ['<strong>Wedges</strong>', 'Ja, mit Prüfung', '<strong>Rillen – verschleißen am schnellsten</strong>', 'Mittel'],
    ['Bag', 'Ja', 'Reißverschlüsse, Fußmechanik', 'Mittel'],
    ['Trolley', 'Ja', 'Räder, Faltmechanik', 'Mittel'],
    ['<strong>Driver</strong>', 'Vorsicht', 'Haarrisse in der Schlagfläche', '<strong>Hoch</strong>'],
    ['Schuhe', 'Nein', 'Fußbett, Membran', '–'],
    ['Handschuh', 'Nein', 'Hygiene', '–'],
  ],
})}
${callout(
  'Warum beim Driver Vorsicht gilt',
  '<p>Driver-Schlagflächen sind extrem dünn, um maximale Rückstellkraft zu erzeugen. Nach vielen tausend Schlägen können <strong>Haarrisse</strong> entstehen, die von außen kaum sichtbar sind. Ein gerissener Driver klingt beim Treffen dumpf statt hell und ist regeltechnisch nicht mehr zulässig. Wenn du gebraucht kaufst: Klopftest machen und im Zweifel verzichten – zumal du als Anfänger ohnehin keinen Driver brauchst.</p>',
  'warn'
)}

${h2('Die zehn Prüfpunkte', 'pruefpunkte')}
${steps([
  {
    title: 'Rillen prüfen',
    meta: 'Der wichtigste Punkt',
    text: 'Fahr mit dem Fingernagel quer über die Schlagfläche. Der Nagel muss in den Rillen spürbar hängenbleiben. Gleitet er glatt darüber, sind die Rillen abgenutzt – der Ball bekommt dann kaum noch Spin, besonders aus dem Rough und bei Nässe. Bei Wedges ist das ein Ausschlusskriterium, bei Eisen 7 bis 9 tolerierbar.',
  },
  {
    title: 'Schlagflächen-Mitte ansehen',
    meta: 'Verrät die Nutzung',
    text: 'Ein deutlich abgeriebener Fleck in der Mitte zeigt viele Schläge, ist aber unproblematisch. Kritisch sind Dellen, Kerben oder Kratzer, die tiefer sind als die Rillen selbst.',
  },
  {
    title: 'Schaft auf Geradheit prüfen',
    meta: '10 Sekunden',
    text: 'Schläger auf den Boden legen und rollen lassen. Ein gerader Schaft rollt gleichmäßig, ein verbogener eiert sichtbar. Bei Graphitschäften zusätzlich auf Splitter, Absplitterungen und Risse achten – besonders am Übergang zum Kopf.',
  },
  {
    title: 'Hosel-Bereich kontrollieren',
    meta: 'Häufige Bruchstelle',
    text: 'Das Hosel ist die Verbindung zwischen Schaft und Kopf. Feine Ringe, Spiel oder Klebstoffspuren deuten auf eine gelöste oder reparierte Verbindung hin. Kopf leicht drehen: Er darf sich nicht bewegen.',
  },
  {
    title: 'Griffe beurteilen',
    meta: 'Kein Ausschlusskriterium',
    text: 'Glasig glänzende, harte Griffe sind normal bei Gebrauchtschlägern – und der günstigste Reparaturposten überhaupt. Neue Griffe kosten 5 bis 12 Euro pro Schläger inklusive Montage. Nutze abgenutzte Griffe als Verhandlungsargument, nicht als Absagegrund.',
  },
  {
    title: 'Schaftflex identifizieren',
    meta: 'Steht am Schaft',
    text: 'Meist als Buchstabe direkt über dem Griff aufgedruckt: L, A, R, S oder X. Fehlt die Angabe, ist Vorsicht geboten – ein Set mit unbekanntem Flex kann komplett unpassend sein. Frag den Verkäufer direkt.',
  },
  {
    title: 'Länge messen',
    meta: 'Vom Boden zum Griffende',
    text: 'Bei Eisen 7 sind rund 92 bis 94 cm Standard für Herren, 89 bis 91 cm für Damen. Weichen die Werte stark ab, wurde der Schläger gekürzt oder verlängert – das kann passen, aber du solltest es wissen.',
  },
  {
    title: 'Vollständigkeit prüfen',
    meta: 'Bei Sets',
    text: 'Sind alle beworbenen Schläger dabei? Sind es Schläger derselben Serie? Zusammengewürfelte Sets aus verschiedenen Modellen haben inkonsistente Weitenabstände – für Anfänger ein echtes Problem.',
  },
  {
    title: 'Echtheit einschätzen',
    meta: 'Bei Markenware',
    text: 'Fälschungen sind vor allem bei Premium-Marken verbreitet. Warnzeichen: unscharfe Logos, schlecht sitzende Ferrules, ungleichmäßige Lackierung, ein Preis weit unter Marktniveau. Im Zweifel Seriennummer beim Hersteller prüfen.',
  },
  {
    title: 'Probeschwung machen',
    meta: 'Wenn möglich',
    text: 'Beim Kauf vor Ort: mindestens zehn Bälle schlagen. Beim Onlinekauf: auf Rückgaberecht bestehen. Ein Schläger kann technisch einwandfrei sein und sich für dich trotzdem falsch anfühlen.',
  },
])}

${h2('Wo du kaufst', 'wo')}
${table({
  head: ['Quelle', 'Preisniveau', 'Sicherheit', 'Für wen'],
  rows: [
    ['<strong>Gebrauchtabteilung im Pro-Shop</strong>', 'Mittel', '<strong>Hoch</strong> – Beratung, Probeschlag, oft Garantie', 'Anfänger ohne Vorwissen'],
    ['Spezialisierte Online-Gebrauchthändler', 'Mittel', 'Hoch – Zustandsklassen, Rückgaberecht', 'Wer online kauft'],
    ['Clubaushang / Mitglieder', 'Günstig', 'Mittel – Probeschlag möglich', 'Wer schon Clubkontakt hat'],
    ['Kleinanzeigen', '<strong>Sehr günstig</strong>', 'Niedrig – kein Rückgaberecht', 'Wer die Prüfpunkte kennt'],
    ['Auktionsplattformen', 'Günstig', 'Niedrig bis mittel', 'Erfahrene Käufer'],
  ],
})}
${callout(
  'Der beste Einstieg für Unsichere',
  '<p>Die Gebrauchtabteilung eines Pro-Shops. Du zahlst etwas mehr als bei Kleinanzeigen, bekommst dafür aber Beratung zu Länge und Flex, kannst probeschlagen und hast im Zweifel ein Rückgaberecht. Bei einem Halbsatz reden wir über 60 bis 100 Euro Aufpreis für erheblich weniger Risiko.</p>',
  'tip'
)}

${h2('Preisorientierung', 'preise')}
${table({
  head: ['Bauteil', 'Neupreis', 'Gebraucht (3–5 Jahre alt)', 'Ersparnis'],
  rows: [
    ['Eisensatz 6–PW', '450–900 €', '150–320 €', '~65 %'],
    ['Hybrid einzeln', '110–230 €', '35–85 €', '~65 %'],
    ['Fairwayholz', '150–320 €', '50–120 €', '~62 %'],
    ['Wedge einzeln', '80–180 €', '30–70 €', '~60 %'],
    ['Putter', '90–350 €', '30–130 €', '~63 %'],
    ['Standbag', '110–220 €', '35–80 €', '~65 %'],
    ['<strong>Kompletter Halbsatz</strong>', '<strong>700–1.400 €</strong>', '<strong>180–400 €</strong>', '<strong>~70 %</strong>'],
  ],
  note: 'Richtwerte für den deutschen Markt. Aktuelle Modelle des laufenden Jahres verlieren im ersten Jahr am stärksten – der beste Kaufzeitpunkt ist das Modelljahr 2 bis 4.',
})}

${h2('Rote Flaggen', 'warnsignale')}
${doDont({
  doTitle: 'Gute Zeichen',
  doItems: [
    'Verkäufer nennt Flex, Länge und Modelljahr von sich aus.',
    'Detailfotos von Schlagfläche, Hosel und Griffen.',
    'Nachvollziehbarer Grund für den Verkauf (Umstieg, Aufhören, Fitting).',
    'Schläger einer durchgehenden Serie statt zusammengewürfelt.',
    'Rückgabe- oder Umtauschmöglichkeit.',
  ],
  dontTitle: 'Finger weg',
  dontItems: [
    'Nur Fotos aus der Distanz, keine Schlagfläche zu sehen.',
    'Preis weit unter Marktniveau bei Premium-Marke – meist Fälschung.',
    '„Flex weiß ich nicht“ bei einem kompletten Satz.',
    'Sichtbare Risse oder Dellen in der Schlagfläche.',
    'Klappernder Schlägerkopf beim Schütteln – der Kopf ist lose.',
    'Drängen auf schnelle Zahlung ohne Besichtigung.',
  ],
})}

${h3('Die 40-Euro-Verjüngungskur', 'griffe')}
<p>
  Wenn du einen gebrauchten Halbsatz gekauft hast, ist die erste Investition immer dieselbe:
  <strong>neue Griffe</strong>. Sie kosten 5 bis 12 Euro pro Schläger, die Montage im Pro-Shop 3 bis 6 Euro
  – für sieben Schläger also etwa 60 bis 120 Euro. Der Effekt ist größer als jeder Modellsprung: Alte,
  glatte Griffe zwingen dich, fester zuzupacken, und zu fester Griffdruck ist einer der häufigsten
  Anfängerfehler überhaupt. Er verkrampft die Unterarme und bremst die Schlägerkopfgeschwindigkeit.
</p>
${checklist([
  'Griffstärke passend zur Handgröße wählen – Standard, Midsize oder Undersize.',
  'Bei größeren Händen Midsize testen: Er reduziert übermäßige Handaktion.',
  'Alle Schläger gleichzeitig neu greifen lassen, damit sich alles gleich anfühlt.',
  'Griffe halten bei regelmäßigem Spiel etwa ein bis zwei Saisons.',
])}
`;

module.exports = article({
  href: '/ausruestung/gebraucht-kaufen.html',
  kicker: 'Ausrüstung · Sparen',
  title: 'Gebraucht kaufen ohne Reinfall',
  metaTitle: 'Golfschläger gebraucht kaufen: 10 Prüfpunkte & Preisliste | Fairway54',
  description:
    'Golfschläger gebraucht kaufen und bis zu 70 Prozent sparen: die zehn Prüfpunkte vom Rillentest bis zur Hosel-Kontrolle, Preisorientierung für alle Bauteile, Kaufquellen im Vergleich und die roten Flaggen.',
  lead:
    'Bis zu 70 Prozent Ersparnis ohne Spielbarkeitsverlust – wenn du zehn Punkte prüfst. Mit Preisliste und Warnsignalen.',
  meta: [
    { icon: 'clock', text: '9 Minuten Lesezeit' },
    { icon: 'wallet', text: 'Bis zu 70 % sparen' },
    { icon: 'shield', text: '10 Prüfpunkte' },
  ],
  toc: [
    { label: 'Was gebraucht geht – und was nicht', id: 'was' },
    { label: 'Die zehn Prüfpunkte', id: 'pruefpunkte' },
    { label: 'Wo du kaufst', id: 'wo' },
    { label: 'Preisorientierung', id: 'preise' },
    { label: 'Rote Flaggen', id: 'warnsignale' },
  ],
  content,
  faq: [
    {
      q: 'Lohnen sich gebrauchte Golfschläger?',
      a: '<p>Für Handicap 54 bis 36 uneingeschränkt. Schläger verlieren etwa 60 bis 70 Prozent ihres Werts in drei bis fünf Jahren, ohne für dich messbar schlechter zu werden. Die technologischen Fortschritte zwischen Modelljahrgängen sind so klein, dass sie in deiner Schlagstreuung untergehen.</p>',
    },
    {
      q: 'Wie erkenne ich abgenutzte Rillen?',
      a: '<p>Fahr mit dem Fingernagel quer über die Schlagfläche. Er muss in den Rillen spürbar hängenbleiben. Gleitet er glatt darüber, sind die Rillen abgenutzt. Bei Wedges ist das ein Ausschlusskriterium, bei Eisen 7 bis 9 kannst du damit leben.</p>',
    },
    {
      q: 'Wie alt dürfen gebrauchte Schläger sein?',
      a: '<p>Drei bis sieben Jahre sind der beste Kompromiss: Der stärkste Wertverlust ist durch, die Technik ist längst auf brauchbarem Niveau, und Ersatzteile wie Ferrules gibt es noch. Bei Schlägern über zwölf Jahren wird es kritisch – nicht wegen der Technik, sondern wegen Materialermüdung an Schäften und Klebeverbindungen.</p>',
    },
    {
      q: 'Soll ich neue Griffe aufziehen lassen?',
      a: '<p>Ja, praktisch immer. 60 bis 120 Euro für einen Halbsatz, und der Effekt ist größer als der Sprung zum nächsten Modelljahr. Alte, glatte Griffe zwingen zu festerem Zupacken – und zu fester Griffdruck verkrampft die Unterarme und bremst die Schlägerkopfgeschwindigkeit.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/golfschlaeger-anfaenger.html', label: 'Golfschläger für Anfänger' },
    { href: '/einstieg/was-kostet-golf.html', label: 'Was Golf wirklich kostet' },
    { href: '/tools/schlaeger-finder.html', label: 'Schläger-Finder' },
  ],
});
