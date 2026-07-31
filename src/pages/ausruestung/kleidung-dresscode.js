'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, pickGrid, affNotice, doDont } = require('../../components');
const { shops } = require('../../data/shops');

const content = `
<p class="lead-p">
  Kaum ein Thema schreckt Golfeinsteiger so ab wie der Dresscode – meist, weil er als strenger
  dargestellt wird, als er ist. Die Wahrheit: Auf 95 Prozent der deutschen Anlagen genügen ein Polo mit
  Kragen, eine Stoffhose und Golfschuhe. Alles andere sind Details, die man in fünf Minuten lernt.
</p>

${callout(
  'Die Grundregel in einem Satz',
  '<p>Kragen oben, Stoff unten, keine Jeans, keine Turnschuhe, Hemd in der Hose. Damit bist du auf praktisch jeder Anlage in Deutschland korrekt gekleidet.</p>',
  'tip'
)}

${h2('Was erlaubt ist – und was nicht', 'regeln')}
${table({
  head: ['Kleidungsstück', 'Erlaubt', 'Nicht erlaubt'],
  rows: [
    ['Oberteil Herren', 'Polo mit Kragen, Rollkragen im Winter', 'T-Shirt, ärmelloses Shirt, Trikot'],
    ['Oberteil Damen', 'Polo, Shirt mit Kragen, Top mit Ärmeln oder breiten Trägern', 'Spaghettiträger, bauchfrei'],
    ['Hose', 'Stoffhose, Chino, Golfhose, im Sommer Bermuda knielang', 'Jeans, Jogginghose, kurze Sporthose'],
    ['Rock / Kleid', 'Golfrock oder Skort, etwa knielang', 'Sehr kurze Röcke ohne Innenhose'],
    ['Schuhe', 'Golfschuhe, spikeless oder Softspikes', 'Turnschuhe, Sandalen, Metallspikes'],
    ['Kopfbedeckung', 'Cap, Visor, Bucket Hat', 'Cap im Clubhaus (gilt als unhöflich)'],
    ['Socken', 'Sport- oder Golfsocken', 'Barfuß in Golfschuhen'],
  ],
  note: 'Einzelne traditionelle Clubs sind strenger – dort können Bermudas nur mit langen Socken erlaubt oder Jeans generell verboten sein, auch im Clubhaus. Ein Blick auf die Website der Anlage vor dem ersten Besuch beantwortet das in zwei Minuten.',
})}

${h3('Der Klassiker: Hemd in die Hose', 'hemd-rein')}
<p>
  Auf traditionellen Anlagen wird erwartet, dass das Polo in der Hose steckt. Auf öffentlichen Anlagen
  ist das entspannter. Wenn du unsicher bist: reinstecken. Es fällt niemandem negativ auf, wenn du zu
  ordentlich gekleidet bist.
</p>

${h2('Kleidung für deutsches Wetter', 'wetter')}
<p>
  Eine Golfrunde dauert vier bis fünf Stunden. In dieser Zeit kann sich das Wetter zweimal ändern, und
  du kannst nicht schnell ins Auto. Das Zwiebelprinzip ist deshalb keine Empfehlung, sondern Notwendigkeit.
</p>
${table({
  head: ['Temperatur', 'Aufbau', 'Besonderheit'],
  rows: [
    ['über 25 °C', 'Funktions-Polo, Bermuda, Cap', 'Sonnencreme und 1 Liter Wasser sind Pflicht'],
    ['15–25 °C', 'Polo + leichte Weste oder Pullover', 'Der Standardfall in Deutschland'],
    ['8–15 °C', 'Langarm-Funktionsshirt + Windstopper-Pullover', 'Ärmellose Weste hält den Rumpf warm, ohne den Schwung zu behindern'],
    ['unter 8 °C', 'Thermo-Unterschicht, Midlayer, winddichte Jacke, Handschuhe', 'Golfhandschuhe für beide Hände, Mütze'],
    ['Regen', 'Regenjacke + Regenhose, zweiter Handschuh, Handtuch', 'Regenhaube fürs Bag, Schirm mit Sturmfunktion'],
  ],
})}
${callout(
  'Der wichtigste Unterschied zu normaler Kleidung',
  '<p>Golfoberbekleidung muss die <strong>Schulterrotation</strong> zulassen. Eine normale Regenjacke schnürt beim Rückschwung ein und verändert deine Bewegung. Golfspezifische Jacken haben deshalb angeschnittene Ärmel und elastische Schulterpartien. Das ist der einzige Bereich, in dem sich ein golfspezifisches Kleidungsstück wirklich vom Outdoor-Äquivalent unterscheidet.</p>',
  'info'
)}

${affNotice()}

${h2('Grundausstattung für unter 150 Euro', 'guenstig')}
<p>
  Du brauchst keine Markengarderobe. So sieht eine vollständige, regelkonforme Grundausstattung aus:
</p>
${table({
  head: ['Teil', 'Anzahl', 'Preis', 'Hinweis'],
  rows: [
    ['Funktions-Polo', '2', '25–50 €', 'Zwei genügen für eine Saison mit wöchentlichem Spiel'],
    ['Stoffhose / Chino', '1', '35–60 €', 'Dunkle Farbe verzeiht Grasflecken'],
    ['Ärmellose Weste', '1', '25–45 €', 'Das nützlichste Teil im deutschen Klima'],
    ['Cap', '1', '10–20 €', 'Sonnen- und Regenschutz'],
    ['<strong>Summe</strong>', '', '<strong>ca. 95–175 €</strong>', 'Schuhe separat'],
  ],
  note: 'Golfkleidung ist im Herbst und Winter regelmäßig um 40 bis 60 Prozent reduziert. Wer im Februar für die Saison einkauft, zahlt deutlich weniger als im Mai.',
})}

${h2('Empfehlungen', 'empfehlungen')}
${pickGrid(
  [
    {
      badge: 'Basis',
      title: 'Funktions-Polo',
      forWhom: 'Das eine Kleidungsstück, ohne das es nicht geht.',
      price: 'ca. 25 – 60 €',
      specs: [
        { k: 'Material', v: 'Polyester-Mix, feuchtigkeitsableitend' },
        { k: 'Schnitt', v: 'Nicht zu eng an den Schultern' },
        { k: 'Anzahl', v: '2 Stück für den Anfang' },
      ],
      pros: [
        'Auf jeder Anlage in Deutschland regelkonform',
        'Trocknet schnell, knittert kaum',
        'Auch außerhalb des Golfplatzes tragbar',
      ],
      cons: ['Baumwoll-Polos sehen besser aus, kleben aber bei Schweiß'],
      partner: 'amazon',
      url: shops.polo,
      ctaLabel: 'Golf-Polos ansehen',
    },
    {
      badge: 'Für Deutschland',
      title: 'Windstopper-Pullover oder Weste',
      forWhom: 'Von März bis November das meistgetragene Teil.',
      price: 'ca. 45 – 110 €',
      specs: [
        { k: 'Bauart', v: 'Winddichte Front, atmungsaktiver Rücken' },
        { k: 'Form', v: 'Ärmellos hält warm, ohne den Schwung zu stören' },
        { k: 'Passform', v: 'Schulterfreiheit testen: Arme über Kopf strecken' },
      ],
      pros: [
        'Wind ist in Deutschland der größere Faktor als Kälte',
        'Ärmellos = volle Bewegungsfreiheit beim Rückschwung',
        'Lässt sich klein zusammenlegen und passt ins Bag',
      ],
      cons: ['Bei Dauerregen kein Ersatz für eine echte Regenjacke'],
      partner: 'amazon',
      url: shops.pullover,
      ctaLabel: 'Pullover & Westen ansehen',
    },
    {
      badge: 'Spätestens ab Monat 2',
      title: 'Golf-Regenjacke',
      forWhom: 'Jeder, der in Deutschland spielt – die Frage ist nur wann.',
      price: 'ca. 60 – 200 €',
      specs: [
        { k: 'Wassersäule', v: 'Mindestens 10.000 mm' },
        { k: 'Ärmel', v: 'Angeschnitten oder elastisch – Schwungfreiheit' },
        { k: 'Extra', v: 'Kurzarm-Variante ist im Nieselregen praktischer' },
      ],
      pros: [
        'Rettet die Runde, statt sie abzubrechen',
        'Golfschnitt behindert den Rückschwung nicht',
        'Auch als Windjacke einsetzbar',
      ],
      cons: [
        'Normale Outdoor-Regenjacken sind günstiger, schnüren aber beim Schwung ein',
        'Raschelnde Materialien stören Mitspieler beim Putt',
      ],
      partner: 'amazon',
      url: shops.regenjacke,
      ctaLabel: 'Regenjacken ansehen',
    },
  ],
  { columns: 3 }
)}

${h2('Die typischen Fehler', 'fehler')}
${doDont({
  doTitle: 'So machst du nichts falsch',
  doItems: [
    'Im Zweifel eine Stufe formeller anziehen als nötig.',
    'Cap im Clubhaus abnehmen – gilt als Grundhöflichkeit.',
    'Dunkle Hose wählen: Grasflecken vom Knien auf dem Grün sind unvermeidlich.',
    'Wechselshirt im Auto lassen für das Getränk nach der Runde.',
    'Vor dem ersten Besuch kurz die Club-Website prüfen.',
  ],
  dontTitle: 'Das fällt negativ auf',
  dontItems: [
    'Jeans – auf traditionellen Anlagen auch im Clubhaus tabu.',
    'Sportliche Laufkleidung oder Trikots.',
    'Turnschuhe auf dem Platz.',
    'Raschelnde Jacken – sie stören Mitspieler beim Putt.',
    'Kurze Sporthosen; Bermudas sind erlaubt, Fußballshorts nicht.',
  ],
})}
`;

