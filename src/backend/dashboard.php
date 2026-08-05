<?php
/**
 * Auswertung der eigenen Reichweitenmessung.
 *
 * Eine einzelne Datei, passwortgeschuetzt. Liest die Monatsdateien und
 * zeigt die Zahlen, die fuer eine Affiliate-Seite zaehlen – vor allem,
 * welche Artikel tatsaechlich zu Klicks auf Partnerlinks fuehren.
 */

declare(strict_types=1);
session_start();

$config = require __DIR__ . '/config.php';
$ordner = $config['datenordner'];

/* ------------------------------------------------------------------ *
 * Ersteinrichtung: Passwort-Hash erzeugen
 * ------------------------------------------------------------------ */
if (($config['passwort_hash'] ?? '') === 'BITTE_HASH_EINTRAGEN') {
    $hash = '';
    if (!empty($_POST['neues_passwort'])) {
        $hash = password_hash((string) $_POST['neues_passwort'], PASSWORD_DEFAULT);
    }
    ?><!DOCTYPE html><html lang="de"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="robots" content="noindex,nofollow"><title>Einrichtung</title>
    <?php stil(); ?></head><body><div class="wrap">
    <h1>Einrichtung</h1>
    <p class="hinweis">In <code>config.php</code> steht noch kein Passwort. Gib hier eines ein –
    du bekommst dann den Hash, den du in die Datei einträgst. Das Passwort selbst wird nirgends gespeichert.</p>
    <form method="post"><label>Wunschpasswort<input type="text" name="neues_passwort" required autofocus></label>
    <button type="submit">Hash erzeugen</button></form>
    <?php if ($hash !== ''): ?>
      <p class="hinweis">Trage das in <code>config.php</code> bei <code>passwort_hash</code> ein:</p>
      <pre><?= htmlspecialchars($hash, ENT_QUOTES) ?></pre>
    <?php endif; ?>
    </div></body></html><?php
    exit;
}

/* ------------------------------------------------------------------ *
 * Anmeldung
 * ------------------------------------------------------------------ */
if (isset($_GET['abmelden'])) {
    session_destroy();
    header('Location: ?');
    exit;
}

if (empty($_SESSION['f54_ok'])) {
    $fehler = '';
    if (isset($_POST['passwort'])) {
        // Kleine Bremse gegen Durchprobieren
        usleep(400000);
        if (password_verify((string) $_POST['passwort'], $config['passwort_hash'])) {
            session_regenerate_id(true);
            $_SESSION['f54_ok'] = true;
            header('Location: ?');
            exit;
        }
        $fehler = 'Passwort stimmt nicht.';
    }
    ?><!DOCTYPE html><html lang="de"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="robots" content="noindex,nofollow"><title>Auswertung</title>
    <?php stil(); ?></head><body><div class="wrap wrap--schmal">
    <h1>Auswertung</h1>
    <?php if ($fehler): ?><p class="fehler"><?= htmlspecialchars($fehler, ENT_QUOTES) ?></p><?php endif; ?>
    <form method="post"><label>Passwort<input type="password" name="passwort" required autofocus></label>
    <button type="submit">Anmelden</button></form>
    </div></body></html><?php
    exit;
}

/* ------------------------------------------------------------------ *
 * Daten laden
 * ------------------------------------------------------------------ */

$monat = preg_match('/^\d{4}-\d{2}$/', (string) ($_GET['monat'] ?? '')) ? $_GET['monat'] : gmdate('Y-m');

$monate = [];
foreach (glob($ordner . '/*.jsonl.php') ?: [] as $pfad) {
    $monate[] = basename($pfad, '.jsonl.php');
}
rsort($monate);

// Alte Monate nach Ablauf der Aufbewahrungsfrist entfernen
$behalten = (int) ($config['aufbewahrung_monate'] ?? 0);
if ($behalten > 0) {
    $grenze = gmdate('Y-m', strtotime("-{$behalten} months"));
    foreach ($monate as $m) {
        if ($m < $grenze) {
            @unlink($ordner . '/' . $m . '.jsonl.php');
        }
    }
    $monate = array_values(array_filter($monate, fn($m) => $m >= $grenze));
}

