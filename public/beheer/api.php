<?php
/**
 * Mazel Automotives — beheerpagina (API).
 *
 * Opslaan gaat via GitHub: deze code zet de gewijzigde autos.json en nieuwe foto's
 * als commit op de branch fix-live. Een GitHub Action bouwt daarna de website en zet
 * het resultaat (mazel-live.zip) op de branch live. Daarna haalt "ophalen" die zip op
 * en zet hem in httpdocs.
 *
 * Instellingen (wachtwoord-hash en GitHub-sleutel) staan BUITEN httpdocs,
 * in de map mazel-beheer naast httpdocs. Die map wordt nooit uitgeserveerd.
 */

declare(strict_types=1);

const EIGENAAR   = 'hayder-dev';
const REPO       = 'Mazel-Automotive';
const BRON       = 'fix-live';
const LIVE       = 'live';
const SETUP_HASH = '4e80a5220e21b579edf84ea2b60bd94fc4915c9aa70f23235ddb9d8337b415e8';
const MAX_FOTO   = 8 * 1024 * 1024;
const GEBRUIKER  = 'info@mazelautomotive.nl';

// Alleen voor lokaal testen (op de server zijn deze variabelen niet gezet)
$API = getenv('MAZEL_TEST_API') ?: 'https://api.github.com';
$RAW = getenv('MAZEL_TEST_RAW') ?: 'https://raw.githubusercontent.com';

$BASIS = getenv('MAZEL_TEST_BASIS') ?: dirname(__DIR__, 2) . '/mazel-beheer';
$WEB   = dirname(__DIR__);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

@set_time_limit(300);
if (!is_dir($BASIS)) {
    @mkdir($BASIS, 0700, true);
}

// ── Hulpfuncties ─────────────────────────────────────────────