module.exports = article({
  href: '/ausruestung/kleidung-dresscode.html',
  kicker: 'Ausrüstung · Kleidung',
  title: 'Kleidung und Dresscode',
  metaTitle: 'Golf Dresscode für Anfänger: Was anziehen? Alle Regeln 2026 | Fairway54',
  description:
    'Golf-Dresscode verständlich: Was auf deutschen Anlagen erlaubt ist und was nicht, Kleidung für jedes Wetter, eine komplette Grundausstattung für unter 150 Euro und die typischen Fehler.',
  lead:
    'Kragen oben, Stoff unten, keine Jeans – der Dresscode ist einfacher als sein Ruf. Plus: Grundausstattung für unter 150 Euro.',
  meta: [
    { icon: 'clock', text: '6 Minuten Lesezeit' },
    { icon: 'wallet', text: 'Komplett ab 95 €' },
  ],
  toc: [
    { label: 'Was erlaubt ist', id: 'regeln' },
    { label: 'Kleidung für deutsches Wetter', id: 'wetter' },
    { label: 'Grundausstattung unter 150 €', id: 'guenstig' },
    { label: 'Empfehlungen', id: 'empfehlungen' },
    { label: 'Die typischen Fehler', id: 'fehler' },
  ],
  content,
  faq: [
    {
      q: 'Darf ich in Jeans Golf spielen?',
      a: '<p>Auf den allermeisten Anlagen nicht – weder auf dem Platz noch im Clubhaus. Eine einfache Chino oder Stoffhose ab etwa 35 Euro erfüllt den Dresscode überall. Auf einigen öffentlichen Pay-and-Play-Anlagen wird es lockerer gehandhabt, aber verlassen solltest du dich darauf nicht.</p>',
    },
    {
      q: 'Muss es ein Polo mit Kragen sein?',
      a: '<p>Für Herren praktisch immer ja; im Winter wird ein Rollkragen meist akzeptiert. Für Damen sind auch Tops mit Ärmeln oder breiten Trägern üblich, Spaghettiträger dagegen nicht. T-Shirts sind auf klassischen Anlagen tabu.</p>',
    },
    {
      q: 'Brauche ich spezielle Golfkleidung?',
      a: '<p>Nur bedingt. Polo und Chino können aus jedem Sortiment kommen. Golfspezifisch lohnt es sich bei einem Teil wirklich: der Regen- oder Windjacke. Normale Outdoor-Jacken schnüren beim Rückschwung ein und verändern deine Bewegung – Golfjacken haben dafür angeschnittene Ärmel.</p>',
    },
    {
      q: 'Sind kurze Hosen erlaubt?',
      a: '<p>Knielange Bermudas ja, kurze Sporthosen nein. Auf sehr traditionellen Anlagen werden zu Bermudas manchmal lange weiße Socken verlangt – das ist heute die Ausnahme, kommt aber vor. Ein Blick auf die Club-Website klärt es vorab.</p>',
    },
  ],
  related: [
    { href: '/ausruestung/golfschuhe.html', label: 'Golfschuhe' },
    { href: '/platz/etikette.html', label: 'Etikette & Knigge' },
    { href: '/platz/erste-runde.html', label: 'Die erste Runde' },
  ],
});
