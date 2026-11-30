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

$type = isset($_POST['type']) ? (string) $_POST['type'] : '';
if (!isset($formulieren[$type])) {
    ga_naar('/');
}
$form = $formulieren[$type];

// Spam: het verborgen veld "website" moet leeg zijn. Bots vullen het in.
if (!empty($_POST['website'])) {
    ga_naar('/bedankt/');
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

$titel = $form['onderwerp'];
if ($type === 'inruil') {
    $titel .= ': ' . strtoupper($gegevens['kenteken']);
} elseif ($type === 'import') {
    $titel .= ': ' . $gegevens['merk'] . ' ' . $gegevens['model'];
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