$ereignisse = [];
$datei = $ordner . '/' . $monat . '.jsonl.php';
if (is_file($datei)) {
    $fh = fopen($datei, 'r');
    if ($fh) {
        while (($zeile = fgets($fh)) !== false) {
            // Erste Zeile ist die PHP-Abbruchzeile, die die Datei vor
            // direktem Abruf schützt – sie enthält keine Daten.
            if ($zeile === '' || $zeile[0] !== '{') {
                continue;
            }
            $e = json_decode($zeile, true);
            if (is_array($e)) {
                $ereignisse[] = $e;
            }
        }
        fclose($fh);
    }
}

/* ------------------------------------------------------------------ *
 * Auswerten
 * ------------------------------------------------------------------ */

$aufrufe = 0;
$klicks = 0;
$besucherProTag = [];
$aufrufeProTag = [];
$seiten = [];
$verweise = [];
$geraete = [];
$klickZiele = [];
$klickSeiten = [];
$klickBloecke = [];
$sonstige = [];

foreach ($ereignisse as $e) {
    $tag = substr((string) ($e['z'] ?? ''), 0, 10);
    $typ = $e['t'] ?? '';

    if ($typ === 'seitenaufruf') {
        $aufrufe++;
        $aufrufeProTag[$tag] = ($aufrufeProTag[$tag] ?? 0) + 1;
        $besucherProTag[$tag][$e['b'] ?? ''] = true;
        $seiten[$e['p'] ?? '/'] = ($seiten[$e['p'] ?? '/'] ?? 0) + 1;
        if (!empty($e['v'])) {
            $verweise[$e['v']] = ($verweise[$e['v']] ?? 0) + 1;
        }
        if (!empty($e['g'])) {
            $geraete[$e['g']] = ($geraete[$e['g']] ?? 0) + 1;
        }
    } elseif ($typ === 'partnerlink') {
        $klicks++;
        $klickZiele[$e['ziel'] ?? '?'] = ($klickZiele[$e['ziel'] ?? '?'] ?? 0) + 1;
        $klickSeiten[$e['p'] ?? '/'] = ($klickSeiten[$e['p'] ?? '/'] ?? 0) + 1;
        $klickBloecke[$e['block'] ?? '?'] = ($klickBloecke[$e['block'] ?? '?'] ?? 0) + 1;
    } elseif ($typ === 'ereignis') {
        $name = ($e['name'] ?? '?') . ($e['wert'] ? ' · ' . $e['wert'] : '');
        $sonstige[$name] = ($sonstige[$name] ?? 0) + 1;
    }
}

$besucherGesamt = 0;
$besucherTage = [];
foreach ($besucherProTag as $tag => $menge) {
    $besucherTage[$tag] = count($menge);
    $besucherGesamt += count($menge);
}

arsort($seiten); arsort($verweise); arsort($klickZiele);
arsort($klickSeiten); arsort($klickBloecke); arsort($sonstige); arsort($geraete);
ksort($aufrufeProTag); ksort($besucherTage);

$quote = $aufrufe > 0 ? round($klicks / $aufrufe * 100, 1) : 0.0;

/** Kürzt lange Pfade für die Anzeige. */
function kurz(string $s, int $max = 46): string
{
    return mb_strlen($s) > $max ? mb_substr($s, 0, $max - 1) . '…' : $s;
}

