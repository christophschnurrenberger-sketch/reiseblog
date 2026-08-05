'use strict';

const article = require('../_article');
const {
  h2, h3, callout, table, checklist, pickGrid, affNotice, methodNotice, stats,
} = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Launch Monitor unter 1.000 Euro sind der interessanteste Ausrüstungsbereich der letzten Jahre –
  und gleichzeitig der, bei dem Anfänger am häufigsten enttäuscht werden. Der Grund ist selten das
  Gerät: Es liegt daran, dass die Geräte dieser Klasse manche Werte <strong>messen</strong> und
  andere nur <strong>berechnen</strong>. Wer das nicht weiß, zieht falsche Schlüsse.
</p>

${methodNotice(
  'Die Geräte dieser Klasse entwickeln sich schnell; Firmware-Updates verändern Funktionsumfang und Genauigkeit teils erheblich.'
)}

${stats([
  { value: '2', label: 'Messprinzipien', note: 'Radar und Kamera – mit gegensätzlichen Stärken.' },
  { value: '3–5 m', label: 'Platzbedarf', note: 'je nach Prinzip. Der häufigste Grund für Fehlkäufe.' },
  { value: '~50 €', label: 'Alternative', note: 'Eine Trainerstunde. Bei Handicap 54 oft der bessere Kauf.' },
])}

${h2('Gemessen oder berechnet – der entscheidende Unterschied', 'messen')}
<p>
  Ein Launch Monitor gibt dir eine Liste von Werten aus. Nicht alle sind gleich verlässlich:
  Manche werden direkt erfasst, andere aus den erfassten Werten <em>abgeleitet</em>. Abgeleitete
  Werte sind Modellrechnungen und können erheblich danebenliegen, besonders bei ungewöhnlichen
  Schlägen – also genau bei Anfängern.
</p>
${table({
  head: ['Wert', 'Bedeutung', 'Verlässlichkeit in dieser Klasse'],
  rows: [
    ['<strong>Ballgeschwindigkeit</strong>', 'Tempo des Balls direkt nach dem Treffer', 'Meist direkt gemessen – <strong>verlässlich</strong>'],
    ['<strong>Schlägerkopfgeschwindigkeit</strong>', 'Tempo des Schlägers', 'Meist gemessen – verlässlich'],
    ['<strong>Abflugwinkel</strong>', 'Startwinkel des Balls', 'Meist gemessen – verlässlich'],
    ['<strong>Carry-Weite</strong>', 'Reine Flugweite', 'Teils berechnet – <strong>gut als Vergleichswert</strong>'],
    ['Backspin', 'Rückwärtsdrall', 'Häufig berechnet, bei manchen Geräten mit Spezialbällen gemessen'],
    ['Sidespin / Spin Axis', 'Seitendrall – erklärt Slice und Hook', 'Häufig berechnet – <strong>mit Vorsicht lesen</strong>'],
    ['Schlagfläche zum Weg', 'Woher der Slice kommt', 'Oft abgeleitet – am wenigsten verlässlich'],
  ],
  note: 'Welche Werte ein konkretes Gerät misst und welche es berechnet, steht in den Herstellerangaben – oft im Kleingedruckten. Vor dem Kauf nachlesen.',
})}
${callout(
  'Die praktische Konsequenz',
  '<p>Nutze Launch Monitor dieser Klasse als <strong>Vergleichsinstrument</strong>, nicht als Messgerät. „Schläger A fliegt bei mir im Schnitt 8 Meter weiter als Schläger B“ ist eine belastbare Aussage. „Mein Backspin beträgt 6.412 U/min“ ist es nicht.</p>',
  'warn'
)}

