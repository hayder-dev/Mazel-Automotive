<?php
/**
 * Mazel Automotives — verstuurt de formulieren van de website per e-mail.
 * Draait op de gewone PHP van Cloud86. Pas alleen $ontvanger aan als het e-mailadres verandert.
 */

$ontvanger = 'info@mazelautomotive.nl';
$afzender  = 'info@mazelautomotive.nl'; // moet een adres op je eigen domein zijn

$formulieren = [
    'inruil' => [
        'onderwerp' => 'Inruilaanvraag',
        'terug'     => '/inruilen/',
        'velden'    => [
            'kenteken'  => 'Kenteken',
            'rdw'       => 'RDW-gegevens',
            'km'        => 'Kilometerstand',
            'schade'    => 'Schade',
            'onderhoud' => 'Onderhoudshistorie',
            'sleutels'  => 'Aantal sleutels',
            'gebreken'  => 'Technische gebreken',
            'opmerking' => 'Opmerkingen',
            'naam'      => 'Naam',
            'telefoon'  => 'Telefoon',
            'email'     => 'E-mail',
        ],
        'verplicht' => ['kenteken', 'naam', 'telefoon'],
    ],
    'import' => [
        'onderwerp' => 'Importaanvraag',
        'terug'     => '/import/',
        'velden'    => [
            'merk'        => 'Merk',
            'model'       => 'Model',
            'brandstof'   => 'Brandstof',
            'transmissie' => 'Transmissie',
            'budget'      => 'Budget tot (€)',
            'bouwjaar'    => 'Bouwjaar vanaf',
            'kmmax'       => 'Max. kilometerstand',
            'kleur'       => 'Kleur',
            'opties'      => 'Uitvoering / opties',
            'naam'        => 'Naam',
            'telefoon'    => 'Telefoon',
            'email'       => 'E-mail',
        ],
        'verplicht' => ['merk', 'naam', 'telefoon'],
    ],
    'afspraak' => [
        'onderwerp' => 'Afspraakverzoek',
        'terug'     => '/voorraad/',
        'velden'    => [
            'soort'     => 'Soort afspraak',
            'auto'      => 'Auto',
            'datum'     => 'Voorkeursdatum',
            'tijd'      => 'Voorkeurstijd',
            'naam'      => 'Naam',
            'telefoon'  => 'Telefoon',
            'email'     => 'E-mail',
            'opmerking' => 'Opmerking',
        ],
        'verplicht' => ['naam', 'telefoon', 'datum'],
    ],
    'contact' => [
        'onderwerp' => 'Contactbericht',
        'terug'     => '/contact/',
        'velden'    => [
            'naam'     => 'Naam',
            'telefoon' => 'Telefoon',
            'email'    => 'E-mail',
            'bericht'  => 'Bericht',
        ],
        'verplicht' => ['naam', 'bericht'],
    ],
];

function ga_naar($pad) {
    header('Location: ' . $pad, true, 303);
    exit;
}