function stil(): void
{
    ?><style>
    :root{--ink:#16261C;--gruen:#1E6B45;--rost:#9C4A2A;--linie:#E1DED5;--papier:#FAF9F5;--grau:#6E7A72}
    *{box-sizing:border-box}
    body{margin:0;background:var(--papier);color:#3F4A43;font:16px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
    .wrap{max-width:1100px;margin:0 auto;padding:32px 20px 64px}
    .wrap--schmal{max-width:420px}
    h1{font-family:Georgia,serif;color:var(--ink);font-size:1.9rem;margin:0 0 .3rem}
    h2{font-family:Georgia,serif;color:var(--ink);font-size:1.15rem;margin:0 0 .7rem;padding-bottom:.4rem;border-bottom:2px solid var(--ink)}
    a{color:var(--gruen)}
    .kopf{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:1rem;margin-bottom:1.5rem}
    .kennzahlen{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));border-top:2px solid var(--ink);margin-bottom:2rem}
    .kz{padding:.9rem 1rem .9rem 0}
    .kz+.kz{border-left:1px solid var(--linie);padding-left:1rem}
    .kz b{display:block;font-family:Georgia,serif;color:var(--ink);font-size:1.9rem;line-height:1}
    .kz span{display:block;color:var(--grau);font-size:.8rem;margin-top:.25rem}
    .raster{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:2rem;margin-bottom:2rem}
    table{width:100%;border-collapse:collapse;font-size:.9rem}
    th,td{text-align:left;padding:.45rem .6rem .45rem 0;border-bottom:1px solid var(--linie);vertical-align:top}
    th{color:var(--grau);font-size:.7rem;text-transform:uppercase;letter-spacing:.09em}
    td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
    .balken{background:var(--gruen);height:4px;display:block;margin-top:3px;opacity:.35}
    form{display:grid;gap:.8rem;margin-top:1rem}
    label{display:grid;gap:.3rem;font-size:.85rem;font-weight:600;color:var(--ink)}
    input{padding:.6rem .7rem;border:1px solid #C9C5B8;background:#fff;font:inherit}
    button{padding:.6rem 1.2rem;border:0;background:var(--gruen);color:#fff;font-weight:700;cursor:pointer}
    pre{background:#fff;border:1px solid var(--linie);padding:.8rem;overflow:auto;font-size:.8rem}
    .hinweis{color:var(--grau);font-size:.88rem}
    .fehler{color:#A8342B;font-weight:600}
    .leer{color:var(--grau);font-style:italic;font-size:.9rem}
    select{padding:.4rem;border:1px solid #C9C5B8;background:#fff;font:inherit}
    .tag{display:flex;align-items:center;gap:.5rem}
    .tag i{flex:1;height:6px;background:var(--gruen);opacity:.3;display:block}
    </style><?php
}

/** Gibt eine Rangliste als Tabelle aus. */
function liste(array $daten, string $spalte, int $limit = 12): void
{
    if (!$daten) {
        echo '<p class="leer">Noch keine Daten.</p>';
        return;
    }
    $max = max($daten);
    echo '<table><thead><tr><th>' . htmlspecialchars($spalte, ENT_QUOTES) . '</th><th class="n">Anzahl</th></tr></thead><tbody>';
    $i = 0;
    foreach ($daten as $name => $anzahl) {
        if ($i++ >= $limit) break;
        $breite = $max > 0 ? round($anzahl / $max * 100) : 0;
        echo '<tr><td>' . htmlspecialchars(kurz((string) $name), ENT_QUOTES)
           . '<span class="balken" style="width:' . $breite . '%"></span></td>'
           . '<td class="n">' . $anzahl . '</td></tr>';
    }
    echo '</tbody></table>';
}
?>
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Auswertung <?= htmlspecialchars($monat, ENT_QUOTES) ?></title>
<?php stil(); ?>
</head>
<body>
<div class="wrap">

  <div class="kopf">
    <div>
      <h1>Auswertung</h1>
      <p class="hinweis">Eigene Messung, keine Drittanbieter, keine Cookies.</p>
    </div>
    <div>
      <form method="get" style="display:flex;gap:.5rem;align-items:center;margin:0">
        <select name="monat" onchange="this.form.submit()">
          <?php foreach ($monate ?: [$monat] as $m): ?>
            <option value="<?= $m ?>"<?= $m === $monat ? ' selected' : '' ?>><?= $m ?></option>
          <?php endforeach; ?>
        </select>
        <noscript><button type="submit">Wechseln</button></noscript>
      </form>
      <p class="hinweis" style="margin-top:.5rem"><a href="?abmelden=1">Abmelden</a></p>
    </div>
  </div>

  <div class="kennzahlen">
    <div class="kz"><b><?= number_format($aufrufe, 0, ',', '.') ?></b><span>Seitenaufrufe</span></div>
    <div class="kz"><b><?= number_format($besucherGesamt, 0, ',', '.') ?></b><span>Besuche (Tagessumme)</span></div>
    <div class="kz"><b><?= number_format($klicks, 0, ',', '.') ?></b><span>Partnerlink-Klicks</span></div>
    <div class="kz"><b><?= str_replace('.', ',', (string) $quote) ?> %</b><span>Klickrate</span></div>
  </div>

  <h2>Partnerlink-Klicks – die Umsatzsicht</h2>
  <div class="raster">
    <div>
      <h2 style="border:0;font-size:.95rem;padding:0">Nach Seite</h2>
      <?php
      if ($klickSeiten) {
          $max = max($klickSeiten);
          echo '<table><thead><tr><th>Seite</th><th class="n">Klicks</th><th class="n">je 100 Aufrufe</th></tr></thead><tbody>';
          $i = 0;
          foreach ($klickSeiten as $p => $anzahl) {
              if ($i++ >= 12) break;
              $auf = $seiten[$p] ?? 0;
              $r = $auf > 0 ? round($anzahl / $auf * 100, 1) : null;
              $breite = $max > 0 ? round($anzahl / $max * 100) : 0;
              echo '<tr><td>' . htmlspecialchars(kurz((string) $p), ENT_QUOTES)
                 . '<span class="balken" style="width:' . $breite . '%"></span></td>'
                 . '<td class="n">' . $anzahl . '</td>'
                 . '<td class="n">' . ($r === null ? '–' : str_replace('.', ',', (string) $r)) . '</td></tr>';
          }
          echo '</tbody></table>';
      } else {
          echo '<p class="leer">Noch keine Klicks erfasst.</p>';
      }
      ?>
    </div>
    <div>
      <h2 style="border:0;font-size:.95rem;padding:0">Nach Ziel-Shop</h2>
      <?php liste($klickZiele, 'Shop', 10); ?>
      <h2 style="border:0;font-size:.95rem;padding:0;margin-top:1.5rem">Nach Platzierung</h2>
      <?php liste($klickBloecke, 'Element', 5); ?>
    </div>
  </div>

  <div class="raster">
    <div>
      <h2>Meistgelesene Seiten</h2>
      <?php liste($seiten, 'Seite', 15); ?>
    </div>
    <div>
      <h2>Verweisquellen</h2>
      <?php liste($verweise, 'Herkunft', 12); ?>
      <h2 style="margin-top:1.5rem">Geräte</h2>
      <?php liste($geraete, 'Klasse', 5); ?>
    </div>
  </div>

  <?php if ($sonstige): ?>
  <h2>Weitere Ereignisse</h2>
  <?php liste($sonstige, 'Ereignis', 15); ?>
  <?php endif; ?>

  <h2 style="margin-top:2rem">Verlauf</h2>
  <?php if ($aufrufeProTag): ?>
    <?php $maxTag = max($aufrufeProTag); ?>
    <table><thead><tr><th>Tag</th><th>Verlauf</th><th class="n">Aufrufe</th><th class="n">Besuche</th></tr></thead><tbody>
    <?php foreach ($aufrufeProTag as $tag => $anzahl): ?>
      <tr>
        <td style="white-space:nowrap"><?= htmlspecialchars($tag, ENT_QUOTES) ?></td>
        <td><span class="tag"><i style="width:<?= $maxTag > 0 ? round($anzahl / $maxTag * 100) : 0 ?>%"></i></span></td>
        <td class="n"><?= $anzahl ?></td>
        <td class="n"><?= $besucherTage[$tag] ?? 0 ?></td>
      </tr>
    <?php endforeach; ?>
    </tbody></table>
  <?php else: ?>
    <p class="leer">Für <?= htmlspecialchars($monat, ENT_QUOTES) ?> liegen noch keine Daten vor.</p>
  <?php endif; ?>

  <p class="hinweis" style="margin-top:2.5rem">
    „Besuche“ zählt eindeutige Besucher pro Tag und summiert diese Tageswerte. Da der
    Besucherschlüssel täglich neu vergeben wird, ist eine monatsweite Eindeutigkeit technisch
    nicht möglich – genau das ist die datenschutzfreundliche Eigenschaft dieser Messung.
  </p>

</div>
</body>
</html>
