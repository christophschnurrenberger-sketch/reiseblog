'use strict';

const { pageHero, section, newsletterBlock, h2, callout, checklist, steps, faq, cards } = require('../components');

const faqBlock = faq(
  [
    {
      q: 'Was kostet der Newsletter?',
      a: '<p>Nichts. Er finanziert sich indirekt über Partnerlinks in den Artikeln auf dieser Seite – gekennzeichnet mit einem Sternchen. Für dich entstehen weder Kosten noch verändert sich irgendein Preis.</p>',
    },
    {
      q: 'Wie oft kommt er?',
      a: '<p>Alle 14 Tage. Nicht öfter – und wenn wir nichts zu sagen haben, schreiben wir auch nicht. Ein Newsletter, der nur erscheint, weil der Kalender es sagt, ist niemandem eine Hilfe.</p>',
    },
    {
      q: 'Wie melde ich mich wieder ab?',
      a: '<p>Mit einem Klick auf den Abmeldelink am Ende jeder E-Mail. Keine Rückfrage, keine Begründung, keine Wartezeit. Deine Daten werden anschließend gelöscht.</p>',
    },
    {
      q: 'Was passiert mit meiner E-Mail-Adresse?',
      a: '<p>Sie wird ausschließlich für den Versand dieses Newsletters verwendet. Kein Weiterverkauf, keine Weitergabe an Dritte, keine Werbe-E-Mails anderer Anbieter. Details stehen in der <a href="/datenschutz.html">Datenschutzerklärung</a>.</p>',
    },
    {
      q: 'Warum muss ich meine Anmeldung bestätigen?',
      a: '<p>Das ist das gesetzlich vorgeschriebene Double-Opt-in-Verfahren. Nach der Anmeldung bekommst du eine E-Mail mit einem Bestätigungslink. Erst wenn du darauf klickst, bist du eingetragen. Das schützt dich davor, dass dich jemand ohne dein Wissen anmeldet.</p>',
    },
    {
      q: 'Ich habe keine Bestätigungsmail bekommen.',
      a: '<p>Schau zuerst im Spam-Ordner nach. Kommt sie auch dort nicht an, melde dich einfach erneut an – manchmal schluckt ein Tippfehler in der Adresse die Mail.</p>',
    },
  ],
  { title: 'Fragen zum Newsletter' }
);

