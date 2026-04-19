<?php
// Mengatur header agar merespons dalam bentuk JSON
header('Content-Type: application/json');

// Mengambil parameter 'make' (merk mobil) dari URL yang dikirim Frontend
$make = isset($_GET['make']) ? $_GET['make'] : '';

if (empty($make)) {
    http_response_code(400);
    echo json_encode(["error" => "Merk mobil tidak boleh kosong"]);
    exit;
}

// TARUH API KEY KAMU DI SINI 
// Ini sangat aman karena PHP dieksekusi di server, pengguna tidak bisa melihat kode ini
$apiKey = 'w9D5rRac7rTdKiBaMO4kHDAs78EUgLmAiymkDwcN';

// Endpoint API-Ninjas
$url = 'https://api.api-ninjas.com/v1/cars?make=' . urlencode($make);

// Menggunakan cURL untuk melakukan HTTP Request dari PHP ke API-Ninjas
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'X-Api-Key: ' . $apiKey
]);

// Eksekusi request dan simpan responsnya
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// Teruskan status HTTP dan data JSON kembali ke Frontend
http_response_code($httpCode);
echo $response;
?>