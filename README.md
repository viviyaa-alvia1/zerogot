# Website Zerogot

Website interaktif untuk proposal **Zerogot** (AI4SDGs Lab 2026, Kelompok 2): intro animasi, kartu geser, tutorial dengan sorotan, simulasi booth, dasbor prediksi, kalkulator maggot, peta UI, Tanya Zerogot, panduan suara, dan mode kontras tinggi.

Tidak memakai framework dan tidak perlu `npm install`. Cukup HTML, CSS, dan JavaScript biasa, jadi bisa langsung dibuka dan di-hosting gratis.

## 1. Isi folder

```
zerogot-website/
├── index.html        Struktur halaman (semua halaman ada di sini)
├── css/style.css     Semua tampilan. Warna ada di :root paling atas
├── js/config.js      PENGATURAN: kontak, foto tim, endpoint AI (mulai dari sini)
├── js/app.js         Logika: menu, tutorial, simulasi, dasbor, suara
├── assets/logo.png   Logo (juga dipakai sebagai favicon)
└── .vscode/          Rekomendasi ekstensi VS Code
```

## 2. Membuka di VS Code

1. Pasang **Visual Studio Code**: https://code.visualstudio.com
2. Ekstrak file zip ini, lalu di VS Code pilih **File → Open Folder** dan pilih folder `zerogot-website`.
3. VS Code akan menawarkan ekstensi yang direkomendasikan. Klik **Install**, terutama **Live Server**. Kalau tidak muncul: buka panel Extensions (Ctrl+Shift+X), cari "Live Server" (pembuat: Ritwick Dey), lalu Install.
4. Klik kanan `index.html` → **Open with Live Server**. Browser terbuka di `http://127.0.0.1:5500`. Setiap kali Anda menyimpan file (Ctrl+S), halaman otomatis memuat ulang.

Catatan: halaman membutuhkan internet hanya untuk font Google (Sora dan Plus Jakarta Sans). Tanpa internet tampilan tetap jalan memakai font bawaan.

## 3. Yang paling sering diubah

| Ingin mengubah | Buka file | Cari |
|---|---|---|
| Instagram, email tim | `js/config.js` | `instagram`, `email` |
| Foto anggota tim | `js/config.js` | `teamPhotos` (taruh foto di `assets/team/`) |
| Warna | `css/style.css` | blok `:root{...}` paling atas |
| Nama anggota, tim | `js/app.js` | `const TEAM=[` |
| Teks kartu di beranda | `js/app.js` | `const CARDS=[` |
| Langkah tutorial website | `js/app.js` | `const TOUR=[` |
| Contoh sampah di simulasi | `js/app.js` | `const ITEMS=[` |
| Angka booth di dasbor | `js/app.js` | `const B=[` |
| Teks halaman | `index.html` | cari judul halaman, misalnya `id="maggot"` |

Contoh memasang foto tim: simpan `rakha.jpg` di `assets/team/`, lalu di `js/config.js` tulis

```js
teamPhotos: { 'Rakha Bari Zhafran': 'assets/team/rakha.jpg' },
```

Penting: akun Instagram `@zerogot` dan email di `config.js` hanyalah isian awal. Ganti dengan milik tim sebelum website dibagikan.

## 4. Hosting gratis

Semua cara di bawah gratis dan mendapat alamat `https`. Pilih satu.

### A. GitHub Pages (disarankan, mudah diperbarui)

1. Buat akun di https://github.com, lalu klik **New repository**. Nama misalnya `zerogot`, pilih **Public**, klik **Create repository**.
2. Di halaman repository klik **uploading an existing file**, seret SEMUA isi folder `zerogot-website` (bukan foldernya, tapi isinya: `index.html`, `css`, `js`, `assets`). Klik **Commit changes**.
3. Buka **Settings → Pages**. Di bagian *Build and deployment*, Source pilih **Deploy from a branch**, Branch pilih `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1 sampai 3 menit. Alamatnya: `https://NAMA-GITHUB-ANDA.github.io/zerogot/`.
5. Untuk memperbarui: edit file di VS Code, lalu unggah ulang file yang berubah di GitHub (atau pakai Git: `git add .`, `git commit -m "update"`, `git push`).

### B. Netlify (paling cepat, tanpa akun GitHub)

