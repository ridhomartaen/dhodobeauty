# Dhodo Beauty - Aplikasi Pemesanan Layanan Salon Kecantikan

> **Tugas Ujian Akhir Semester (UAS) - Pemrograman Web 1**
> Universitas Pamulang - Program Studi Sistem Informasi S-1
> Studi Kasus No. 13: Service Booking Management - Salon Kecantikan

Aplikasi website pemesanan layanan salon kecantikan untuk **menampilkan jenis perawatan**, **memilih layanan**, **menentukan jadwal**, dan **mencatat data pelanggan**.

## Teknologi yang Digunakan

- **HTML5** & Semantic HTML (`header`, `nav`, `section`, `article`, `footer`)
- **CSS3** responsif (Flexbox & Grid, media queries untuk mobile)
- **JavaScript** murni (ES5/ES6): function, selection, looping, object
- **jQuery 3.7.1** untuk filter, pencarian, modal, dan manipulasi DOM
- **LocalStorage** untuk menyimpan data pemesanan
- **Font Awesome 6** untuk ikon
- **Google Fonts** (Playfair Display & Poppins)

Tidak menggunakan framework frontend (React, Vue, dll.) maupun backend - sesuai ketentuan mata kuliah Pemrograman Web 1.

## Halaman Aplikasi

| Halaman | File | Deskripsi |
| --- | --- | --- |
| Beranda | `index.html` | Hero, info salon, fitur unggulan, layanan populer, cara pemesanan |
| Layanan | `services.html` | Daftar 16 layanan dalam 4 kategori, dengan filter & pencarian |
| Pemesanan | `booking.html` | Form pemesanan multi-langkah (pilih layanan, jadwal, data pelanggan) |
| Riwayat | `dashboard.html` | Manajemen pemesanan (statistik, filter, detail, ubah status, hapus) |

## 5 Fitur Utama

1. **Menampilkan Jenis Perawatan** - Daftar 16 layanan dalam 4 kategori (Perawatan Rambut, Wajah, Tubuh, Makeup) dengan deskripsi, durasi, dan harga.
2. **Memilih Layanan** - Pilih satu atau lebih layanan sekaligus dengan ringkasan real-time (total harga, durasi, jumlah).
3. **Menentukan Jadwal** - Pilih tanggal (tidak boleh hari lampau) dan slot jam tersedia (09.00 - 20.00).
4. **Mencatat Data Pelanggan** - Form lengkap dengan validasi (nama, telepon, email, jenis kelamin, umur, alamat, catatan).
5. **Manajemen Pemesanan** - Riwayat pemesanan tersimpan di LocalStorage dengan statistik, filter status, detail, ubah status, dan hapus.

## Fitur Tambahan

- Filter layanan berdasarkan kategori (jQuery)
- Pencarian real-time dengan debounce (jQuery)
- Validasi form lengkap (regex email, format telepon, minimum karakter)
- Modal sukses dengan nomor booking unik (format: `MW-YYYYMMDD-XXXX`)
- Statistik dashboard (total pemesanan, pendapatan, status)
- Siklus status pemesanan: Pending -> Confirmed -> Done -> Canceled
- Modal konfirmasi sebelum hapus
- Toast notification
- Desain responsif (mobile, tablet, desktop)
- Palet warna elegan: rose gold & soft pink

## Struktur Folder

```
salon-app/
├── index.html              # Halaman beranda
├── services.html           # Halaman daftar layanan
├── booking.html            # Halaman pemesanan
├── dashboard.html          # Halaman riwayat pemesanan
├── css/
│   └── style.css           # Stylesheet utama
├── js/
│   ├── data.js             # Data layanan (JavaScript object)
│   ├── main.js             # Logic umum + beranda
│   ├── services.js         # Logic halaman layanan (filter & search)
│   ├── booking.js          # Logic halaman pemesanan (form & validasi)
│   └── dashboard.js        # Logic halaman riwayat (CRUD LocalStorage)
├── assets/                 # Folder aset (kosong, siap untuk gambar)
└── README.md               # Dokumentasi ini
```

## Cara Menjalankan

### Opsi 1: Langsung buka file
Buka file `index.html` di browser (Chrome, Firefox, Edge, dll.).

### Opsi 2: Dengan server lokal
```bash
# Python 3
python3 -m http.server 8000

# Lalu buka http://localhost:8000 di browser
```

### Opsi 3: Live Server (VS Code)
Klik kanan `index.html` -> "Open with Live Server".

## Cara Publikasi ke GitHub Pages

1. Buat repository baru di GitHub (contoh: `dhodo-beauty`).
2. Upload semua file ke repository.
3. Buka **Settings** -> **Pages**.
4. Pada **Source**, pilih branch `main` dan folder `/root`.
5. Klik **Save**. Tunggu beberapa menit.
6. Situs akan tersedia di: `https://<username>.github.io/dhodo-beauty/`.

## Implementasi Syarat Wajib

| Syarat | Implementasi |
| --- | --- |
| Minimal 3 halaman HTML | 4 halaman: index, services, booking, dashboard |
| Minimal 5 fitur utama | 5 fitur + fitur tambahan (lihat daftar di atas) |
| HTML5 & Semantic HTML | `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`, `<form>` |
| CSS responsif | Media queries di `style.css` (992px, 768px, 480px) |
| JS: function | `formatRupiah()`, `formatDurasi()`, `validateForm()`, `saveBooking()`, dll. |
| JS: selection | `if/else`, `switch`, ternary, `filter()`, `indexOf()` |
| JS: looping | `for`, `forEach`, `filter`, `map` di seluruh file JS |
| JS: object | `salonData` object utama di `data.js`, object `state`, object `booking` |
| DOM & EventListener | `addEventListener`, manipulasi DOM di seluruh file JS |
| jQuery minimal 1 fitur | Filter kategori, pencarian, modal, animasi fadeIn, manipulasi class |
| Validasi form | Validasi lengkap di `booking.js` (9 field dengan pesan error) |
| LocalStorage | Penyimpanan pemesanan di `dhodo_beauty_bookings` key |

## Bobot Penilaian vs Implementasi

| Komponen | Bobot | Implementasi |
| --- | --- | --- |
| HTML dan struktur halaman | 10% | Semantic HTML5, 4 halaman terstruktur |
| CSS dan desain website | 15% | Desain elegan rose gold, responsif penuh |
| Fungsionalitas aplikasi | 25% | 5+ fitur utama berfungsi end-to-end |
| JavaScript dan logika program | 25% | Function, selection, looping, object lengkap |
| DOM, EventListener, dan jQuery | 15% | Kombinasi vanilla JS + jQuery di seluruh halaman |
| Dokumentasi dan pemahaman kode | 10% | README ini + komentar kode lengkap |

## Demo Data

Untuk mencoba aplikasi:
1. Buka halaman **Pemesanan**.
2. Pilih beberapa layanan (contoh: Potong Rambut, Facial Treatment).
3. Pilih tanggal besok dan jam 10:00.
4. Pilih therapist (opsional).
5. Isi data pelanggan lengkap.
6. Klik **Konfirmasi Pemesanan**.
7. Buka halaman **Riwayat** untuk melihat pemesanan tersimpan.

## Lisensi

Dibuat untuk tujuan edukasi - Tugas UAS Pemrograman Web 1, Universitas Pamulang.

---

&copy; 2026 Dhodo Beauty. All rights reserved.