function schoon($waarde, $max = 2000, $meerdereRegels = false) {
    $waarde = trim((string) $waarde);
    $waarde = strip_tags($waarde);
    if (!$meerdereRegels) {
        $waarde = preg_replace('/[\r\n]+/', ' ', $waarde);
    }
    return function_exists('mb_substr') ? mb_substr($waarde, 0, $max) : substr($waarde, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    ga_naar('/');
}

header('X-Robots-Tag: noindex, nofollow');

// --- Beveiliging -----------------------------------------------------------

// 1. Alleen formulieren die vanaf onze eigen website komen.
$toegestaan = ['mazelautomotive.nl', 'www.mazelautomotive.nl'];
$herkomst = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : (isset($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : '');
$host = $herkomst !== '' ? strtolower((string) parse_url($herkomst, PHP_URL_HOST)) : '';
if ($host === '' || !in_array($host, $toegestaan, true)) {
    ga_naar('/');
}

// 2. Niet te groot (bescherming tegen misbruik).
if (isset($_SERVER['CONTENT_LENGTH']) && (int) $_SERVER['CONTENT_LENGTH'] > 50000) {
    ga_naar('/');
}

// 3. Tijdslot: mensen doen er langer dan 3 seconden over, bots niet. Ouder dan een dag = verlopen.
$t = isset($_POST['t']) ? (int) $_POST['t'] : 0;
$verstreken = time() - $t;
$teSnel = $t === 0 || $verstreken < 3 || $verstreken > 86400;

// 4. Maximaal 8 aanvragen per uur per bezoeker (IP-adres wordt alleen gehasht opgeslagen).
function limiet_bereikt($max = 8, $venster = 3600) {
    $map = dirname(__DIR__, 2) . '/aanvraag-limiet';
    if (!is_dir($map) && !@mkdir($map, 0700, true)) {
        $map = sys_get_temp_dir() . '/mazel-aanvraag-limiet';
        if (!is_dir($map) && !@mkdir($map, 0700, true)) {
            return false;
        }
    }
    $ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'onbekend';
    $bestand = $map . '/' . hash('sha256', 'mazel|' . $ip) . '.json';
    $nu = time();
    $momenten = [];
    if (is_file($bestand)) {
        $momenten = json_decode((string) @file_get_contents($bestand), true) ?: [];
    }
    $momenten = array_values(array_filter($momenten, function ($m) use ($nu, $venster) { return $m > $nu - $venster; }));
    if (count($momenten) >= $max) {
        return true;
    }
    $momenten[] = $nu;
    @file_put_contents($bestand, json_encode($momenten), LOCK_EX);
    // Oude bestanden af en toe opruimen
    if (mt_rand(1, 50) === 1) {
        foreach ((array) glob($map . '/*.json') as $f) {
            if (@filemtime($f) < $nu - 86400) {
                @unlink($f);
            }
        }
    }
    return false;
}


$type = isset($_POST['type']) ? (string) $_POST['type'] : '';
if (!isset($formulieren[$type])) {
    ga_naar('/');
}
$form = $formulieren[$type];
// Na een fout terug naar de pagina van de auto (alleen een geldig voorraadpad).
if (isset($_POST['pagina']) && preg_match('~^/voorraad/[a-z0-9-]+/$~', (string) $_POST['pagina'])) {
    $form['terug'] = $_POST['pagina'];
}

// Spam: het verborgen veld "website" moet leeg zijn (bots vullen het in), en het tijdslot moet kloppen.
// We sturen bots naar de bedankpagina zodat ze niet merken dat ze zijn tegengehouden.
if (!empty($_POST['website']) || $teSnel) {
    ga_naar('/bedankt/');
}
if (limiet_bereikt()) {
    ga_naar($form['terug'] . '?fout=limiet');
}

$gegevens = [];
foreach ($form['velden'] as $naam => $label) {
    $lang = in_array($naam, ['opmerking', 'opties', 'bericht'], true);
    $gegevens[$naam] = schoon(isset($_POST[$naam]) ? $_POST[$naam] : '', $lang ? 3000 : 200, $lang);
}

foreach ($form['verplicht'] as $naam) {
    if ($gegevens[$naam] === '') {
        ga_naar($form['terug'] . '?fout=1');
    }
}
if ($gegevens['email'] !== '' && !filter_var($gegevens['email'], FILTER_VALIDATE_EMAIL)) {
    $gegevens['email'] = '';
}

// Berichten vol met links zijn vrijwel altijd spam.
$alleTekst = implode(' ', $gegevens);
if (preg_match_all('~(https?://|www\.)~i', $alleTekst) > 2) {
    ga_naar('/bedankt/');
}
// Kenteken alleen letters, cijfers en streepjes.
if (isset($gegevens['kenteken'])) {
    $gegevens['kenteken'] = preg_replace('/[^A-Za-z0-9-]/', '', $gegevens['kenteken']);
}
// Naam zonder vreemde tekens die in een e-mailkop misbruikt kunnen worden.
if (isset($gegevens['naam'])) {
    $gegevens['naam'] = str_replace(['<', '>', '"', "\r", "\n"], '', $gegevens['naam']);
}

$titel = $form['onderwerp'];
if ($type === 'inruil') {
    $titel .= ': ' . strtoupper($gegevens['kenteken']);
} elseif ($type === 'import') {
    $titel .= ': ' . $gegevens['merk'] . ' ' . $gegevens['model'];
} elseif ($type === 'afspraak') {
    $titel = ($gegevens['soort'] !== '' ? $gegevens['soort'] : 'Afspraak') . ': ' . $gegevens['auto'] . ' – ' . $gegevens['naam'] . ' (' . $gegevens['datum'] . ')';
} else {
    $titel .= ' van ' . $gegevens['naam'];
}

$regels = [$form['onderwerp'] . ' via mazelautomotive.nl', str_repeat('-', 40)];
foreach ($form['velden'] as $naam => $label) {
    if ($gegevens[$naam] !== '') {
        $regels[] = $label . ': ' . $gegevens[$naam];
    }
}
$regels[] = '';
$regels[] = 'Verstuurd op ' . date('d-m-Y H:i');
$tekst = implode("\n", $regels);

$headers = [
    'From: Mazel Automotives website <' . $afzender . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
if ($gegevens['email'] !== '') {
    $headers[] = 'Reply-To: ' . $gegevens['email'];
}

$onderwerp = '=?UTF-8?B?' . base64_encode($titel) . '?=';
$gelukt = @mail($ontvanger, $onderwerp, $tekst, implode("\r\n", $headers), '-f' . $afzender);

ga_naar($gelukt ? '/bedankt/' : $form['terug'] . '?fout=1');