1. Buka https://app.netlify.com/drop dan daftar/masuk.
2. Seret folder `zerogot-website` ke kotak yang tersedia.
3. Selesai. Anda mendapat alamat `https://nama-acak.netlify.app`. Ganti namanya di **Site configuration → Change site name**.
4. Memperbarui: buka tab **Deploys** situs Anda lalu seret folder terbaru lagi.

### C. Vercel atau Cloudflare Pages

Hubungkan repository GitHub tadi (Add New Project / Create a project), biarkan *Framework: Other* dan *Build command* kosong, *Output directory* kosong atau `.`. Klik Deploy.

### Domain sendiri (opsional)

Beli domain di penyedia mana pun, lalu di dashboard hosting buka menu *Custom domain* dan ikuti petunjuk DNS yang ditampilkan. HTTPS aktif otomatis.

## 5. Masalah yang sering muncul

- **Halaman putih atau gambar tidak muncul setelah di-hosting.** Pastikan `index.html` berada di paling atas repository (bukan di dalam folder lagi), dan nama folder `css`, `js`, `assets` huruf kecil semua. GitHub Pages membedakan huruf besar dan kecil.
- **Perubahan tidak terlihat.** Tekan Ctrl+F5 untuk memuat ulang tanpa cache. GitHub Pages bisa butuh beberapa menit.
- **Tombol "Perintah suara" tidak muncul.** Fitur ini memakai Web Speech API milik browser (Chrome, Edge, Safari) dan hanya jalan lewat `https` atau `localhost`. Di Firefox tombolnya disembunyikan otomatis.
- **Suara tidak keluar.** Tekan tombol **Suara: mati** agar menjadi hidup. Browser mengharuskan ada klik pengguna dulu. Kualitas suara Indonesia bergantung pada suara yang terpasang di perangkat.
- **Intro tidak mau diulang tutorialnya.** Tutorial otomatis hanya muncul pertama kali. Tombol "Tutorial website" di kiri atas selalu bisa dipakai. Untuk mengulang dari awal, hapus data situs di browser.

## 6. Cara kerja singkat (untuk belajar mengedit)

- Semua halaman adalah `<section class="pg" id="...">` di `index.html`. Satu halaman tampil pada satu waktu, diatur fungsi `go('id')` di `app.js`.
- Menu samping dibuat otomatis dari daftar `PAGES` di `app.js`. Menambah halaman: buat `<section class="pg" id="halamanbaru">`, lalu tambahkan satu baris di `PAGES` (id, ikon, nama).
- Ikon dan ilustrasi adalah SVG `<symbol>` di bagian atas `index.html`, dipanggil dengan `<use href="#nama">`.
- Tutorial website memakai daftar `TOUR`: tiap langkah berisi halaman (`p`), elemen yang disorot (`t`, selector CSS), judul (`h`), dan teks (`d`).
- Data dasbor dan hasil simulasi adalah SIMULASI untuk demonstrasi, bukan data pilot. Jangan menyebutnya hasil uji lapangan.

## 7. AI sungguhan di halaman "Tanya Zerogot" (opsional)

Secara bawaan halaman ini memakai basis aturan kata kunci di `app.js` (fungsi `kb`). Itu cukup untuk demo dan tidak butuh server.

Untuk memakai model AI sungguhan, JANGAN menaruh API key di file website, karena siapa pun bisa melihatnya. Buat penghubung kecil (misalnya Cloudflare Workers atau Vercel Function) yang menyimpan key secara rahasia, menerima `{ "item": "kulit jeruk" }`, lalu membalas JSON:

```json
{ "k": 1, "j": "Masuk Organik (tutup hijau). Pastikan bebas plastik." }
```

`k` adalah nomor wadah (0 botol dan kaleng, 1 organik, 2 residu) dan `j` adalah penjelasan. Setelah penghubung aktif, isi alamatnya di `js/config.js`:

```js
aiEndpoint: 'https://alamat-penghubung-anda.workers.dev',
```

Kalau penghubung gagal atau kosong, halaman otomatis kembali ke basis aturan.

## 8. Masukan pengguna

Formulir di halaman Kontak menyimpan masukan hanya di browser orang yang menulisnya. Agar masukan terkumpul untuk tim, buat formulir di layanan seperti Formspree atau Google Apps Script, lalu isi alamatnya di `feedbackEndpoint` pada `js/config.js`.

Sumber data angka sampah: SIPSN KLH 2025, GoodStats, Kementerian Lingkungan Hidup, WALHI (lihat proposal).
