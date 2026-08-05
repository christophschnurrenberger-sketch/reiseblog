'use strict';

/**
 * Ziel-URLs für Produktempfehlungen.
 *
 * Bewusst als **Kategorie- bzw. Suchlinks** angelegt, nicht als Deeplinks auf
 * einzelne Artikelnummern: Artikelnummern verschwinden, Kategorien bleiben.
 * Damit veraltet keine Empfehlung, und es entstehen keine toten Links.
 *
 * ANPASSEN NACH FREISCHALTUNG DEINER PARTNERPROGRAMME:
 * Ersetze die URLs hier durch die Kategorieseiten deiner Partnershops
 * (Golf House, all4golf, Golfshop.de …). Die Partner-IDs selbst stehen in
 * src/config.js – hier stehen nur die Ziele.
 */

const amazon = (query) => `https://www.amazon.de/s?k=${encodeURIComponent(query)}`;

const shops = {
  komplettsetHerren: amazon('golf komplettset herren graphit'),
  komplettsetDamen: amazon('golf komplettset damen graphit'),
  komplettsetLinks: amazon('golf komplettset linkshand'),
  halbsatz: amazon('golf halbsatz set anfänger'),
  eisensatz: amazon('golf eisensatz game improvement'),
  hybrid: amazon('golf hybrid rescue schläger'),
  fairwayholz: amazon('golf fairwayholz 5'),
  driver: amazon('golf driver anfänger'),
  sandWedge: amazon('golf sand wedge 56 grad'),
  gapWedge: amazon('golf gap wedge 52 grad'),
  putter: amazon('golf putter mallet'),

  baelleAnfaenger: amazon('golfbälle anfänger 2 piece'),
  lakeballs: amazon('lakeballs golfbälle'),
  baelleWeich: amazon('golfbälle soft low compression'),

  schuheSpikeless: amazon('golfschuhe spikeless herren'),
  schuheWasserdicht: amazon('golfschuhe wasserdicht'),

  standbag: amazon('golf standbag leicht'),
  cartbag: amazon('golf cartbag'),
  trolley: amazon('golf trolley 3 rad'),
  pencilbag: amazon('golf pencil bag'),

  polo: amazon('golf polo herren'),
  golfhose: amazon('golfhose herren'),
  regenjacke: amazon('golf regenjacke wasserdicht'),
  pullover: amazon('golf pullover windstopper'),

  handschuh: amazon('golfhandschuh cabretta leder'),
  tees: amazon('golf tees holz 70mm'),
  pitchgabel: amazon('pitchgabel golf'),
  entfernungsmesser: amazon('golf laser entfernungsmesser'),
  ballmarker: amazon('golf ballmarker'),
  handtuch: amazon('golf handtuch karabiner'),
  regenschirm: amazon('golf regenschirm sturmfest'),

  // Kaufberatung: Technik
  laserEntfernungsmesser: amazon('golf laser entfernungsmesser slope'),
  gpsEntfernungsmesser: amazon('golf gps entfernungsmesser handheld'),
  golfuhr: amazon('golf gps uhr'),
  golfuhrEinsteiger: amazon('golf gps uhr einsteiger'),
  launchMonitor: amazon('golf launch monitor'),
  launchMonitorRadar: amazon('golf launch monitor radar portable'),
  abschlagmatte: amazon('golf abschlagmatte studio'),
  simulatorNetz: amazon('golf simulator netz screen'),
  beamerKurzdistanz: amazon('kurzdistanz beamer full hd'),

  // Kaufberatung: Schläger
  driverHoherLoft: amazon('golf driver 12 grad regular'),
  eisenGameImprovement: amazon('golf eisensatz game improvement graphit'),
  eisenHybrid: amazon('golf hybrid eisensatz'),
  putterBlade: amazon('golf putter blade'),
  putterMallet: amazon('golf putter mallet einsteiger'),
  wedgeSet: amazon('golf wedge set 52 56'),

  // Kaufberatung: Zubehör
  trolleyElektro: amazon('elektro golf trolley'),
  trolley4Rad: amazon('golf trolley 4 rad'),

  puttingmatte: amazon('putting matte indoor'),
  schlagnetz: amazon('golf abschlagnetz garten'),
  schwungtrainer: amazon('golf schwungtrainer'),
  impactbag: amazon('golf impact bag'),
  alignmentsticks: amazon('golf alignment sticks'),
  chippingnetz: amazon('golf chipping netz'),
};

module.exports = { shops, amazon };
