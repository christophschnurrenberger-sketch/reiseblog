'use strict';

const article = require('../_article');
const {
  h2, h3, callout, table, checklist, pickGrid, affNotice, methodNotice, doDont,
} = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Eine Golfuhr macht genau eine Sache besser als das Handy: Sie zeigt die Distanz, ohne dass du
  etwas aus der Tasche holen musst. Über achtzehn Löcher summiert sich das zu spürbar flüssigerem
  Spiel. Alles Weitere – Statistik, Schlagaufzeichnung, Vermessung – ist Zugabe, die du in den
  ersten Saisons kaum brauchst.
</p>

${methodNotice()}

${h2('Die drei Klassen', 'klassen')}
${table({
  head: ['', 'Einsteiger-Golfuhr', 'GPS-Uhr mit Statistik', 'Multisport mit Golfmodus'],
  rows: [
    ['Preis', '100 – 200 €', '250 – 450 €', '400 – 900 €'],
    ['Zeigt', 'Grün vorne/Mitte/hinten', 'zusätzlich Hindernisse, Layup-Distanzen', 'alles, plus Sportfunktionen'],
    ['Schlagaufzeichnung', 'Selten', '<strong>Ja</strong>', 'Ja'],
    ['Alltagstauglich', 'Bedingt', 'Meist ja', '<strong>Ja</strong>'],
    ['Akku Golfmodus', '10 – 15 h', '15 – 25 h', '20 – 40 h'],
    ['Für Handicap 54–36', '<strong>Ausreichend</strong>', 'Komfortabel', 'Überdimensioniert – außer du nutzt sie auch sonst'],
  ],
})}
${callout(
  'Die ehrliche Einordnung',
  '<p>Für Handicap 54 bis 36 reicht die Einsteigerklasse vollständig aus. Deine Streuung liegt bei 20 bis 30 Metern – ob die Uhr 143 oder 146 Meter anzeigt, ändert an deiner Schlägerwahl nichts. Was den Unterschied macht, ist die <strong>Geschwindigkeit der Ablesung</strong>, und die kann auch das günstigste Modell.</p>',
  'tip'
)}

${h2('Uhr, Handgerät oder App?', 'bauform')}
${table({
  head: ['', 'Golfuhr', 'GPS-Handgerät', 'Smartphone-App'],
  rows: [
    ['Ablesegeschwindigkeit', '<strong>Am schnellsten</strong>', 'Mittel', 'Am langsamsten'],
    ['Displaygröße', 'Klein', '<strong>Groß</strong>', 'Groß'],
    ['Kosten', '100 – 900 €', '150 – 400 €', '<strong>0 €</strong>'],
    ['Akku', 'Eigener', 'Eigener', 'Belastet das Handy stark'],
    ['Alltagsnutzen', 'Hoch', 'Keiner', '–'],
    ['Beim Schwung im Weg', 'Kann stören – manche legen sie ab', 'Nein', 'Nein'],
  ],
})}
<p>
  Der unterschätzte Punkt bei Uhren: Manche Spieler empfinden sie am Handgelenk beim Schwung als
  störend. Wenn du sonst nie eine Uhr trägst, probier das vor dem Kauf aus – notfalls trägst du sie
  am nicht führenden Arm.
</p>

${h2('Die Kaufkriterien', 'kriterien')}

${h3('1. Ist deine Heimatanlage in der Datenbank?', 'karten')}
<p>
  Das ist die wichtigste Frage und die, die am seltensten gestellt wird. Prüfe vor dem Kauf konkret
  auf der Plattform des Herstellers, ob dein Platz vermessen ist – die Werbeaussage
  „über 40.000 Plätze weltweit“ hilft dir nicht, wenn deiner nicht dabei ist.
</p>

${h3('2. Kosten Kartenupdates etwas?', 'kosten')}
<p>
  Bei manchen Anbietern sind Updates dauerhaft kostenlos, bei anderen an ein Abonnement gebunden.
  Über die Nutzungsdauer einer Uhr können daraus dreistellige Beträge werden. Vor dem Kauf klären.
</p>

${h3('3. Akkulaufzeit – aber die richtige Angabe', 'akku')}
${callout(
  'Die Zahl, auf die es ankommt',
  '<p>Hersteller nennen oft die Laufzeit im <strong>Uhrmodus</strong> – etwa „bis zu 14 Tage“. Relevant ist aber die Laufzeit im <strong>Golfmodus</strong> mit aktivem GPS, und die liegt bei denselben Geräten oft bei 10 bis 25 Stunden. Für zwei Runden pro Woche reicht das locker, aber verwechsle die Zahlen nicht.</p>',
  'warn'
)}

