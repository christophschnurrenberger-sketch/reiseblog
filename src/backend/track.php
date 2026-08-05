<?php
/**
 * Sammelpunkt der eigenen Reichweitenmessung.
 *
 * Nimmt Ereignisse der Website entgegen und schreibt sie zeilenweise in eine
 * Monatsdatei. Bewusst ohne Datenbank: laeuft damit auf jedem PHP-Webspace,
 * ohne Erweiterungen und ohne Einrichtung.
 *
 * Datenschutz – so ist es gebaut:
 *   - Es werden KEINE Cookies gesetzt und nichts im Browser gespeichert.
 *   - Die IP-Adresse wird NICHT gespeichert. Sie geht nur fluechtig in einen
 *     Hash ein, der mit einem taeglich wechselnden Zufallswert gebildet wird.
 *     Der Zufallswert des Vortags wird ueberschrieben – damit sind Besucher
 *     ueber Tagesgrenzen hinweg nicht mehr zusammenfuehrbar, auch nicht von uns.
 *   - Es entstehen keine geraeteuebergreifenden Profile.
 *   - Do-Not-Track wird respektiert.
 */

declare(strict_types=1);

$config = require __DIR__ . '/config.php';

/* ------------------------------------------------------------------ *
 * Antwort immer leer und schnell – die Messung darf die Seite nie bremsen
 * ------------------------------------------------------------------ */
function ende(int $status = 204): void
{
    http_response_code($status);
    exit;
}

/* ------------------------------------------------------------------ *
 * Vorpruefungen
 * ------------------------------------------------------------------ */

// Nur POST. Ein GET-Aufruf im Browser soll nichts anlegen.
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    ende(405);
}

// Do-Not-Track respektieren
if (!empty($config['dnt_respektieren'])) {
    $dnt = $_SERVER['HTTP_DNT'] ?? '';
    $gpc = $_SERVER['HTTP_SEC_GPC'] ?? '';
    if ($dnt === '1' || $gpc === '1') {
        ende();
    }
}

// Nur Anfragen von der eigenen Domain zaehlen
$herkunft = $_SERVER['HTTP_ORIGIN'] ?? '';
$erlaubt = $config['erlaubte_herkunft'] ?? [];
if ($erlaubt && $herkunft !== '' && !in_array(rtrim($herkunft, '/'), $erlaubt, true)) {
    ende(403);
}

// Bots aussortieren. Keine perfekte Liste, filtert aber den Grossteil.
$agent = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($agent === '' || preg_match('/bot|crawl|spider|slurp|curl|wget|headless|preview|monitor|scan|python-requests|facebookexternalhit|lighthouse/i', $agent)) {
    ende();
}

// Eigene Zugriffe ausschliessen
$ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '';
$ip = trim(explode(',', $ip)[0]);
if (in_array($ip, $config['eigene_ips'] ?? [], true)) {
    ende();
}

/* ------------------------------------------------------------------ *
 * Nutzdaten einlesen
 * ------------------------------------------------------------------ */

$roh = file_get_contents('php://input', false, null, 0, 4096); // harte Groessengrenze
$daten = json_decode((string) $roh, true);
if (!is_array($daten)) {
    ende(400);
}

/** Kuerzt und saeubert einen Textwert. */
function text($wert, int $max = 180): string
{
    if (!is_string($wert)) {
        return '';
    }
    $wert = preg_replace('/[\x00-\x1F\x7F]/u', '', $wert) ?? '';
    return mb_substr(trim($wert), 0, $max);
}

$typ = text($daten['typ'] ?? '', 24);
if (!in_array($typ, ['seitenaufruf', 'partnerlink', 'ereignis'], true)) {
    ende(400);
}

$pfad = text($daten['pfad'] ?? '/', 200);
// Nur Pfade der eigenen Seite, keine vollstaendigen URLs, keine Parameter
$pfad = parse_url($pfad, PHP_URL_PATH) ?: '/';
if ($pfad[0] !== '/') {
    $pfad = '/' . $pfad;
}

