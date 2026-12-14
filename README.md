# NextLevel Gaming — Website Rental PlayStation

**Slogan:** *"Play More. Level Up."*  
**Mata Kuliah:** Pemrograman Berbasis Web (UTS) — Universitas Gunadarma  
**Teknologi:** HTML5, CSS3, dan Vanilla JavaScript (tanpa framework CSS/JS, tanpa backend & database).

---

## 1. Struktur Folder Proyek

```text
/
├── index.html          # Halaman 1: Home (Hero, Layanan Unggulan, Keunggulan)
├── about.html          # Halaman 2: About Us (Sejarah, Visi & Misi, Fasilitas, Galeri)
├── services.html       # Halaman 3: Services (Katalog + Filter, Kalkulator, Simulasi Booking)
├── contact.html        # Halaman 4: Contact Us (Info Usaha, Form Kontak Simulasi, FAQ)
├── css/
│   └── style.css       # Stylesheet CSS3 (Dark Theme: Hitam, Biru, Ungu & Responsif)
├── js/
│   └── main.js         # Vanilla JavaScript (Menu Mobile, Filter, Kalkulator, Validasi, FAQ)
├── src/assets/images/  # Aset gambar PlayStation & Gaming Lounge
└── README.md           # Dokumentasi UTS (Sitemap, Wireframe, Tabel Pengujian)
```

---

## 2. Cara Mengubah Data Usaha dan Tarif

Seluruh konfigurasi utama usaha dan tarif per jam dipusatkan di bagian atas file `js/main.js` pada objek `BUSINESS_CONFIG`:

```javascript
const BUSINESS_CONFIG = {
  name: 'NextLevel Gaming',
  slogan: 'Play More. Level Up.',
  whatsappNumber: '6281234567890',
  packages: {
    'ps4-regular': { label: 'PS4 Regular', pricePerHour: 8000 },
    'ps5-premium': { label: 'PS5 Premium', pricePerHour: 15000 },
    'ps5-vip': { label: 'PS5 VIP Room', pricePerHour: 25000 },
  },
};
```

Untuk menyesuaikan alamat, email, Instagram, atau jam operasional yang tampil statis, cukup ubah teks pada file `contact.html` dan bagian `<footer>` di masing-masing halaman HTML.

---

## 3. Sitemap Website

```text
NextLevel Gaming (Root)
├── Beranda (index.html)
│   ├── Navbar + Tombol Booking Sekarang
│   ├── Hero Section (NextLevel Gaming · Play More. Level Up.)
│   ├── Strip Informasi Cepat (Tarif, Kategori, Layar, Jam Buka)
│   ├── Layanan Unggulan (PS4 Regular, PS5 Premium, PS5 VIP Room)
│   ├── Keunggulan Rental
│   └── CTA Banner -> services.html#booking
│
├── Tentang Kami (about.html)
│   ├── Sejarah Singkat Usaha
│   ├── Visi & Misi
│   ├── Informasi Fasilitas (6 Fasilitas Utama)
│   └── Galeri Foto Tempat Rental
│
├── Layanan (services.html)
│   ├── Filter Katalog (Semua | PS4 | PS5 | VIP Room)
│   ├── Katalog Layanan (PS4 Regular Rp8.000/jam, PS5 Premium Rp15.000/jam, PS5 VIP Room Rp25.000/jam)
│   ├── Kalkulator Biaya Rental Otomatis
│   └── Formulir Simulasi Booking + Tombol Pemesanan WhatsApp
│
└── Kontak (contact.html)
    ├── Informasi Usaha (Alamat, WhatsApp, Email, Instagram, Jam Operasional)
    ├── Formulir Kontak (Simulasi Client-Side)
    └── FAQ Accordion (5 Pertanyaan Umum)
```

---

## 4. Wireframe Sederhana

### A. Halaman Home (`index.html`)