${h3('4. Ablesbarkeit bei Sonne', 'display')}
<p>
  Auf dem Platz ist es hell. Displays mit hohem Kontrast – auch monochrome – sind bei direkter Sonne
  oft besser ablesbar als farbenfrohe Touchscreens. Wenn möglich, sieh dir das Gerät im Laden bei
  Tageslicht an, nicht nur unter Neonlicht.
</p>

${h3('5. Turniertauglichkeit', 'turnier')}
<p>
  Reine Distanzanzeige ist im Wettspiel erlaubt. Nicht erlaubt ist die Messung von Gefälle, Wind
  oder Temperatur. Viele Uhren bieten solche Funktionen an – prüfe, ob sie sich abschalten lassen,
  und informiere dich über die konkreten Platzregeln.
</p>

${affNotice()}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Für den Anfang',
      title: 'Kostenlose Golf-App',
      forWhom: 'Erste Saison, Handicap 54 bis 40.',
      price: '0 €',
      specs: [
        { k: 'Zeigt', v: 'Grün vorne, Mitte, hinten' },
        { k: 'Genauigkeit', v: 'GPS, ±3–5 m' },
        { k: 'Nachteil', v: 'Handy aus der Tasche holen' },
      ],
      pros: [
        'Kostet nichts und deckt den eigentlichen Bedarf ab',
        'Nahezu alle deutschen Plätze vorhanden',
        'Führt meist gleich die Scorekarte mit',
      ],
      cons: ['Unterbricht den Rhythmus', 'Hoher Akkuverbrauch über 18 Löcher'],
      note: 'Kein Partnerlink – hier verdienen wir nichts, und es ist trotzdem der richtige Start.',
    },
    {
      badge: 'Empfehlung',
      title: 'Einsteiger-Golfuhr',
      forWhom: 'Handicap 45 bis 30, wenn dich das Handy stört.',
      price: 'ca. 100 – 200 €',
      specs: [
        { k: 'Zeigt', v: 'Grün vorne/Mitte/hinten' },
        { k: 'Akku Golfmodus', v: 'Mindestens 10 h' },
        { k: 'Prüfen', v: 'Heimatanlage in der Datenbank?' },
      ],
      pros: [
        'Blick aufs Handgelenk – schnellste Ablesung überhaupt',
        'Deckt den Bedarf bei Handicap 54 bis 36 vollständig ab',
        'Schont den Handy-Akku',
      ],
      cons: [
        'Kleines Display',
        'Manche empfinden die Uhr beim Schwung als störend',
      ],
      partner: 'amazon',
      url: shops.golfuhrEinsteiger,
      ctaLabel: 'Einsteiger-Golfuhren ansehen',
    },
    {
      badge: 'Wenn du Daten magst',
      title: 'GPS-Uhr mit Schlagaufzeichnung',
      forWhom: 'Ab Handicap 30 oder wenn du die Uhr auch im Alltag trägst.',
      price: 'ca. 250 – 450 €',
      specs: [
        { k: 'Zusätzlich', v: 'Hindernisse, Layup-Distanzen, Statistik' },
        { k: 'Akku Golfmodus', v: '15–25 h' },
        { k: 'Alltag', v: 'Meist voll nutzbar' },
      ],
      pros: [
        'Schlagaufzeichnung zeigt schwarz auf weiß, wo Schläge verloren gehen',
        'Auch als Alltags- und Sportuhr nutzbar',
        'Deutlich längere Akkulaufzeit',
      ],
      cons: [
        'Bei Handicap 54 bis 36 kaum spielentscheidend',
        'Statistikfunktionen teils abopflichtig',
      ],
      partner: 'amazon',
      url: shops.golfuhr,
      ctaLabel: 'GPS-Golfuhren ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Was eine Golfuhr nicht kann', 'grenzen')}
