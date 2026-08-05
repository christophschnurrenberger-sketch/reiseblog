'use strict';

const article = require('../_article');
const {
  h2, h3, callout, table, checklist, pickGrid, affNotice, methodNotice, doDont,
} = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Diese beiden Geräte werden ständig gegeneinander gestellt, weil sie preislich dicht beieinander
  liegen. Technisch verfolgen sie aber unterschiedliche Ansätze: Der Garmin Approach R10 arbeitet
  mit <strong>Doppler-Radar</strong>, der Rapsodo MLM2PRO kombiniert <strong>Kamera und Radar</strong>.
  Daraus ergeben sich zwei sehr verschiedene Antworten auf die Frage, wo und wie du trainieren willst.
</p>

${methodNotice(
  'Beide Hersteller liefern regelmäßig Firmware-Updates, die Funktionsumfang und Genauigkeit verändern. Prüfe den aktuellen Stand vor dem Kauf direkt beim Hersteller.'
)}

${h2('Die Grundsatzentscheidung in einem Satz', 'kurzfassung')}
${callout(
  'Draußen oder drinnen?',
  '<p><strong>Trainierst du überwiegend draußen</strong> – Range, Garten mit viel Platz –, spricht das für das Radar-Prinzip des R10. <strong>Trainierst du überwiegend drinnen</strong> in einem normal geschnittenen Raum und willst dabei sehen, was am Treffpunkt passiert, spricht das für den kamerabasierten Ansatz des MLM2PRO.</p>',
  'tip'
)}

${h2('Die Ansätze im Vergleich', 'vergleich')}
${table({
  head: ['', 'Garmin Approach R10', 'Rapsodo MLM2PRO'],
  rows: [
    ['Messprinzip', 'Doppler-Radar', 'Kamera kombiniert mit Radar'],
    ['Aufstellung', '<strong>Hinter</strong> dem Spieler', '<strong>Seitlich</strong> neben dem Ball'],
    ['Platzbedarf Tiefe', 'Höher – Radar braucht Ballflugstrecke', 'Geringer'],
    ['Stärke draußen', '<strong>Sehr gut</strong> – freie Flugbahn ist die Idealbedingung', 'Gut'],
    ['Stärke drinnen', 'Eingeschränkt bei wenig Tiefe', '<strong>Besser für normale Räume</strong>'],
    ['Videoaufnahme', 'Nein', '<strong>Ja</strong> – Zeitlupe des Treffmoments'],
    ['Spinmessung', 'Überwiegend berechnet', 'Mit den mitgelieferten Spezialbällen gemessen'],
    ['Ökosystem', 'Garmin Golf App, Anbindung an Garmin-Uhren', 'Rapsodo-App'],
    ['Preisklasse', 'ca. 500–650 €', 'ca. 600–750 €'],
  ],
  note: 'Preise schwanken saisonal erheblich; beide Geräte werden regelmäßig deutlich rabattiert.',
})}

${h3('Was „Kamera plus Radar“ praktisch bedeutet', 'kombi')}
<p>
  Die Kombination zielt darauf, die Schwäche des reinen Radars auszugleichen: Radar braucht
  Flugstrecke, um Werte zu ermitteln. Eine Kamera erfasst den Ball dagegen direkt am Treffpunkt und
  kann Spin über Markierungen auf dem Ball ablesen – daher die mitgelieferten Spezialbälle.
</p>
${callout(
  'Der Punkt mit den Spezialbällen',
  '<p>Für die gemessene Spinauswertung sind beim MLM2PRO speziell markierte Bälle vorgesehen. Das bedeutet <strong>Folgekosten</strong> und eine Einschränkung: Du misst dann nicht mit dem Ball, den du auf der Runde spielst. Mit normalen Bällen funktioniert das Gerät weiterhin, der Spinwert wird dann aber wie beim R10 überwiegend berechnet.</p>',
  'warn'
)}

${h3('Der Videovorteil – für Anfänger unterschätzt', 'video')}
<p>
  Der MLM2PRO nimmt den Treffmoment in Zeitlupe auf. Für Handicap 54 bis 36 ist das oft
  wertvoller als jede Zahl: Du siehst unmittelbar, ob du vor dem Ball in den Boden gehst, ob die
  Ballposition stimmt und wie die Schlagfläche im Treffmoment steht. Zahlen musst du interpretieren
  – ein Video nicht.
</p>

${h2('Abokosten – bei beiden ein Thema', 'abo')}
<p>
  Beide Hersteller arbeiten mit einem Grundfunktionsumfang plus kostenpflichtigen Erweiterungen.
  Das betrifft typischerweise Platzsimulation, erweiterte Statistik und Cloud-Speicherung.
