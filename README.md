# Website Lokarasa — Setiap Momen, Ada Rasanya

Website resmi **Lokarasa** yang dikonversi dari desain Canva menjadi kode HTML5, CSS3, dan JavaScript statis yang siap di-deploy ke **GitHub Pages** dan sudah terintegrasi dengan **Google Analytics 4 (GA4)**.

## Struktur Folder
```text
lokarasa-website/
├── index.html          # Halaman Beranda
├── menu.html           # Halaman Daftar Menu & Filter Kategori
├── tentang-kami.html   # Halaman Cerita & Tim Lokarasa
├── kontak.html         # Halaman Sosial Media, Peta Lokasi & Kritik/Saran
├── css/
│   └── style.css       # Styling utama sesuai desain Canva
├── js/
│   └── main.js         # Interaksi pemesanan WhatsApp, filter menu & tracking GA4
└── assets/             # Seluruh aset gambar & logo resmi Lokarasa
```

## Cara Publish ke GitHub Pages
1. Buat repository baru di GitHub (misalnya: `lokarasa`).
2. Upload seluruh isi folder ini (`index.html`, `menu.html`, `tentang-kami.html`, `kontak.html`, folder `css/`, `js/`, dan `assets/`) ke root repository.
3. Buka tab **Settings** -> **Pages** pada repository GitHub Anda.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`, kemudian klik **Save**.
5. Tunggu 1–2 menit hingga link GitHub Pages aktif.

## Cara Mengaktifkan Google Analytics (GA4)
1. Buka [Google Analytics](https://analytics.google.com/) dan buat **Data Stream (Web)** untuk URL GitHub Pages Anda.
2. Salin **Measurement ID** Anda (formatnya `G-XXXXXXXXXX`).
3. Ganti seluruh teks `G-XXXXXXXXXX` pada bagian `<head>` di keempat file HTML (`index.html`, `menu.html`, `tentang-kami.html`, `kontak.html`) dengan Measurement ID milik Anda.
