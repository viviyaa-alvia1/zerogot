/* PENGATURAN ZEROGOT. Ubah nilai di sini, tidak perlu menyentuh app.js. */
const CONFIG = {
  /* Kontak */
  instagram: 'https://instagram.com/zerogot',   // GANTI dengan akun Instagram tim yang asli
  instagramHandle: '@zerogot',
  email: '',                                    // isi email tim, contoh: 'tim@zerogot.id'

  /* Foto tim: taruh file di assets/team/ lalu tulis jalurnya di sini */
  teamPhotos: {
    // 'Rakha Bari Zhafran': 'assets/team/rakha.jpg',
    // 'Alvia Setyani Putri': 'assets/team/alvia.jpg',
  },

  /* AI sungguhan untuk halaman Tanya Zerogot (opsional, lihat README bagian 7).
     Kosongkan untuk memakai basis aturan bawaan. */
  aiEndpoint: '',

  /* Pengiriman masukan ke luar browser (opsional, misalnya Formspree). */
  feedbackEndpoint: ''
};

/* KONFIGURASI TARIF KOIN & PENUKARAN E-WALLET (DEMO SIMULASI) */
const REWARD = {
  BOTTLE_COIN: 10,        // 1 Botol Plastik PET = 10 Koin = Rp100
  CAN_COIN: 25,           // 1 Kaleng Aluminium = 25 Koin = Rp250
  COIN_TO_IDR: 10,        // 1 Koin = Rp10
  MIN_REDEEM_COIN: 1000,  // Minimal tukar = 1.000 Koin / Rp10.000
  EWALLETS: ['DANA', 'GoPay', 'OVO', 'ShopeePay'],
  BOOTHS: [
    'T1 St. Pondok Cina',
    'T2 Stasiun UI',
    'T3 Balairung',
    'T4 FT',
    'T5 FISIP'
  ]
};