function antwoord(array $data, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fout(string $melding, int $code = 400): void
{
    antwoord(['fout' => $melding], $code);
}

function config(): array
{
    global $BASIS;
    $f = "$BASIS/config.json";
    if (!is_file($f)) {
        return [];
    }
    $c = json_decode((string) file_get_contents($f), true);
    return is_array($c) ? $c : [];
}

function configOpslaan(array $c): void
{
    global $BASIS;
    $f = "$BASIS/config.json";
    file_put_contents($f, json_encode($c, JSON_PRETTY_PRINT), LOCK_EX);
    @chmod($f, 0600);
}

function ipSleutel(): string
{
    return hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|mazel');
}

/** Eenvoudige limiet per IP: $max pogingen per $venster seconden. */
function limiet(string $soort, int $max, int $venster): bool
{
    global $BASIS;
    $dir = "$BASIS/limiet";
    @mkdir($dir, 0700, true);
    $f = "$dir/$soort-" . ipSleutel();
    $nu = time();
    $lijst = is_file($f) ? array_filter(array_map('intval', explode(',', (string) file_get_contents($f))), fn($t) => $t > $nu - $venster) : [];
    if (count($lijst) >= $max) {
        return false;
    }
    $lijst[] = $nu;
    file_put_contents($f, implode(',', $lijst), LOCK_EX);
    return true;
}

function sessieStarten(): void
{
    session_name('mazel_beheer');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/beheer/', 'secure' => !getenv('MAZEL_TEST_API'), 'httponly' => true, 'samesite' => 'Strict']);
    session_start();
    // Na 8 uur opnieuw inloggen
    if (!empty($_SESSION['ingelogd']) && time() - ($_SESSION['sinds'] ?? 0) > 8 * 3600) {
        $_SESSION = [];
    }
}

function ingelogd(): bool
{
    return !empty($_SESSION['ingelogd']);
}

function vereisInlog(): void
{
    if (!ingelogd()) {
        fout('Je bent niet (meer) ingelogd.', 401);
    }
}

function vereisCsrf(): void
{
    $t = $_SERVER['HTTP_X_CSRF'] ?? '';
    if (!ingelogd() || !is_string($t) || !hash_equals($_SESSION['csrf'] ?? '', $t)) {
        fout('Sessie verlopen. Ververs de pagina.', 403);
    }
}

function invoer(): array
{
    $ruw = file_get_contents('php://input');
    $d = json_decode((string) $ruw, true);
    return is_array($d) ? $d : [];
}

/** HTTP-verzoek (GitHub API of downloads). Geeft [status, body] terug. */
function http(string $methode, string $url, ?array $json = null, ?string $token = null, ?string $naarBestand = null): array
{
    $kop = ['User-Agent: mazel-beheer', 'Accept: application/vnd.github+json', 'X-GitHub-Api-Version: 2022-11-28'];
    if ($token) {
        $kop[] = 'Authorization: Bearer ' . $token;
    }
    $ch = curl_init($url);
    $opties = [
        CURLOPT_CUSTOMREQUEST  => $methode,
        CURLOPT_HTTPHEADER     => $kop,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_TIMEOUT        => 180,
        CURLOPT_CONNECTTIMEOUT => 15,
    ];
    if ($json !== null) {
        $opties[CURLOPT_POSTFIELDS] = json_encode($json, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        $opties[CURLOPT_HTTPHEADER][] = 'Content-Type: application/json';
    }
    $fh = null;
    if ($naarBestand) {
        $fh = fopen($naarBestand, 'wb');
        $opties[CURLOPT_FILE] = $fh;
    } else {
        $opties[CURLOPT_RETURNTRANSFER] = true;
    }
    curl_setopt_array($ch, $opties);
    $body = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $err = curl_error($ch);
    curl_close($ch);
    if ($fh) {
        fclose($fh);
    }
    if ($status === 0) {
        fout('Geen verbinding met GitHub: ' . $err, 502);
    }
    return [$status, $naarBestand ? '' : (string) $body];
}

function gh(string $methode, string $pad, ?array $json = null): array
{
    $token = config()['token'] ?? '';
    if (!$token) {
        fout('Er is nog geen GitHub-sleutel ingesteld.', 500);
    }
    [$s, $b] = http($methode, $GLOBALS['API'] . '/repos/' . EIGENAAR . '/' . REPO . $pad, $json, $token);
    $d = json_decode($b, true);
    if ($s === 401) {
        fout('De GitHub-sleutel werkt niet (meer). Stel een nieuwe in via Instellingen.', 502);
    }
    if ($s === 403 && str_contains((string) ($d['message'] ?? ''), 'not accessible by personal access token')) {
        $wat = str_contains($pad, '/actions/') ? 'Actions op “Read-only”' : 'Contents op “Read and write”';
        fout('De GitHub-sleutel heeft niet genoeg rechten. Zet bij de sleutel op GitHub ' . $wat . ' (Settings → Developer settings → Fine-grained tokens → Mazel beheer → Edit).', 502);
    }
    if ($s >= 400) {
        fout('GitHub gaf een fout (' . $s . '): ' . ($d['message'] ?? 'onbekend'), 502);
    }
    return is_array($d) ? $d : [];
}

function huidigeAutos(): array
{
    $ref = gh('GET', '/git/ref/heads/' . BRON);
    $kop = $ref['object']['sha'];
    $bestand = gh('GET', '/contents/data/autos.json?ref=' . $kop);
    $autos = json_decode(base64_decode($bestand['content']), true);
    if (!is_array($autos)) {
        fout('autos.json kon niet gelezen worden.', 500);
    }
    return [$kop, $autos];
}

function slugMaken(string $t): string
{
    $t = strtolower(iconv('UTF-8', 'ASCII//TRANSLIT', $t) ?: $t);
    $t = preg_replace('/[^a-z0-9]+/', '-', $t);
    return trim(substr($t, 0, 70), '-');
}

function tekst($v, int $max): ?string
{
    if (!is_string($v)) {
        return null;
    }
    $v = trim(str_replace("\r\n", "\n", $v));
    if ($v === '') {
        return null;
    }
    return mb_substr($v, 0, $max);
}

function getal($v, int $min, int $max): ?int
{
    if ($v === null || $v === '') {
        return null;
    }
    if (!is_numeric($v)) {
        return null;
    }
    $n = (int) round((float) $v);
    return ($n < $min || $n > $max) ? null : $n;
}

/** Controleert en ordent de velden van een auto zoals de website ze verwacht. */
function autoOpschonen(array $in, string $slug, array $fotos): array
{
    $a = ['slug' => $slug];
    $soort = in_array($in['soort'] ?? '', ['motor', 'boot', 'set'], true) ? $in['soort'] : null;
    if ($soort) {
        $a['soort'] = $soort;
    }
    $a['merk'] = tekst($in['merk'] ?? '', 60) ?? fout('Vul het merk in.');
    $a['model'] = tekst($in['model'] ?? '', 90) ?? fout('Vul het model in.');
    if ($v = getal($in['bouwjaar'] ?? null, 1900, 2100)) {
        $a['bouwjaar'] = $v;
    }
    if (!empty($in['kmOpAanvraag'])) {
        $a['kmOpAanvraag'] = true;
    } elseif (($v = getal($in['km'] ?? null, 0, 2000000)) !== null) {
        $a['km'] = $v;
    }
    foreach (['brandstof' => 40, 'transmissie' => 60] as $k => $max) {
        if ($v = tekst($in[$k] ?? '', $max)) {
            $a[$k] = $v;
        }
    }
    if ($v = getal($in['vermogen'] ?? null, 1, 3000)) {
        $a['vermogen'] = $v;
    }
    foreach (['kleur' => 60, 'apk' => 40] as $k => $max) {
        if ($v = tekst($in[$k] ?? '', $max)) {
            $a[$k] = $v;
        }
    }
    $a['prijs'] = getal($in['prijs'] ?? null, 1, 10000000);
    if (!empty($in['opBestelling'])) {
        $a['opBestelling'] = true;
    }
    $a['fotos'] = $fotos;
    if ($v = tekst($in['ondertitel'] ?? '', 160)) {
        $a['ondertitel'] = $v;
    }
    if ($v = tekst($in['omschrijving'] ?? '', 12000)) {
        $a['omschrijving'] = $v;
    }
    $opties = [];
    foreach ((array) ($in['opties'] ?? []) as $o) {
        if (($o = tekst($o, 120)) !== null) {
            $opties[] = $o;
        }
    }
    if ($opties) {
        $a['opties'] = array_slice($opties, 0, 60);
    }
    if (!empty($in['uitgelicht'])) {
        $a['uitgelicht'] = true;
    }
    if (!empty($in['verkocht'])) {
        $a['verkocht'] = true;
    }
    return $a;
}

/** Eén commit maken met meerdere wijzigingen. $wijzigingen: pad => inhoud (string) of null (verwijderen). */
function commit(string $kop, array $wijzigingen, string $bericht): string
{
    $basis = gh('GET', '/git/commits/' . $kop);
    $tree = [];
    foreach ($wijzigingen as $pad => $inhoud) {
        if ($inhoud === null) {
            $tree[] = ['path' => $pad, 'mode' => '100644', 'type' => 'blob', 'sha' => null];
            continue;
        }
        $blob = gh('POST', '/git/blobs', ['content' => base64_encode($inhoud), 'encoding' => 'base64']);
        $tree[] = ['path' => $pad, 'mode' => '100644', 'type' => 'blob', 'sha' => $blob['sha']];
    }
    $nieuweTree = gh('POST', '/git/trees', ['base_tree' => $basis['tree']['sha'], 'tree' => $tree]);
    $c = gh('POST', '/git/commits', ['message' => $bericht, 'tree' => $nieuweTree['sha'], 'parents' => [$kop]]);
    gh('PATCH', '/git/refs/heads/' . BRON, ['sha' => $c['sha'], 'force' => false]);
    return $c['sha'];
}

function bestandenInMap(string $kop, string $map): array
{
    $t = gh('GET', '/git/trees/' . $kop . '?recursive=1');
    $uit = [];
    foreach ($t['tree'] ?? [] as $e) {
        if ($e['type'] === 'blob' && str_starts_with($e['path'], $map)) {
            $uit[] = $e['path'];
        }
    }
    return $uit;
}

function stagingMap(): string
{
    global $BASIS;
    $d = "$BASIS/staging/" . hash('sha256', session_id());
    @mkdir($d, 0700, true);
    return $d;
}

function autosJson(array $autos): string
{
    return json_encode(array_values($autos), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
}

// ── Live zetten: nieuwe build van de branch live ophalen ──────

function ophalen(string $liveSha): array
{
    global $BASIS, $WEB;
    if (!preg_match('/^[0-9a-f]{40}$/', $liveSha)) {
        fout('Ongeldige versie.');
    }
    // Alleen een build die nu echt bovenaan de branch live staat (geen willekeurige commit).
    $ref = gh('GET', '/git/ref/heads/' . LIVE);
    if (($ref['object']['sha'] ?? '') !== $liveSha) {
        return ['status' => 'verouderd'];
    }
    $huidig = is_file("$BASIS/live.txt") ? trim((string) file_get_contents("$BASIS/live.txt")) : '';
    if ($huidig === $liveSha) {
        return ['status' => 'al-live'];
    }
    $slot = fopen("$BASIS/ophalen.lock", 'c');
    if (!flock($slot, LOCK_EX | LOCK_NB)) {
        return ['status' => 'bezig'];
    }
    $tmp = "$BASIS/tmp";
    verwijderMap($tmp);
    @mkdir($tmp, 0700, true);
    $zip = "$tmp/live.zip";
    [$s] = http('GET', $GLOBALS['RAW'] . '/' . EIGENAAR . '/' . REPO . '/' . $liveSha . '/mazel-live.zip', null, null, $zip);
    if ($s !== 200 || filesize($zip) < 100000) {
        fout('Downloaden van de nieuwe versie mislukt (' . $s . ').', 502);
    }
    $za = new ZipArchive();
    if ($za->open($zip) !== true) {
        fout('De nieuwe versie is geen geldige zip.', 502);
    }
    $nieuw = [];
    for ($i = 0; $i < $za->numFiles; $i++) {
        $naam = $za->getNameIndex($i);
        if (str_ends_with($naam, '/')) {
            continue;
        }
        if (str_contains($naam, '..') || str_starts_with($naam, '/') || str_contains($naam, '\\') || str_contains($naam, "\0")) {
            fout('Ongeldig bestand in de zip: ' . $naam, 502);
        }
        $nieuw[] = $naam;
    }
    if (!in_array('index.html', $nieuw, true) || !in_array('.htaccess', $nieuw, true)) {
        fout('De nieuwe versie is onvolledig.', 502);
    }
    $uitpak = "$tmp/nieuw";
    if (!$za->extractTo($uitpak)) {
        fout('Uitpakken mislukt.', 500);
    }
    $za->close();
    // Bestanden één voor één op hun plek zetten (rename is per bestand direct).
    foreach ($nieuw as $naam) {
        $doel = "$WEB/$naam";
        @mkdir(dirname($doel), 0755, true);
        if (!@rename("$uitpak/$naam", $doel)) {
            copy("$uitpak/$naam", $doel);
        }
        @chmod($doel, 0644);
    }
    // Bestanden van de vorige versie die er nu niet meer in zitten opruimen (bijv. verkochte auto's).
    $manifest = "$BASIS/manifest.json";
    $oud = is_file($manifest) ? (json_decode((string) file_get_contents($manifest), true) ?: []) : [];
    $weg = 0;
    $houden = array_flip($nieuw);
    foreach ($oud as $naam) {
        if (!isset($houden[$naam]) && !str_contains($naam, '..') && is_file("$WEB/$naam")) {
            @unlink("$WEB/$naam");
            $weg++;
        }
    }
    file_put_contents($manifest, json_encode($nieuw));
    file_put_contents("$BASIS/live.txt", $liveSha);
    verwijderMap($tmp);
    flock($slot, LOCK_UN);
    return ['status' => 'live', 'bestanden' => count($nieuw), 'opgeruimd' => $weg];
}

function verwijderMap(string $d): void
{
    if (!is_dir($d)) {
        return;
    }
    $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($d, FilesystemIterator::SKIP_DOTS), RecursiveIteratorIterator::CHILD_FIRST);
    foreach ($it as $f) {
        $f->isDir() ? @rmdir($f->getPathname()) : @unlink($f->getPathname());
    }
    @rmdir($d);
}

// ── Acties ───────────────────────────────────────────────────

$actie = $_GET['actie'] ?? '';
$post = $_SERVER['REQUEST_METHOD'] === 'POST';

// Aangeroepen door de GitHub Action na elke build. Zet alleen de officiële nieuwste build live.
if ($actie === 'ophalen') {
    if (!$post || !limiet('ophalen', 30, 3600)) {
        fout('Te veel verzoeken.', 429);
    }
    antwoord(ophalen((string) ($_GET['live'] ?? '')));
}

sessieStarten();

if ($actie === 'staat') {
    $c = config();
    if (ingelogd() && empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    antwoord(['ingesteld' => !empty($c['hash']), 'ingelogd' => ingelogd(), 'csrf' => ingelogd() ? $_SESSION['csrf'] : null, 'gebruiker' => GEBRUIKER, 'server' => ['curl' => function_exists('curl_init'), 'zip' => class_exists('ZipArchive'), 'gd' => function_exists('imagecreatefromjpeg')]]);
}

if ($actie === 'instellen' && $post) {
    $c = config();
    if (!empty($c['hash'])) {
        fout('De beheerpagina is al ingesteld.', 403);
    }
    if (!limiet('instellen', 5, 3600)) {
        fout('Te veel pogingen. Probeer het over een uur opnieuw.', 429);
    }
    $d = invoer();
    $code = strtoupper(trim((string) ($d['code'] ?? '')));
    if (!hash_equals(SETUP_HASH, hash('sha256', $code))) {
        fout('De instelcode klopt niet.', 403);
    }
    $ww = (string) ($d['wachtwoord'] ?? '');
    if (mb_strlen($ww) < 10) {
        fout('Kies een wachtwoord van minstens 10 tekens.');
    }
    $token = trim((string) ($d['token'] ?? ''));
    [$s, $b] = http('GET', $GLOBALS['API'] . '/repos/' . EIGENAAR . '/' . REPO, null, $token);
    $repo = json_decode($b, true);
    if ($s !== 200 || empty($repo['permissions']['push'])) {
        fout('De GitHub-sleutel werkt niet of mag niet schrijven in de repository.');
    }
    configOpslaan(['hash' => password_hash($ww, PASSWORD_DEFAULT), 'token' => $token, 'sinds' => date('c')]);
    session_regenerate_id(true);
    $_SESSION = ['ingelogd' => true, 'sinds' => time(), 'csrf' => bin2hex(random_bytes(32))];
    antwoord(['ok' => true, 'csrf' => $_SESSION['csrf']]);
}

if ($actie === 'inloggen' && $post) {
    if (!limiet('inloggen', 6, 900)) {
        fout('Te veel pogingen. Probeer het over een kwartier opnieuw.', 429);
    }
    $c = config();
    $d = invoer();
    $ww = (string) ($d['wachtwoord'] ?? '');
    $naam = strtolower(trim((string) ($d['gebruiker'] ?? '')));
    $naamOk = hash_equals(GEBRUIKER, $naam);
    if (empty($c['hash']) || !password_verify($ww, $c['hash']) || !$naamOk) {
        usleep(400000);
        fout('Gebruikersnaam of wachtwoord klopt niet.', 403);
    }
    session_regenerate_id(true);
    $_SESSION = ['ingelogd' => true, 'sinds' => time(), 'csrf' => bin2hex(random_bytes(32))];
    antwoord(['ok' => true, 'csrf' => $_SESSION['csrf']]);
}

if ($actie === 'uitloggen' && $post) {
    $_SESSION = [];
    session_destroy();
    antwoord(['ok' => true]);
}

// Vanaf hier alleen ingelogd.
vereisInlog();

if ($actie === 'autos') {
    [$kop, $autos] = huidigeAutos();
    $live = is_file("$BASIS/live.txt") ? trim((string) file_get_contents("$BASIS/live.txt")) : null;
    antwoord(['kop' => $kop, 'autos' => $autos, 'live' => $live]);
}

if ($actie === 'foto' && $post) {
    vereisCsrf();
    $f = $_FILES['foto'] ?? null;
    if (!$f || $f['error'] !== UPLOAD_ERR_OK || $f['size'] > MAX_FOTO) {
        fout('Foto uploaden mislukt (maximaal 8 MB).');
    }
    $info = @getimagesize($f['tmp_name']);
    if (!$info || $info[2] !== IMAGETYPE_JPEG || $info[0] < 400 || $info[0] > 4000 || $info[1] > 4000) {
        fout('Alleen JPG-foto’s tussen 400 en 4000 pixels.');
    }
    $id = bin2hex(random_bytes(8));
    $doel = stagingMap() . "/$id.jpg";
    // Opnieuw opslaan zonder metadata (geen GPS-locatie of andere EXIF-gegevens)
    if (function_exists('imagecreatefromjpeg') && ($im = @imagecreatefromjpeg($f['tmp_name']))) {
        imagejpeg($im, $doel, 86);
        imagedestroy($im);
    } else {
        move_uploaded_file($f['tmp_name'], $doel);
    }
    antwoord(['id' => $id]);
}

if ($actie === 'opslaan' && $post) {
    vereisCsrf();
    $d = invoer();
    $in = is_array($d['auto'] ?? null) ? $d['auto'] : fout('Geen gegevens ontvangen.');
    [$kop, $autos] = huidigeAutos();
    $oudSlug = is_string($d['slug'] ?? null) ? $d['slug'] : null;
    $index = null;
    foreach ($autos as $i => $a) {
        if ($oudSlug !== null && $a['slug'] === $oudSlug) {
            $index = $i;
        }
    }
    if ($oudSlug !== null && $index === null) {
        fout('Deze auto bestaat niet meer. Ververs de pagina.', 409);
    }
    if ($index !== null) {
        $slug = $oudSlug;
    } else {
        $slug = slugMaken(($in['merk'] ?? '') . ' ' . ($in['model'] ?? '') . ' ' . ($in['bouwjaar'] ?? ''));
        if (strlen($slug) < 3) {
            fout('Vul merk en model in.');
        }
        $basis = $slug;
        $n = 2;
        while (in_array($slug, array_column($autos, 'slug'), true)) {
            $slug = $basis . '-' . $n++;
        }
    }
    $wijzigingen = [];
    $fotos = [];
    $staging = stagingMap();
    $oudeFotos = $index !== null ? ($autos[$index]['fotos'] ?? []) : [];
    $stempel = base_convert((string) time(), 10, 36);
    foreach ((array) ($d['fotos'] ?? []) as $n => $f) {
        if (($f['type'] ?? '') === 'bestaand' && in_array($f['pad'] ?? '', $oudeFotos, true)) {
            $fotos[] = $f['pad'];
        } elseif (($f['type'] ?? '') === 'nieuw' && preg_match('/^[0-9a-f]{16}$/', (string) ($f['id'] ?? ''))) {
            $bron = "$staging/{$f['id']}.jpg";
            if (!is_file($bron)) {
                fout('Een nieuwe foto is niet meer beschikbaar. Voeg hem opnieuw toe.', 409);
            }
            $pad = sprintf('/images/%s/%s-%02d.jpg', $slug, $stempel, $n + 1);
            $wijzigingen['public' . $pad] = (string) file_get_contents($bron);
            $fotos[] = $pad;
        }
    }
    if (count($fotos) > 60) {
        fout('Maximaal 60 foto’s per auto.');
    }
    // Weggehaalde foto's (en hun WebP-versies) uit de repository verwijderen
    $bestaand = $index !== null ? array_flip(bestandenInMap($kop, "public/images/$slug/")) : [];
    foreach (array_diff($oudeFotos, $fotos) as $weg) {
        if (!str_starts_with($weg, "/images/$slug/")) {
            continue; // foto's buiten de eigen map laten we staan
        }
        $stam = 'public' . substr($weg, 0, -4);
        foreach (["$stam.jpg", "$stam.webp", "$stam-800.webp"] as $p) {
            if (isset($bestaand[$p])) {
                $wijzigingen[$p] = null;
            }
        }
    }
    $auto = autoOpschonen($in, $slug, $fotos);
    // "Uitgelicht" mag maar bij één auto tegelijk aan staan
    if (!empty($auto['uitgelicht'])) {
        foreach ($autos as &$a) {
            unset($a['uitgelicht']);
        }
        unset($a);
    }
    if ($index !== null) {
        $autos[$index] = $auto;
    } else {
        // Nieuwe auto bovenaan de te-koop-lijst zetten
        array_unshift($autos, $auto);
    }
    $wijzigingen['data/autos.json'] = autosJson($autos);
    $naam = trim($auto['merk'] . ' ' . $auto['model'] . ' ' . ($auto['bouwjaar'] ?? ''));
    $sha = commit($kop, $wijzigingen, ($index !== null ? 'Beheer: ' . $naam . ' bijgewerkt' : 'Beheer: ' . $naam . ' toegevoegd'));
    verwijderMap($staging);
    antwoord(['ok' => true, 'sha' => $sha, 'slug' => $slug]);
}

if ($actie === 'verwijderen' && $post) {
    vereisCsrf();
    $slug = (string) (invoer()['slug'] ?? '');
    [$kop, $autos] = huidigeAutos();
    $over = array_values(array_filter($autos, fn($a) => $a['slug'] !== $slug));
    if (count($over) === count($autos) || !preg_match('/^[a-z0-9-]+$/', $slug)) {
        fout('Auto niet gevonden.', 404);
    }
    $wijzigingen = ['data/autos.json' => autosJson($over)];
    foreach (bestandenInMap($kop, "public/images/$slug/") as $p) {
        $wijzigingen[$p] = null;
    }
    $weg = current(array_filter($autos, fn($a) => $a['slug'] === $slug));
    $sha = commit($kop, $wijzigingen, 'Beheer: ' . trim($weg['merk'] . ' ' . $weg['model']) . ' verwijderd');
    antwoord(['ok' => true, 'sha' => $sha]);
}

if ($actie === 'voortgang') {
    $sha = (string) ($_GET['sha'] ?? '');
    if (!preg_match('/^[0-9a-f]{40}$/', $sha)) {
        fout('Ongeldige versie.');
    }
    $runs = gh('GET', '/actions/runs?head_sha=' . $sha . '&per_page=5');
    $run = $runs['workflow_runs'][0] ?? null;
    if (!$run) {
        antwoord(['fase' => 'wachten']);
    }
    if ($run['status'] !== 'completed') {
        antwoord(['fase' => 'bouwen']);
    }
    if ($run['conclusion'] !== 'success') {
        antwoord(['fase' => 'mislukt', 'link' => $run['html_url']]);
    }
    $ref = gh('GET', '/git/ref/heads/' . LIVE);
    $liveSha = $ref['object']['sha'];
    $versie = gh('GET', '/contents/versie.txt?ref=' . $liveSha);
    if (trim(base64_decode($versie['content'] ?? '')) !== $sha) {
        // Er staat al een nieuwere build klaar (bijv. twee keer snel na elkaar opgeslagen)
        antwoord(['fase' => 'nieuwer', 'live' => $liveSha]);
    }
    antwoord(['fase' => 'gebouwd', 'live' => $liveSha]);
}

if ($actie === 'livezetten' && $post) {
    vereisCsrf();
    antwoord(ophalen((string) (invoer()['live'] ?? '')));
}

if ($actie === 'sleutel' && $post) {
    vereisCsrf();
    $d = invoer();
    $c = config();
    if (!password_verify((string) ($d['wachtwoord'] ?? ''), $c['hash'] ?? '')) {
        fout('Huidig wachtwoord klopt niet.', 403);
    }
    if (!empty($d['token'])) {
        $token = trim((string) $d['token']);
        [$s, $b] = http('GET', $GLOBALS['API'] . '/repos/' . EIGENAAR . '/' . REPO, null, $token);
        $repo = json_decode($b, true);
        if ($s !== 200 || empty($repo['permissions']['push'])) {
            fout('De nieuwe GitHub-sleutel werkt niet of mag niet schrijven.');
        }
        $c['token'] = $token;
    }
    if (!empty($d['nieuwWachtwoord'])) {
        if (mb_strlen((string) $d['nieuwWachtwoord']) < 10) {
            fout('Kies een wachtwoord van minstens 10 tekens.');
        }
        $c['hash'] = password_hash((string) $d['nieuwWachtwoord'], PASSWORD_DEFAULT);
    }
    configOpslaan($c);
    antwoord(['ok' => true]);
}

fout('Onbekende actie.', 404);