const body = `
${pageHero({
  kicker: 'Newsletter',
  title: 'Alle 14 Tage ein Schritt näher an Handicap 36',
  lead:
    'Eine konkrete Übung, ein Regelfall aus der Praxis und ein Ausrüstungstipp ohne Werbesprech. Kostenlos, jederzeit abbestellbar – und mit der 54-auf-36-Checkliste als Startgeschenk.',
  meta: [
    { icon: 'mail', text: 'Alle 14 Tage' },
    { icon: 'check', text: 'Kein Spam' },
    { icon: 'shield', text: 'Abmeldung mit einem Klick' },
  ],
  tone: 'soft',
})}

${section(newsletterBlock({ variant: 'wide' }), { tone: 'plain' })}

${section(
  `<div class="section-head">
    <p class="kicker">Was drin ist</p>
    <h2 class="section-title">Drei Dinge, alle zwei Wochen</h2>
    <p class="section-sub">Kurz gehalten – die meisten Leserinnen und Leser brauchen vier Minuten.</p>
  </div>
  ${cards(
    [
      {
        icon: 'target',
        title: '1. Eine Übung',
        text: 'Konkret beschrieben, mit Zeitangabe und Erfolgskriterium. Meist aus dem Kurzspiel oder Putten – dort, wo bei Handicap 54 bis 36 die meisten Schläge liegen.',
      },
      {
        icon: 'book',
        title: '2. Ein Regelfall',
        text: 'Eine Situation, die auf der Runde tatsächlich vorkommt: Ball im Aus, provisorischer Ball, Erleichterung am Sprinkler. Mit der richtigen Lösung in drei Sätzen.',
      },
      {
        icon: 'bag',
        title: '3. Ein Ausrüstungstipp',
        text: 'Was sich lohnt und was nicht – inklusive der Fälle, in denen die ehrliche Antwort „kauf das nicht“ lautet. Gekennzeichnet, wenn ein Partnerlink dabei ist.',
      },
    ],
    { columns: 3 }
  )}`,
  { tone: 'soft' }
)}

${section(
  `<div class="prose" style="max-width:none">
    ${h2('Das Startgeschenk: die 54-auf-36-Checkliste', 'checkliste')}
    <p>
      Nach der Bestätigung deiner Anmeldung bekommst du eine PDF-Checkliste, die den Weg von
      Handicap 54 auf 36 auf zwei Seiten zusammenfasst:
    </p>
    ${checklist([
      'Die sechs Phasen vom Schnupperkurs bis zur ersten gewerteten Runde – mit Zeitrahmen und Kosten.',
      'Die Erstausrüstungs-Liste in drei Budgetstufen, zum Abhaken.',
      'Der Zwölf-Wochen-Trainingsplan als Wochenübersicht.',
      'Die Tabelle mit Flug-Roll-Verhältnissen fürs Chippen – zum Ausdrucken fürs Bag.',
      'Die zwölf wichtigsten Regelsituationen auf einer Seite.',
    ])}
    ${callout(
      'So läuft die Anmeldung ab',
      '<p>Double-Opt-in, wie gesetzlich vorgeschrieben: Du trägst deine Adresse ein, bekommst eine Bestätigungsmail, klickst auf den Link darin – und erst dann startet der Versand. Ohne diesen Klick passiert nichts.</p>',
      'info'
    )}
    ${h2('Was du nicht bekommst', 'nicht')}
    ${checklist(
      [
        'Keine täglichen Mails. Alle 14 Tage, mehr nicht.',
        'Keine Weitergabe deiner Adresse an Dritte.',
        'Keine künstlichen Countdowns oder „nur noch heute“-Rabatte.',
        'Keine Empfehlungen, die nur wegen der Provision drinstehen.',
        'Keine Mails ohne Inhalt, nur weil zwei Wochen um sind.',
      ],
      { tone: 'dont' }
    )}
  </div>`,
  { tone: 'plain' }
)}

${section(
  `<div class="prose" style="max-width:none">
    ${h2('Ablauf in drei Schritten', 'ablauf')}
    ${steps([
      { title: 'Adresse eintragen', meta: 'Dauert 20 Sekunden', text: 'E-Mail-Adresse und optional dein Vorname. Mehr wird nicht abgefragt und mehr wird nicht gespeichert.' },
      { title: 'Bestätigungsmail anklicken', meta: 'Double-Opt-in', text: 'Du bekommst sofort eine E-Mail mit einem Bestätigungslink. Erst nach dem Klick bist du eingetragen – so schreibt es das Gesetz vor, und so gehört es sich.' },
      { title: 'Checkliste erhalten', meta: 'Direkt danach', text: 'Die 54-auf-36-Checkliste kommt als PDF in der Willkommensmail. Danach folgt der reguläre Rhythmus alle 14 Tage.' },
    ])}
  </div>`,
  { tone: 'soft' }
)}

${section(`<div class="prose" style="max-width:none">${faqBlock.html}</div>`, { tone: 'plain' })}
`;

module.exports = {
  href: '/newsletter.html',
  title: 'Newsletter',
  navLabel: 'Newsletter',
  breadcrumb: 'Newsletter',
  metaTitle: 'Golf-Newsletter für Anfänger: Übung, Regelfall, Ausrüstungstipp | Fairway54',
  description:
    'Kostenloser Golf-Newsletter für Anfänger: alle 14 Tage eine konkrete Übung, ein Regelfall aus der Praxis und ein ehrlicher Ausrüstungstipp. Mit der 54-auf-36-Checkliste als Startgeschenk.',
  updated: '2026-07-31',
  jsonLd: [faqBlock.jsonLd],
  body,
};