</p>
${checklist([
  '<strong>Was funktioniert ohne Abo?</strong> Diese Frage vor dem Kauf klären – der Umfang ändert sich über die Jahre.',
  '<strong>Wie hoch sind die jährlichen Kosten?</strong> Über drei Jahre können sie den Gerätepreis erreichen.',
  '<strong>Ist ein Startzeitraum enthalten?</strong> Häufig liegt ein Jahr bei, danach wird es kostenpflichtig.',
  '<strong>Brauchst du die Simulation überhaupt?</strong> Für reines Weiten- und Technikfeedback oft nicht.',
])}

${affNotice()}

${h2('Für wen welches Gerät', 'empfehlung')}
${pickGrid(
  [
    {
      badge: 'Draußen-Training',
      title: 'Garmin Approach R10',
      forWhom: 'Range, Garten mit viel Platz, Anbindung an Garmin-Geräte.',
      price: 'ca. 500 – 650 €',
      specs: [
        { k: 'Prinzip', v: 'Doppler-Radar' },
        { k: 'Position', v: 'Hinter dem Spieler' },
        { k: 'Raumtiefe', v: 'Herstellerangabe prüfen – eher großzügig planen' },
        { k: 'Stärke', v: 'Freie Flugbahn im Freien' },
      ],
      pros: [
        'Sehr zuverlässig draußen, wo Radar seine Idealbedingung hat',
        'Kompakt und schnell aufgebaut',
        'Fügt sich in ein vorhandenes Garmin-Ökosystem ein',
      ],
      cons: [
        'Braucht drinnen deutlich mehr Tiefe als kamerabasierte Geräte',
        'Kein Video des Treffmoments',
        'Spinwerte überwiegend berechnet',
      ],
      partner: 'amazon',
      url: shops.launchMonitorRadar,
      ctaLabel: 'Radar-Launch-Monitor ansehen',
    },
    {
      badge: 'Drinnen-Training',
      title: 'Rapsodo MLM2PRO',
      forWhom: 'Normal geschnittene Innenräume, Interesse an Videoanalyse.',
      price: 'ca. 600 – 750 €',
      specs: [
        { k: 'Prinzip', v: 'Kamera plus Radar' },
        { k: 'Position', v: 'Seitlich neben dem Ball' },
        { k: 'Besonderheit', v: 'Zeitlupenvideo des Treffmoments' },
        { k: 'Spin', v: 'Gemessen mit Spezialbällen' },
      ],
      pros: [
        'Kommt mit weniger Raumtiefe aus',
        'Video ist für Anfänger oft lehrreicher als Zahlen',
        'Spin wird tatsächlich gemessen statt geschätzt',
      ],
      cons: [
        '<strong>Spezialbälle als Folgekosten</strong> für die gemessene Spinauswertung',
        'Empfindlicher gegenüber Lichtverhältnissen und Ausrichtung',
        'Seitliche Aufstellung: Für Linkshänder Position prüfen',
      ],
      partner: 'amazon',
      url: shops.launchMonitor,
      ctaLabel: 'Kamera-Launch-Monitor ansehen',
    },
  ],
  { columns: 2 }
)}

${h2('Die Entscheidungsfragen', 'entscheidung')}
${table({
  head: ['Frage', 'Wenn ja …', 'Wenn nein …'],
  rows: [
    ['Trainierst du überwiegend im Freien?', 'Radar-Ansatz (R10)', 'Kamera-Ansatz (MLM2PRO)'],
    ['Hast du drinnen über 4,5 m Tiefe?', 'Beide möglich', 'Kamera-Ansatz'],
    ['Willst du deinen Treffmoment sehen?', 'MLM2PRO', 'R10 genügt'],
    ['Sind dir exakte Spinwerte wichtig?', 'MLM2PRO mit Spezialbällen', 'R10 genügt'],
    ['Nutzt du bereits Garmin-Geräte?', 'R10 fügt sich ein', 'Kein Argument'],
    ['Willst du Folgekosten vermeiden?', 'Beide prüfen – Abo und Bälle', ''],
  ],
})}

