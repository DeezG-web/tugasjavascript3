document.addEventListener('DOMContentLoaded', () => {
    // 1. Mode Malam (Dark Mode)
    const modeToggle = document.getElementById('modeToggle');
    const pageBody = document.getElementById('pageBody');

    modeToggle.addEventListener('click', () => {
        pageBody.classList.toggle('dark-mode');
        // Mengubah teks tombol berdasarkan mode
        if (pageBody.classList.contains('dark-mode')) {
            modeToggle.innerHTML = '☀️ Mode Pagi';
        } else {
            modeToggle.innerHTML = '🌙 Mode Malam';
        }
    });

    // 2. Manajemen Card (Tambah dan Hapus)
    const addCardButton = document.getElementById('addCardButton');
    const cardContainer = document.getElementById('cardContainer');
    let cardIndex = 1; // Mulai indeks card dari 1

    // Fungsi untuk membuat card baru
    function createCard() {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-index', cardIndex); // Menyimpan indeks pada data attribute

        card.innerHTML = `
            <div class="card-header">
                <h3>Card ${cardIndex}</h3>
                <button class="card-close-btn" data-index="${cardIndex}">&times;</button>
            </div>
            <p>Ini card ke-${cardIndex}</p>
        `;

        // Tambahkan event listener untuk tombol hapus
        card.querySelector('.card-close-btn').addEventListener('click', deleteCard);
        
        cardContainer.appendChild(card);
        cardIndex++; // Tambah indeks untuk card berikutnya
    }

    // Fungsi untuk menghapus card
    function deleteCard(event) {
        // Ambil elemen card terdekat (parent) dari tombol yang diklik
        const cardToRemove = event.target.closest('.card');
        if (cardToRemove) {
            cardToRemove.remove();
        }
    }

    addCardButton.addEventListener('click', createCard);

    // Inisialisasi beberapa card awal sesuai video demo (opsional)
    createCard();
    createCard();
    createCard();
    createCard();


    // 3. Popup Form (Modal)
    const showFormButton = document.getElementById('showFormButton');
    const popupForm = document.getElementById('popupForm');
    const closeButtons = document.querySelectorAll('#closeFormButton, #closeFormButtonBottom');

    // Tampilkan modal
    showFormButton.addEventListener('click', () => {
        popupForm.style.display = 'block';
    });

    // Sembunyikan modal (tombol X dan Tutup)
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            popupForm.style.display = 'none';
        });
    });

    // Sembunyikan modal jika user klik di luar area modal
    window.addEventListener('click', (event) => {
        if (event.target === popupForm) {
            popupForm.style.display = 'none';
        }
    });


    // 4. Sistem Pembaca KOM berdasarkan NIM
    const findKomButton = document.getElementById('findKomButton');

    findKomButton.addEventListener('click', () => {
        const nimInput = prompt('Masukkan NIM Mahasiswa TI:');

        // Perkondisian pertama: Cek apakah input kosong/dibatalkan
        if (nimInput === null || nimInput.trim() === '') {
            alert('NIM tidak boleh kosong!');
            return;
        }

        // Ambil 3 digit pertama dari NIM (Asumsi NIM TI memiliki format tertentu, misal 241XXXXXX)
        const prefix = nimInput.substring(0, 3);
        let komResult = 'KOM tidak dikenal';

        // Perkondisian if, if else, else untuk menentukan KOM
        // Contoh: Asumsi 3 digit awal menentukan KOM. Ini HANYA contoh, ganti dengan logika KOM yang sebenarnya.
        if (prefix === '211') {
            komResult = 'KOM 1';
        } else if (prefix === '221') {
            komResult = 'KOM 4';
        } else if (prefix === '231') {
            komResult = 'KOM 7';
        } else if (prefix === '241') {
            // Contoh diperluas dengan digit ke-4 dan ke-5 (misal '02' di '24102xxxx')
            const middleDigits = nimInput.substring(3, 5); 
            if (middleDigits === '02') {
                 komResult = 'KOM 8 (Khusus)'; // Sesuai demo video
            } else {
                 komResult = 'KOM 10';
            }
        } else {
            // Kondisi else
            komResult = 'NIM bukan dari angkatan atau format yang valid.';
        }

        // Tampilkan hasil dengan alert()
        alert(`NIM ${nimInput} berada di ${komResult}`);
    });

});