${doDont({
  doTitle: 'Dafür ist sie gut',
  doItems: [
    'Distanz zur Grünmitte in unter zwei Sekunden ablesen.',
    'Funktioniert bei Dogleg und Blind Hole, wo ein Laser nichts sieht.',
    'Layup-Distanzen vor Hindernissen anzeigen.',
    'Bei besseren Modellen: aufzeichnen, wo deine Schläge tatsächlich landen.',
  ],
  dontTitle: 'Das leistet sie nicht',
  dontItems: [
    '<strong>Sie kennt deine Schlagweiten nicht.</strong> Ohne die nützt jede Distanzangabe wenig.',
    '<strong>Sie ist auf die Fahne ungenau.</strong> Angezeigt wird meist die Grünmitte.',
    '<strong>Sie ersetzt keine Platzstrategie.</strong> Die Zahl sagt dir nicht, welchen Schläger du sicher triffst.',
    '<strong>Sie senkt dein Handicap nicht.</strong> Kurzspiel und Course Management tun das.',
  ],
})}
${callout(
  'Der Schritt davor',
  '<p>Bevor du eine Golfuhr kaufst, kalibriere deine Schlagweiten: zehn Bälle pro Schläger auf ein Ziel mit bekannter Entfernung, besten und schlechtesten streichen, Durchschnitt notieren. Diese Karte im Bag kostet nichts und macht jede Distanzanzeige überhaupt erst nutzbar. <strong>Erst die eigenen Weiten, dann das Messgerät.</strong></p>',
  'money'
)}
`;

module.exports = article({
  href: '/kaufberatung/golfuhren.html',
  kicker: 'Kaufberatung · Technik',
  title: 'Beste Golfuhren',
  metaTitle: 'Golfuhr kaufen: Vergleich & Kaufberatung für Anfänger 2026 | Fairway54',
  description:
    'Golfuhren im Vergleich: die drei Preisklassen, Uhr gegen Handgerät gegen App, worauf es bei Kartenmaterial und Akkulaufzeit ankommt, Turniertauglichkeit und warum die Einsteigerklasse für Anfänger genügt.',
  lead:
    'Eine Golfuhr macht genau eine Sache besser als das Handy: Sie zeigt die Distanz, ohne dass du etwas aus der Tasche holst. Alles Weitere ist Zugabe.',
  meta: [
    { icon: 'clock', text: '7 Minuten Lesezeit' },
    { icon: 'target', text: '3 Klassen im Vergleich' },
    { icon: 'info', text: 'Ohne eigenen Test' },
  ],
  toc: [
    { label: 'Die drei Klassen', id: 'klassen' },
    { label: 'Uhr, Handgerät oder App?', id: 'bauform' },
    { label: 'Die Kaufkriterien', id: 'kriterien' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Was sie nicht kann', id: 'grenzen' },
  ],
  content,
  faq: [
    {
      q: 'Welche Golfuhr ist für Anfänger sinnvoll?',
      a: '<p>Die Einsteigerklasse für 100 bis 200 Euro reicht bei Handicap 54 bis 36 vollständig aus. Deine Streuung liegt bei 20 bis 30 Metern – ob die Uhr 143 oder 146 Meter anzeigt, ändert an der Schlägerwahl nichts. Entscheidend ist allein die schnelle Ablesbarkeit, und die bietet auch das günstigste Modell.</p>',
    },
    {
      q: 'Golfuhr oder Handy-App?',
      a: '<p>Für den Einstieg reicht die App. Der einzige, aber spürbare Vorteil der Uhr: Du musst nichts aus der Tasche holen, was über achtzehn Löcher zu flüssigerem Spiel führt und den Handy-Akku schont. Wenn dich das Herausholen stört, ist die Uhr die richtige Anschaffung.</p>',
    },
    {
      q: 'Worauf muss ich beim Kauf achten?',
      a: '<p>Erstens: Ist deine Heimatanlage in der Datenbank des Herstellers? Zweitens: Kosten Kartenupdates etwas? Drittens: Wie lange hält der Akku im Golfmodus – nicht im Uhrmodus, das sind völlig verschiedene Zahlen. Viertens: Ist das Display bei direkter Sonne ablesbar?</p>',
    },
    {
      q: 'Sind Golfuhren im Turnier erlaubt?',
      a: '<p>Die reine Distanzanzeige ja. Nicht erlaubt ist die Messung von Gefälle, Wind oder Temperatur. Bietet deine Uhr solche Funktionen, müssen sie sich abschalten lassen. Maßgeblich sind immer die konkreten Platzregeln des Wettspiels.</p>',
    },
  ],
  related: [
    { href: '/kaufberatung/entfernungsmesser.html', label: 'Bester Golf-Entfernungsmesser' },
    { href: '/kaufberatung/garmin-vs-bushnell.html', label: 'Garmin vs. Bushnell' },
    { href: '/platz/course-management.html', label: 'Course Management' },
  ],
});