```text
+-------------------------------------------------------------------+
| [Logo] NextLevel Gaming    Beranda | Tentang | Layanan | Kontak  [Booking Sekarang] |
+-------------------------------------------------------------------+
| Rental PlayStation · Margonda, Depok                              |
| NextLevel Gaming               +-------------------------------+  |
| Play More. Level Up.           |   Foto Hero Gaming Lounge     |  |
| Pengenalan singkat usaha...    |   (PlayStation 5 & Layar 4K)  |  |
| [Booking Sekarang] [Lihat Paket] +-----------------------------+  |
+-------------------------------------------------------------------+
| Rp8.000/jam  |  3 Tier Ruang  |  4K 120Hz  |  10.00 - 01.00 WIB  |
+-------------------------------------------------------------------+
| LAYANAN UNGGULAN                                                  |
| +-----------------+  +-----------------+  +-----------------+     |
| | [Foto PS4]      |  | [Foto PS5]      |  | [Foto VIP Room] |     |
| | PS4 Regular     |  | PS5 Premium     |  | PS5 VIP Room    |     |
| | Rp8.000/jam     |  | Rp15.000/jam    |  | Rp25.000/jam    |     |
| +-----------------+  +-----------------+  +-----------------+     |
+-------------------------------------------------------------------+
| KEUNGGULAN RENTAL (4 Kolom)                                       |
| [Terawat]   [Visual 4K]   [Full AC & Wi-Fi]   [Booking Terjadwal] |
+-------------------------------------------------------------------+
| Footer: Brand · Navigasi · Layanan · Kontak                       |
+-------------------------------------------------------------------+
```

### B. Halaman About Us (`about.html`)

```text
+-------------------------------------------------------------------+
| Navbar                                                            |
+-------------------------------------------------------------------+
| Banner: Tentang NextLevel Gaming                                  |
+-------------------------------------------------------------------+
| Sejarah Singkat Usaha        |  [Foto Interior Lounge Lebar]      |
+-------------------------------------------------------------------+
| Visi                         |  Misi (01 - 04)                    |
+-------------------------------------------------------------------+
| Informasi Fasilitas (Grid 3x2)                                    |
+-------------------------------------------------------------------+
| Galeri Foto Tempat Rental (Grid 2x2 dengan Caption)               |
+-------------------------------------------------------------------+
| Footer                                                            |
+-------------------------------------------------------------------+
```

### C. Halaman Services (`services.html`)

```text
+-------------------------------------------------------------------+
| Navbar                                                            |
+-------------------------------------------------------------------+
| Filter Bar: [Semua] [PS4] [PS5] [VIP Room]     Menampilkan 3 item |
| +-----------------+  +-----------------+  +-----------------+     |
| | PS4 Regular     |  | PS5 Premium     |  | PS5 VIP Room    |     |
| | [Hitung & Book] |  | [Hitung & Book] |  | [Hitung & Book] |     |
| +-----------------+  +-----------------+  +-----------------+     |
+-------------------------------------------------------------------+
| Kalkulator Biaya Rental        | Formulir Simulasi Booking        |
| - Jenis Konsol (Select)        | - Nama Lengkap                   |
| - Durasi (1-12 Jam)            | - Jenis Konsol                   |
| - Total Estimasi: RpXX.XXX     | - Tanggal & Jam Mulai            |
| [Gunakan Data ke Form Booking] | - Durasi (Jam)                   |
|                                | [Simulasikan Booking Sekarang]   |
|                                | -> Ringkasan + [Pesan WhatsApp]  |
+-------------------------------------------------------------------+
| Footer                                                            |
+-------------------------------------------------------------------+
```

### D. Halaman Contact Us (`contact.html`)

