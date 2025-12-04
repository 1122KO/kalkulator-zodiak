document.addEventListener('DOMContentLoaded', () => {
    // Ambil elemen dari DOM
    const tanggalInput = document.getElementById('tanggal');
    const bulanSelect = document.getElementById('bulan');
    const hitungBtn = document.getElementById('hitung-btn');
    const hasilContainer = document.getElementById('hasil-container');
    const zodiacIcon = document.getElementById('zodiac-icon');
    const zodiacName = document.getElementById('zodiac-name');
    const errorMsg = document.getElementById('error-msg');

    // Definisi Zodiak (Nama dan Icon/Emoji)
    const zodiakData = {
        'Capricorn': { icon: '🐐', start: [12, 22], end: [1, 19] },
        'Aquarius':  { icon: '🏺', start: [1, 20], end: [2, 18] },
        'Pisces':    { icon: '🐟', start: [2, 19], end: [3, 20] },
        'Aries':     { icon: '♈', start: [3, 21], end: [4, 19] },
        'Taurus':    { icon: '♉', start: [4, 20], end: [5, 20] },
        'Gemini':    { icon: '♊', start: [5, 21], end: [6, 20] },
        'Cancer':    { icon: '♋', start: [6, 21], end: [7, 22] },
        'Leo':       { icon: '♌', start: [7, 23], end: [8, 22] },
        'Virgo':     { icon: '♍', start: [8, 23], end: [9, 22] },
        'Libra':     { icon: '♎', start: [9, 23], end: [10, 22] },
        'Scorpio':   { icon: '♏', start: [10, 23], end: [11, 21] },
        'Sagitarius':{ icon: '♐', start: [11, 22], end: [12, 21] }
    };

    /**
     * Fungsi untuk menentukan zodiak berdasarkan tanggal dan bulan.
     * @param {number} tanggal - Tanggal lahir (1-31).
     * @param {number} bulan - Bulan lahir (1-12).
     * @returns {object|null} Objek zodiak {name, icon} atau null jika tidak valid.
     */
    function tentukanZodiak(tanggal, bulan) {
        if (tanggal < 1 || tanggal > 31 || bulan < 1 || bulan > 12) {
            return null; // Data tidak valid
        }

        // Penyesuaian untuk bulan Februari (cek 29 hari)
        if (bulan === 2 && tanggal > 29) {
            return null; // Februari maksimal 29 hari (untuk amannya)
        }
        // Penyesuaian untuk bulan 30 hari
        if ([4, 6, 9, 11].includes(bulan) && tanggal > 30) {
            return null;
        }

        // Logika penentuan zodiak
        for (const name in zodiakData) {
            const data = zodiakData[name];
            const [startBulan, startTgl] = data.start;
            const [endBulan, endTgl] = data.end;

            // Kasus normal (mulai dan berakhir di tahun yang sama)
            if (startBulan === endBulan) {
                if (bulan === startBulan && tanggal >= startTgl && tanggal <= endTgl) {
                    return { name, icon: data.icon };
                }
            } 
            // Kasus pergantian tahun (misal Capricorn: Des-Jan)
            else if (startBulan > endBulan) {
                // Di bulan awal (bulan start) DAN tanggal setelah startTgl
                if (bulan === startBulan && tanggal >= startTgl) {
                    return { name, icon: data.icon };
                }
                // Di bulan akhir (bulan end) DAN tanggal sebelum endTgl
                if (bulan === endBulan && tanggal <= endTgl) {
                    return { name, icon: data.icon };
                }
            } else {
                 // Kasus zodiak yang batasnya di bulan berbeda, tetapi bukan pergantian tahun (seperti Aries: Maret-April)
                 if (bulan === startBulan && tanggal >= startTgl) {
                     return { name, icon: data.icon };
                 }
                 if (bulan === endBulan && tanggal <= endTgl) {
                     return { name, icon: data.icon };
                 }
            }
        }

        return null; // Seharusnya tidak terjadi jika data lengkap
    }

    // Event Listener untuk tombol hitung
    hitungBtn.addEventListener('click', () => {
        // Hapus pesan error sebelumnya dan sembunyikan hasil
        errorMsg.textContent = '';
        hasilContainer.classList.add('hidden');

        const tanggal = parseInt(tanggalInput.value);
        const bulan = parseInt(bulanSelect.value);

        if (isNaN(tanggal) || isNaN(bulan) || tanggalInput.value === '' || bulanSelect.value === '') {
            errorMsg.textContent = '❌ Mohon masukkan tanggal dan bulan lahir yang valid.';
            return;
        }

        const hasilZodiak = tentukanZodiak(tanggal, bulan);

        if (hasilZodiak) {
            // Tampilkan hasil
            zodiacIcon.textContent = hasilZodiak.icon;
            zodiacName.textContent = hasilZodiak.name.toUpperCase();
            hasilContainer.classList.remove('hidden');
        } else {
            // Tampilkan error jika tanggal/bulan tidak valid
            errorMsg.textContent = '⚠️ Tanggal atau bulan lahir tidak valid. Cek kembali input Anda.';
        }

        // Scroll ke bagian hasil (interaktif)
        hasilContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // Validasi input tanggal secara real-time
    tanggalInput.addEventListener('input', () => {
        let val = parseInt(tanggalInput.value);
        if (val < 1) tanggalInput.value = 1;
        if (val > 31) tanggalInput.value = 31;
    });

});