${h2('Radar oder Kamera?', 'prinzipien')}
${table({
  head: ['', 'Radar (Doppler)', 'Kamera (photometrisch)'],
  rows: [
    ['Prinzip', 'Verfolgt den Ball im Flug per Funkwelle', 'Fotografiert den Ball direkt nach dem Treffer'],
    ['Position', '<strong>Hinter</strong> dem Spieler', '<strong>Seitlich</strong> neben dem Ball'],
    ['Platzbedarf', 'Groß – braucht Ballflugstrecke', 'Kleiner – misst am Treffpunkt'],
    ['Stärke draußen', '<strong>Sehr gut</strong> – freie Flugbahn', 'Gut'],
    ['Stärke drinnen', 'Eingeschränkt – Flugstrecke fehlt', '<strong>Besser geeignet</strong>'],
    ['Spin', 'Häufig berechnet', 'Oft gemessen, teils mit markierten Bällen'],
    ['Typischer Aufbau', 'Netz mit möglichst viel Abstand', 'Netz kann näher stehen'],
  ],
})}
${callout(
  'Der häufigste Fehlkauf',
  '<p>Ein Radar-Gerät für ein zu kleines Zimmer. Radar braucht Ballflugstrecke, um zu messen – steht das Netz zu nah, fehlen dem Gerät die Daten und es rechnet mehr, als es misst. <strong>Miss deinen Raum, bevor du bestellst</strong>, und gleiche ihn mit den Herstellerangaben ab.</p>',
  'warn'
)}

${h3('Platzbedarf realistisch einschätzen', 'platz')}
${table({
  head: ['Maß', 'Typischer Bedarf', 'Warum'],
  rows: [
    ['Deckenhöhe', '<strong>ab 3,0 m</strong>', 'Voller Schwung mit dem Driver braucht Raum nach oben'],
    ['Breite', 'ab 3,0 m', 'Ausschwingen zu beiden Seiten'],
    ['Tiefe (Kamera)', 'ab 3,5 m', 'Abstand Spieler bis Netz'],
    ['Tiefe (Radar)', '<strong>ab 4,5–5 m</strong>', 'Zusätzlich Platz für das Gerät hinter dem Spieler'],
  ],
  note: 'Prüfe immer die Angaben des konkreten Modells. Einige Radar-Geräte kommen mit weniger aus, verlieren dann aber an Genauigkeit.',
})}

${affNotice()}