```text
+-------------------------------------------------------------------+
| Navbar                                                            |
+-------------------------------------------------------------------+
| Informasi Lokasi & Kontak      | Formulir Kontak (Simulasi)       |
| - Alamat Usaha                 | - Nama Lengkap                   |
| - WhatsApp (+62 812-3456-7890) | - Alamat Email                   |
| - Email & Instagram            | - Keperluan (Select)             |
| - Jam Operasional              | - Pesan (Textarea)               |
|                                | [Kirim Pesan Simulasi]           |
+-------------------------------------------------------------------+
| FAQ Accordion                                                     |
| [v] Apakah harus melakukan booking sebelum datang?                |
| [+] Berapa jumlah stik yang didapat untuk setiap paket?           |
| [+] Game apa saja yang sudah terpasang di PS4 dan PS5?            |
+-------------------------------------------------------------------+
| Footer                                                            |
+-------------------------------------------------------------------+
```

---

## 5. Tabel Pengujian Fungsional (Black-Box Testing)

| No | Fitur / Halaman | Skenario Pengujian | Hasil yang Diharapkan | Status |
|----|-----------------|--------------------|-----------------------|--------|
| 1 | Navigasi Desktop & CTA | Klik setiap menu (`Beranda`, `Tentang Kami`, `Layanan`, `Kontak`) dan tombol `Booking Sekarang` | Halaman berpindah sesuai tujuan tanpa link rusak (`404`) dan menu aktif tertandai garis bawah | Valid |
| 2 | Hamburger Menu (Mobile) | Buka tampilan layar `<= 860px`, klik tombol hamburger, pilih menu, lalu tekan `Escape` | Drawer navigasi terbuka/tertutup halus, atribut `aria-expanded` berubah, dan tombol `Escape` menutup menu | Valid |
| 3 | Parameter Paket dari Home | Klik tombol `Pilih Paket` pada kartu `PS5 Premium` di `index.html` | Mengarahkan ke `services.html?paket=ps5-premium#booking` dan otomatis memilih `PS5 Premium` di kalkulator & form | Valid |
| 4 | Filter Katalog Layanan | Klik tab `Semua`, `PS4`, `PS5`, dan `VIP Room` di `services.html` | Kartu layanan tersaring sesuai kategori dan teks jumlah layanan (`Menampilkan X layanan tersedia`) diperbarui | Valid |
| 5 | Kalkulator Biaya Rental | Pilih `PS5 VIP Room` (`Rp25.000`) dan ubah durasi menjadi `3` jam | Estimasi total langsung berubah otomatis menjadi `Rp75.000` dengan rincian tarif per jam & durasi | Valid |
| 6 | Transfer Data Kalkulator | Klik tombol `Gunakan Data ke Form Booking` | Pilihan konsol dan durasi pada formulir booking tersinkronisasi dan fokus berpindah ke input nama | Valid |
| 7 | Validasi Form Booking | Submit form booking saat nama kosong atau tanggal sebelum hari ini | Pengiriman ditahan, pesan error tampil di bawah input terkait, dan ringkasan tidak muncul | Valid |
| 8 | Simulasi Booking & WhatsApp | Isi semua field booking valid (`PS5 Premium`, `2 jam`) lalu submit | Muncul kotak ringkasan simulasi booking lengkap dan tautan `Lanjutkan Pemesanan via WhatsApp` berisi pesan otomatis | Valid |
| 9 | Validasi Form Kontak | Submit form kontak di `contact.html` dengan email tidak valid atau pesan `< 10` karakter | Pesan validasi tampil pada field terkait; saat diisi valid, ringkasan simulasi terkirim muncul dan form ter-reset | Valid |
| 10 | FAQ Accordion | Klik pertanyaan pada daftar FAQ di `contact.html` | Jawaban terbuka/tertutup dengan ikon `+` berputar dan hanya satu item aktif pada satu waktu | Valid |
| 11 | Animasi Scroll & Responsivitas | Gulir halaman dari atas ke bawah pada viewport desktop (`1440px`) dan mobile (`375px`) | Elemen `.reveal` muncul halus saat masuk viewport tanpa horizontal overflow atau console error | Valid |
