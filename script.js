// script.js - Interactivity for PPDB V.2.0 (Versi Multi-Page + Filter Lokasi)

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // 1. Mobile Menu Toggle
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        // Menutup menu saat tautan diklik 
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 900) {
                    navLinks.classList.remove('active');
                }
            });
        });
    }

    // 2. DATA SEKOLAH (dengan simulasi jarak/kedekatan)
    window.allSchools = {
        'SD': {
            count: 1,
            maxChoice: 1,
            schools: [
                { nama: 'SDN 01 Pusat', kuota: 180, detail: 'SD Negeri Utama', jarak: '0.8 km' }
            ]
        },
        'SMP': {
            count: 3,
            maxChoice: 3,
            schools: [
                // Sekolah diurutkan secara simulatif dari terdekat ke terjauh
                { nama: 'SMPN 1 Harmoni', kuota: 320, detail: 'Terdekat: Jalur Zonasi', jarak: '1.2 km' },
                { nama: 'SMPN 2 Raya', kuota: 288, detail: 'Jalur Zonasi', jarak: '2.5 km' },
                { nama: 'SMPN 3 Selatan', kuota: 256, detail: 'Jalur Zonasi/Prestasi', jarak: '4.9 km' }
            ]
        },
        'SMA': {
            count: 5,
            maxChoice: 5,
            schools: [
                // Sekolah diurutkan secara simulatif dari terdekat ke terjauh
                { nama: 'SMAN 1 Unggulan', kuota: 360, detail: 'Terdekat: Jalur Zonasi', jarak: '1.5 km' },
                { nama: 'SMAN 2 Jaya', kuota: 324, detail: 'Jalur Zonasi', jarak: '2.8 km' },
                { nama: 'SMAN 3 Merdeka', kuota: 288, detail: 'Jalur Zonasi/Afirmasi', jarak: '3.5 km' },
                { nama: 'SMAN 4 Barat', kuota: 252, detail: 'Jalur Prestasi', jarak: '5.1 km' },
                { nama: 'SMAN 5 Timur', kuota: 216, detail: 'Jalur Prestasi/Mutasi', jarak: '7.0 km' }
            ]
        }
    };
    
    // 3. LOGIKA FILTER OLEH TOMBOL CARI
    const btnCariSekolah = document.getElementById('btn-cari-sekolah');
    const jenjangFilter = document.getElementById('jenjang-filter');
    const daerahFilter = document.getElementById('daerah-filter');
    const loadingStatus = document.getElementById('loading-status');

    if (btnCariSekolah) {
        btnCariSekolah.addEventListener('click', function() {
            const jenjang = jenjangFilter.value;
            const daerah = daerahFilter.value.trim();

            if (!jenjang) {
                // Mengganti alert() dengan pesan di div status
                loadingStatus.style.display = 'block';
                loadingStatus.style.color = '#d32f2f';
                loadingStatus.innerHTML = '<p>Mohon pilih Jenjang Sekolah.</p>';
                setTimeout(() => { loadingStatus.style.display = 'none'; }, 2000);
                return;
            }
            if (!daerah) {
                loadingStatus.style.display = 'block';
                loadingStatus.style.color = '#d32f2f';
                loadingStatus.innerHTML = '<p>Mohon masukkan Asal Daerah Anda.</p>';
                setTimeout(() => { loadingStatus.style.display = 'none'; }, 2000);
                return;
            }

            loadingStatus.style.display = 'block';
            loadingStatus.style.color = '#ff9800';
            loadingStatus.innerHTML = '<p>Memproses data sekolah terdekat...</p>';
            
            // SIMULASI: Penundaan untuk efek loading
            setTimeout(() => {
                loadingStatus.style.display = 'none';
                tampilkanHasilFilter(jenjang, daerah);
            }, 1000); 
        });
    }

    // 4. FUNGSI UNTUK MENAMPILKAN HASIL KE DOM
    function tampilkanHasilFilter(jenjang, daerah) {
        const summaryDiv = document.getElementById('school-summary');
        const detailsDiv = document.getElementById('school-details');
        
        summaryDiv.innerHTML = '';
        detailsDiv.innerHTML = '';

        const data = window.allSchools[jenjang];
        
        // --- Tampilkan Ringkasan (Cards) ---
        // Terapkan kelas 'sekolah-summary' (flex container) dan 'single-card' untuk SD
        const summaryClass = 'sekolah-summary ' + (data.count === 1 ? 'single-card' : '');
        summaryDiv.className = summaryClass;
        summaryDiv.style.display = 'flex';
        
        const jenjangFull = jenjang === 'SD' ? 'Sekolah Dasar (SD)' : (jenjang === 'SMP' ? 'Sekolah Menengah Pertama (SMP)' : 'Sekolah Menengah Atas (SMA)');
        
        let summaryHTML = `
            <div class="school-count ${jenjang.toLowerCase()}">
                <h4>${jenjangFull}</h4>
                <p style="font-size: 2.5em; margin-bottom: 5px;">${data.count} Sekolah di Sekitar ${daerah}</p>
                <span class="max-choice">Pilihan Maks: ${data.maxChoice}</span>
            </div>
        `;
        
        // Hapus placeholder, karena kita akan mengandalkan CSS untuk membuat kartu tunggal memenuhi lebar
        
        summaryDiv.innerHTML = summaryHTML;


        // --- Tampilkan Rincian (List) ---
        detailsDiv.style.display = 'block';
        let detailsHTML = `<h3 style="margin-top: 0;">Daftar Sekolah Terdekat Jenjang ${jenjang} (${data.count} Sekolah)</h3>`;
        
        detailsHTML += `<div class="sekolah-detail"><h4>Sekolah di Zonasi ${daerah}</h4><ul>`;
        
        data.schools.forEach((school, index) => {
            const order = index + 1;
            detailsHTML += `
                <li>
                    <strong>${order}. ${school.nama}</strong> - Jarak Terdekat: ${school.jarak} <br>
                    Kuota: ${school.kuota} Siswa - Keterangan: ${school.detail}
                    <a href="#" style="margin-left: 10px;">Lihat Peta Zonasi</a>
                </li>
            `;
        });
        
        detailsHTML += `</ul></div>`;
        detailsDiv.innerHTML = detailsHTML;
    }

    // Mengganti fungsi global filterSchools (dari versi sebelumnya) dengan fungsi baru
    window.filterSchools = function() {}; 
});
