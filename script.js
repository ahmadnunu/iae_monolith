// Mengambil elemen dari HTML
const searchBtn = document.getElementById('searchBtn');
const carMakeInput = document.getElementById('carMake');
const carResults = document.getElementById('carResults');
const loading = document.getElementById('loading');

// API Key dari API-Ninjas
const apiKey = 'w9D5rRac7rTdKiBaMO4kHDAs78EUgLmAiymkDwcN'; 

// Fungsi untuk mengambil data dari API
async function fetchCars() {
    const make = carMakeInput.value.trim();
    
    if (!make) {
        alert("Silakan masukkan merk mobil terlebih dahulu!");
        return;
    }

    // Tampilkan tulisan loading & bersihkan hasil sebelumnya
    loading.style.display = 'block';
    carResults.innerHTML = '';

try {
        // Melakukan HTTP Request ke backend PHP lokal (bukan lagi langsung ke API-Ninjas)
        // Kita mengirimkan parameter make melalui URL
        const response = await fetch(`api.php?make=${make}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        // Sembunyikan loading
        loading.style.display = 'none';

        // Tampilkan data ke layar menggunakan fungsi displayCars yang sudah kita buat
        if (data.error) {
             carResults.innerHTML = `<p>${data.error}</p>`;
        } else {
             displayCars(data);
        }

    } catch (error) {
        console.error("Gagal mengambil data:", error);
        loading.style.display = 'none';
        carResults.innerHTML = '<p>Terjadi kesalahan saat mengambil data.</p>';
    }
}

// Fungsi untuk merender data JSON menjadi elemen HTML (DOM Manipulation murni)
function displayCars(cars) {
    if (cars.length === 0) {
        carResults.innerHTML = '<p>Mobil tidak ditemukan. Coba merk lain.</p>';
        return;
    }

    cars.forEach(car => {
        // Membuat elemen div untuk setiap mobil
        const carCard = document.createElement('div');
        carCard.className = 'car-card';

        // Mengisi div dengan data dari API
        carCard.innerHTML = `
            <h3>${car.make.toUpperCase()} ${car.model.toUpperCase()}</h3>
            <p><strong>Tahun:</strong> ${car.year}</p>
            <p><strong>Kelas:</strong> ${car.class}</p>
            <p><strong>Transmisi:</strong> ${car.transmission === 'a' ? 'Otomatis' : 'Manual'}</p>
            <p><strong>Silinder:</strong> ${car.cylinders}</p>
            <p><strong>BBM:</strong> ${car.fuel_type}</p>
        `;

        carResults.appendChild(carCard);
    });
}

// Menjalankan fungsi saat tombol diklik
searchBtn.addEventListener('click', fetchCars);

// Menjalankan fungsi saat tombol 'Enter' ditekan
carMakeInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        fetchCars();
    }
});