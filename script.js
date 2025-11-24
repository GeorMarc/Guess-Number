// Variabel global
let currentNumber = 0;
const TARGET_NUMBER = 1000;

// Ambil elemen-elemen DOM
const numberDisplay = document.getElementById('currentNumber');
const incrementButton = document.getElementById('incrementButton');
const resetButton = document.getElementById('resetButton');
const container = document.querySelector('.container');
const statusText = document.querySelector('.status-text');
const body = document.body;

// Warna Neon untuk transisi status
const NEON_MAGENTA = '#f0f';
const NEON_CYAN = '#0ff';
const NEON_RED = '#ff3333';

// --- Fungsi Utama ---

/**
 * Memperbarui tampilan angka, status, dan persentase
 */
function updateDisplay() {
    // 1. Hitung Persentase yang Benar
    let percentage = (currentNumber / TARGET_NUMBER) * 100;
    const displayPercentage = Math.min(100, Math.floor(percentage));
    
    numberDisplay.textContent = currentNumber;

    // Tambahkan efek animasi pulsa
    numberDisplay.classList.add('increment-pulse');
    setTimeout(() => {
        numberDisplay.classList.remove('increment-pulse');
    }, 300);

    // 2. Perbarui Teks Status & Warna Angka
    if (currentNumber === TARGET_NUMBER) {
        // Status WIN
        container.classList.add('win-state');
        numberDisplay.style.color = NEON_CYAN; // Angka berubah menjadi Cyan
        statusText.textContent = `🎉 TARGET TERCAPAI! Anda sudah 100%!`;
        incrementButton.disabled = true;
    } else if (currentNumber > TARGET_NUMBER) {
        // Status OVER
        container.classList.remove('win-state');
        numberDisplay.style.color = NEON_RED; // Angka menjadi Merah Neon
        const overPercentage = Math.floor(percentage); 
        statusText.textContent = `🚨 MELEBIHI TARGET! Angka saat ini: ${currentNumber} (${overPercentage}%)`;
        incrementButton.disabled = true;
    } else {
        // Status NORMAL
        container.classList.remove('win-state');
        numberDisplay.style.color = NEON_MAGENTA; // Angka tetap Magenta Neon
        statusText.textContent = `Lanjutkan menuju ${TARGET_NUMBER}! Progress: ${displayPercentage}%`;
        incrementButton.disabled = false;
    }
    
    // 3. Perubahan visual pada Body
    // Transisi warna latar belakang body (mengubah gradien ringan)
    // Warna Latar Belakang Tetap Gelap, tapi gradien bisa disesuaikan
    const lightnessAdjustment = Math.min(1, percentage / 100) * 10; // Maksimal 10 unit
    body.style.background = `linear-gradient(135deg, hsl(240, 60%, ${8 + lightnessAdjustment}%) 0%, hsl(280, 100%, ${18 + lightnessAdjustment}%) 50%, hsl(210, 100%, ${12 + lightnessAdjustment}%) 100%)`;
}

/**
 * Menangani klik tombol tambah
 */
function handleIncrement() {
    currentNumber++;
    updateDisplay();
}

/**
 * Menangani klik tombol reset
 */
function handleReset() {
    currentNumber = 0;
    // Reset visual
    container.classList.remove('win-state');
    numberDisplay.style.color = NEON_MAGENTA;
    
    // Reset body background ke awal
    body.style.background = `linear-gradient(135deg, #0f0a20 0%, #3a005e 50%, #001f3f 100%)`;
    
    // Reset status dan tombol
    statusText.textContent = 'Klik tombol untuk menambah angka!';
    incrementButton.disabled = false;
    
    updateDisplay(); 
}

// --- Event Listeners ---
incrementButton.addEventListener('click', handleIncrement);
resetButton.addEventListener('click', handleReset);

// Inisialisasi tampilan awal
updateDisplay();