${h2('Der ehrliche Zwischenruf', 'ehrlich')}
${doDont({
  doTitle: 'Wann eines der beiden Geräte sinnvoll ist',
  doItems: [
    'Du kannst im Winter nicht auf die Range und willst trotzdem trainieren.',
    'Du kennst deine Technikbaustelle und willst Veränderungen messbar machen.',
    'Du willst deine Schlagweiten sauber kalibrieren, ohne jedes Mal zur Range zu fahren.',
    'Du hast den Raum – nachgemessen, nicht geschätzt.',
  ],
  dontTitle: 'Wann du das Geld besser anders ausgibst',
  dontItems: [
    'Du spielst Handicap 54 und triffst noch nicht sieben von zehn Bällen sauber.',
    'Du erhoffst dir, dass die Daten dir sagen, was zu tun ist. Das tun sie nicht.',
    'Dein Raum hat unter 3 m Deckenhöhe – dann geht es schlicht nicht.',
    'Du hattest noch keine Trainerstunde. 600 € entsprechen etwa zehn davon.',
  ],
})}
${callout(
  'Was beide Geräte nicht können',
  '<p>Sie zeigen dir, <strong>was</strong> passiert – nicht, <strong>warum</strong> und schon gar nicht, wie du es änderst. Ein Launch Monitor ersetzt keinen Trainer, er ergänzt ihn. Am wirksamsten ist die Kombination: zwei bis drei Stunden beim Pro, um die Baustelle zu identifizieren, danach das Gerät, um die Korrektur zu Hause zu kontrollieren.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/kaufberatung/garmin-r10-vs-rapsodo.html',
  kicker: 'Kaufberatung · Technik',
  title: 'Garmin R10 vs. Rapsodo MLM2PRO',
  metaTitle: 'Garmin R10 vs. Rapsodo MLM2PRO: Welcher passt zu dir? | Fairway54',
  description:
    'Garmin Approach R10 und Rapsodo MLM2PRO im Vergleich: Doppler-Radar gegen Kamera-Radar-Kombination, Platzbedarf drinnen, Spinmessung mit Spezialbällen, Abokosten und eine klare Entscheidungshilfe.',
  lead:
    'Zwei Preisklassen-Nachbarn mit gegensätzlichen Ansätzen: Radar hinter dem Spieler gegen Kamera neben dem Ball. Die Entscheidung fällt danach, wo du trainierst.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'target', text: 'Mit Entscheidungsfragen' },
    { icon: 'info', text: 'Ohne eigenen Test' },
  ],
  toc: [
    { label: 'Die Grundsatzentscheidung', id: 'kurzfassung' },
    { label: 'Die Ansätze im Vergleich', id: 'vergleich' },
    { label: 'Abokosten', id: 'abo' },
    { label: 'Für wen welches Gerät', id: 'empfehlung' },
    { label: 'Die Entscheidungsfragen', id: 'entscheidung' },
    { label: 'Der ehrliche Zwischenruf', id: 'ehrlich' },
  ],
  content,
  faq: [
    {
      q: 'Was ist der Hauptunterschied zwischen Garmin R10 und Rapsodo MLM2PRO?',
      a: '<p>Das Messprinzip. Der R10 arbeitet mit Doppler-Radar und steht hinter dem Spieler – er braucht Ballflugstrecke und ist draußen im Vorteil. Der MLM2PRO kombiniert Kamera und Radar, steht seitlich neben dem Ball, kommt mit weniger Raumtiefe aus und nimmt den Treffmoment als Video auf.</p>',
    },
    {
      q: 'Welcher ist besser für drinnen?',
      a: '<p>Tendenziell der MLM2PRO, weil kamerabasierte Messung am Treffpunkt weniger Flugstrecke braucht. Ein Radar-Gerät in einem zu kurzen Raum berechnet mehr, als es misst. Miss deinen Raum, bevor du bestellst, und gleiche ihn mit den Herstellerangaben ab.</p>',
    },
    {
      q: 'Braucht der Rapsodo MLM2PRO spezielle Bälle?',
      a: '<p>Für die gemessene Spinauswertung sind speziell markierte Bälle vorgesehen, die als Folgekosten einzuplanen sind. Mit normalen Bällen funktioniert das Gerät weiterhin, der Spinwert wird dann aber überwiegend berechnet – ähnlich wie beim R10.</p>',
    },
    {
      q: 'Fallen bei beiden Abokosten an?',
      a: '<p>Bei beiden gibt es kostenpflichtige Erweiterungen, typischerweise für Platzsimulation, erweiterte Statistik und Cloud-Speicherung. Häufig liegt ein Startzeitraum bei. Kläre vor dem Kauf, was ohne Abo funktioniert und wie hoch die jährlichen Kosten danach sind – über drei Jahre können sie den Gerätepreis erreichen.</p>',
    },
    {
      q: 'Lohnt sich so ein Gerät bei Handicap 54?',
      a: '<p>Selten. 600 Euro entsprechen etwa zehn Trainerstunden, und ein Trainer sagt dir nicht nur, was passiert, sondern auch warum und wie du es änderst. Sinnvoll wird ein Launch Monitor, wenn du deine Baustelle bereits kennst, im Winter nicht auf die Range kommst und den Raum nachweislich hast.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/launch-monitor-unter-1000.html', label: 'Launch Monitor unter 1.000 €' },
    { href: '/kaufberatung/golfsimulator-unter-5000.html', label: 'Golfsimulator unter 5.000 €' },
    { href: '/ausruestung/trainingshilfen.html', label: 'Trainingshilfen für zu Hause' },
  ],
});