${h2('Die Geräteklassen unter 1.000 Euro', 'klassen')}
${pickGrid(
  [
    {
      badge: 'Einstieg',
      title: 'Reine Weitenmesser',
      forWhom: 'Wer nur wissen will, wie weit er mit welchem Schläger schlägt.',
      price: 'ca. 250 – 500 €',
      specs: [
        { k: 'Prinzip', v: 'Meist Radar' },
        { k: 'Misst', v: 'Ballgeschwindigkeit, Carry, Schlägerkopftempo' },
        { k: 'Einsatz', v: 'Range und Garten' },
      ],
      pros: [
        'Beantwortet die für Anfänger wichtigste Frage: Wie weit schlage ich wirklich?',
        'Klein, schnell aufgebaut, keine Software nötig',
        'Deutlich günstiger als vollwertige Systeme',
      ],
      cons: [
        'Kaum Spin- oder Schlagflächendaten',
        'Keine Simulator-Nutzung',
      ],
      partner: 'amazon',
      url: shops.launchMonitor,
      ctaLabel: 'Launch Monitor ansehen',
    },
    {
      badge: 'Meistgekauft',
      title: 'Portable Radar-Geräte',
      forWhom: 'Draußen trainieren, drinnen mit ausreichend Platz.',
      price: 'ca. 500 – 800 €',
      specs: [
        { k: 'Prinzip', v: 'Doppler-Radar, hinter dem Spieler' },
        { k: 'Platz', v: 'Tiefe ab ca. 4,5–5 m' },
        { k: 'Zusatz', v: 'Simulator-Software meist über Abo' },
      ],
      pros: [
        'Draußen sehr zuverlässig – freie Flugbahn ist die ideale Bedingung',
        'Klein und transportabel, Betrieb per App',
        'Mit Zusatzsoftware auch Platzsimulation möglich',
      ],
      cons: [
        '<strong>Braucht drinnen viel Tiefe</strong> – der häufigste Grund für Enttäuschung',
        'Spinwerte oft berechnet statt gemessen',
        'Volle Funktionalität meist abopflichtig – laufende Kosten einplanen',
      ],
      partner: 'amazon',
      url: shops.launchMonitorRadar,
      ctaLabel: 'Radar-Geräte ansehen',
    },
    {
      badge: 'Für drinnen',
      title: 'Kamera- und Kombigeräte',
      forWhom: 'Kleinere Innenräume, Interesse an Videoanalyse.',
      price: 'ca. 600 – 1.000 €',
      specs: [
        { k: 'Prinzip', v: 'Kamera, teils kombiniert mit Radar' },
        { k: 'Position', v: 'Seitlich neben dem Ball' },
        { k: 'Zusatz', v: 'Oft Zeitlupenvideo des Treffmoments' },
      ],
      pros: [
        'Funktioniert in kleineren Räumen als reines Radar',
        'Videoaufnahme des Treffmoments ist für Anfänger sehr lehrreich',
        'Spin teils tatsächlich gemessen statt berechnet',
      ],
      cons: [
        'Für gemessenen Spin oft spezielle Bälle nötig – Folgekosten',
        'Empfindlicher gegenüber Licht und Ausrichtung',
        'Volle Funktionen meist abopflichtig',
      ],
      partner: 'amazon',
      url: shops.launchMonitor,
      ctaLabel: 'Kameramodelle ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Vor dem Kauf prüfen', 'checkliste')}
${checklist([
  '<strong>Raummaße</strong> mit den Herstellerangaben abgleichen – Deckenhöhe, Breite und Tiefe.',
  '<strong>Welche Werte werden gemessen, welche berechnet?</strong> Steht in den technischen Daten.',
  '<strong>Fallen Abokosten an?</strong> Bei vielen Geräten sind Simulation und Statistik abopflichtig.',
  '<strong>Braucht es Spezialbälle?</strong> Manche Kameramodelle messen Spin nur mit markierten Bällen.',
  '<strong>Was läuft ohne Internet?</strong> Manche Geräte brauchen dauerhaft eine Verbindung.',
  '<strong>Für Linkshänder geeignet?</strong> Bei seitlich aufgestellten Kameras nicht selbstverständlich.',
])}

${h2('Die unbequeme Frage: Brauchst du das?', 'sinnvoll')}
<p>
  Ein Launch Monitor macht sichtbar, was passiert. Er sagt dir aber nicht, <em>warum</em> – und
  schon gar nicht, wie du es änderst. Für Handicap 54 bis 36 gilt deshalb eine nüchterne Rechnung:
</p>
${table({
  head: ['Ausgabe', 'Was du dafür bekommst', 'Wirkung auf dein Handicap'],
  rows: [
    ['600 € Launch Monitor', 'Daten, die du selbst interpretieren musst', 'Indirekt – nur mit Wissen, was zu tun ist'],
    ['600 € = ca. 10 Trainerstunden', 'Jemand sieht, was du falsch machst, und korrigiert es', '<strong>Direkt und belegt</strong>'],
    ['600 € = ca. 12 Greenfee-Runden', 'Mehr gewertete Runden, mehr Spielpraxis', '<strong>Direkt</strong>'],
    ['90 € Puttingmatte + 500 € Rest', 'Tägliches Puttingtraining plus Trainerstunden', '<strong>Am größten</strong>'],
  ],
})}
${callout(
  'Wann ein Launch Monitor sich wirklich lohnt',
  '<p>Drei Bedingungen sollten zusammenkommen: Du <strong>kennst deine Technikbaustelle</strong> bereits, du kannst im Winter nicht auf die Range, und du hast den Raum. Trifft davon nur eins zu, ist das Geld anderswo besser angelegt. Für die reine Frage „Wie weit schlage ich?“ genügt ein günstiger Weitenmesser – oder eine Range mit Distanzmarkierungen und zehn Bällen pro Schläger.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/kaufberatung/launch-monitor-unter-1000.html',
  kicker: 'Kaufberatung · Technik',
  title: 'Bester Launch Monitor unter 1.000 Euro',
  metaTitle: 'Launch Monitor unter 1.000 €: Kaufberatung & Platzbedarf | Fairway54',
  description:
    'Launch Monitor unter 1.000 Euro: welche Werte gemessen und welche nur berechnet werden, Radar gegen Kamera, realistischer Platzbedarf für drinnen, versteckte Abokosten und wann sich die Anschaffung überhaupt lohnt.',
  lead:
    'Die Geräte dieser Klasse messen manche Werte und berechnen andere. Wer das nicht weiß, zieht falsche Schlüsse – und kauft für den falschen Raum.',
  meta: [
    { icon: 'clock', text: '9 Minuten Lesezeit' },
    { icon: 'alert', text: 'Platzbedarf realistisch' },
    { icon: 'info', text: 'Ohne eigenen Test' },
  ],
  toc: [
    { label: 'Gemessen oder berechnet', id: 'messen' },
    { label: 'Radar oder Kamera', id: 'prinzipien' },
    { label: 'Die Geräteklassen', id: 'klassen' },
    { label: 'Vor dem Kauf prüfen', id: 'checkliste' },
    { label: 'Brauchst du das?', id: 'sinnvoll' },
  ],
  content,
  faq: [
    {
      q: 'Was ist der Unterschied zwischen Radar und Kamera?',
      a: '<p>Radar steht hinter dem Spieler und verfolgt den Ball im Flug – es braucht deshalb Flugstrecke und ist draußen im Vorteil. Kamerabasierte Geräte stehen seitlich und erfassen den Ball direkt nach dem Treffer; sie kommen mit kleineren Räumen aus und messen Spin häufiger tatsächlich, statt ihn zu berechnen.</p>',
    },
    {
      q: 'Wie viel Platz brauche ich für einen Launch Monitor?',
      a: '<p>Mindestens 3 Meter Deckenhöhe und 3 Meter Breite. Bei kamerabasierten Geräten etwa 3,5 Meter Tiefe, bei Radar eher 4,5 bis 5 Meter, weil das Gerät zusätzlich hinter dem Spieler steht. Ein zu kleiner Raum ist der häufigste Grund für Enttäuschung.</p>',
    },
    {
      q: 'Sind die Messwerte in dieser Preisklasse genau?',
      a: '<p>Teilweise. Ballgeschwindigkeit, Schlägerkopfgeschwindigkeit und Abflugwinkel werden meist direkt gemessen und sind verlässlich. Spin und abgeleitete Werte wie die Schlagflächenstellung werden häufig berechnet. Nutze die Geräte als Vergleichsinstrument, nicht als Labormessgerät.</p>',
    },
    {
      q: 'Lohnt sich ein Launch Monitor für Anfänger?',
      a: '<p>Meist nicht. 600 Euro entsprechen etwa zehn Trainerstunden – und ein Trainer sieht nicht nur, <em>was</em> passiert, sondern sagt dir auch, <em>warum</em> und wie du es änderst. Sinnvoll wird ein Launch Monitor, wenn du deine Technikbaustelle bereits kennst, im Winter nicht auf die Range kannst und den Raum hast.</p>',
    },
    {
      q: 'Fallen laufende Kosten an?',
      a: '<p>Bei vielen Geräten ja. Simulation, erweiterte Statistik und teils sogar Grundfunktionen sind an ein Abonnement gebunden. Manche kamerabasierten Modelle messen Spin zudem nur mit speziell markierten Bällen, die nachgekauft werden müssen. Beides vor dem Kauf prüfen.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/garmin-r10-vs-rapsodo.html', label: 'Garmin R10 vs. Rapsodo MLM2PRO' },
    { href: '/kaufberatung/golfsimulator-unter-5000.html', label: 'Golfsimulator unter 5.000 €' },
    { href: '/ausruestung/trainingshilfen.html', label: 'Trainingshilfen für zu Hause' },
  ],
});