// Verweisquelle: nur der Hostname, nie die vollstaendige URL. Das genuegt
// fuer die Auswertung und vermeidet, dass Suchbegriffe mitgespeichert werden.
$verweis = '';
$verweisRoh = text($daten['verweis'] ?? '', 300);
if ($verweisRoh !== '') {
    $host = parse_url($verweisRoh, PHP_URL_HOST);
    if (is_string($host)) {
        $verweis = strtolower(preg_replace('/^www\./', '', $host) ?? '');
    }
}

/* ------------------------------------------------------------------ *
 * Besucherkennung ohne Cookie
 *
 * Der Tagesschluessel ist ein Zufallswert, der einmal taeglich neu erzeugt
 * und dabei ueberschrieben wird. Aus ihm, der IP und dem Browser entsteht
 * ein Hash. Weil der Schluessel des Vortags unwiederbringlich weg ist,
 * lassen sich Besuche verschiedener Tage nicht mehr verknuepfen.
 * ------------------------------------------------------------------ */

$ordner = $config['datenordner'];
if (!is_dir($ordner)) {
    @mkdir($ordner, 0750, true);
    // Ordner gegen direkten Zugriff sperren, falls er im Web-Verzeichnis liegt
    @file_put_contents($ordner . '/.htaccess', "Require all denied\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n");
    @file_put_contents($ordner . '/index.html', '');
}
if (!is_writable($ordner)) {
    ende(500);
}

function tagesschluessel(string $ordner): string
{
    $datei = $ordner . '/.tagesschluessel';
    $heute = gmdate('Y-m-d');

    if (is_file($datei)) {
        $inhalt = json_decode((string) @file_get_contents($datei), true);
        if (is_array($inhalt) && ($inhalt['datum'] ?? '') === $heute && !empty($inhalt['wert'])) {
            return (string) $inhalt['wert'];
        }
    }

    // Neuer Tag: frischer Zufallswert, alter wird ueberschrieben
    $wert = bin2hex(random_bytes(32));
    @file_put_contents($datei, json_encode(['datum' => $heute, 'wert' => $wert]), LOCK_EX);
    @chmod($datei, 0600);
    return $wert;
}

$besucher = substr(hash('sha256', tagesschluessel($ordner) . '|' . $ip . '|' . $agent), 0, 16);

/* ------------------------------------------------------------------ *
 * Ereignis zusammenstellen und anhaengen
 * ------------------------------------------------------------------ */

$zeile = [
    'z' => gmdate('c'),          // Zeitstempel
    't' => $typ,                 // Typ
    'p' => $pfad,                // Pfad
    'b' => $besucher,            // Besucher-Hash des Tages
];

if ($verweis !== '') {
    $zeile['v'] = $verweis;
}

if ($typ === 'partnerlink') {
    $zeile['ziel'] = text($daten['ziel'] ?? '', 80);
    $zeile['block'] = text($daten['block'] ?? '', 40);
}

if ($typ === 'ereignis') {
    $zeile['name'] = text($daten['name'] ?? '', 60);
    $zeile['wert'] = text($daten['wert'] ?? '', 80);
}

// Geraeteklasse statt exakter Aufloesung – gruppiert genuegt fuer die Auswertung
$breite = (int) ($daten['breite'] ?? 0);
if ($breite > 0) {
    $zeile['g'] = $breite < 768 ? 'mobil' : ($breite < 1180 ? 'tablet' : 'desktop');
}

/**
 * Die Datendatei traegt die Endung .php und beginnt mit einer Abbruchzeile.
 *
 * Grund: Ruft jemand die Datei direkt im Browser auf, fuehrt der Server sie
 * als PHP aus – und das Skript beendet sich sofort, ohne etwas auszugeben.
 * Die Daten sind dadurch geschuetzt, selbst wenn die .htaccess ignoriert wird
 * (etwa auf nginx) oder der Ordner im Web-Verzeichnis liegt.
 */
const SCHUTZZEILE = "<?php exit; ?>\n";

$datei = $ordner . '/' . gmdate('Y-m') . '.jsonl.php';
if (!is_file($datei)) {
    @file_put_contents($datei, SCHUTZZEILE, LOCK_EX);
}

@file_put_contents($datei, json_encode($zeile, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX);

ende();
