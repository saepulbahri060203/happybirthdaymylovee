# Birthday Surprise Website — Indri Awalia (Chapter 21)

Website kejutan ulang tahun eksklusif bernuansa **Pink Romantic Luxury** (Soft Pink, Baby Pink, Dusty Pink, Rose Gold, Gold, dan Cream) yang dibuat khusus untuk **Indri Awalia**.

## Struktur File

```text
indri-birthday-surprise/
├── index.html                   # Halaman utama website
├── css/
│   └── style.css                # Desain luxury, animasi 3D, dan responsif HP/Desktop
├── js/
│   ├── config.js                # PUSAT PENGATURAN (Edit teks, foto, video, musik di sini)
│   └── script.js                # Animasi partikel, kembang api, video, audio, & amplop 3D
├── assets/
│   ├── images/                  # Foto kenangan & momen tersimpan di folder ini
│   └── music/                   # Letakkan sometimes-i-wish.mp3 di folder ini
└── README.md
```

---

## Cara Mudah Mengedit Konten

Semua teks, foto, video, musik, surat cinta, dan timeline ada di **1 file**: [`js/config.js`](js/config.js).

1. **Mengubah Nama, Panggilan, & Ucapan Utama**
   Buka `js/config.js`, lalu edit bagian `recipient`, `opening`, dan `heroTyping`.

2. **Mengganti Foto Kenangan (`Our Little Memories`)**
   - Masukkan foto-foto kalian ke folder `assets/images/` (misalnya `foto-1.jpg`, `foto-2.jpg`, dst).
   - Buka `js/config.js`, cari bagian `memories`, lalu ubah `image`, `caption`, dan `note` sesuai foto kalian:
     ```js
     {
       image: "assets/images/foto-1.jpg",
       tag: "Memory 01",
       caption: "Senyum favoritku waktu jalan sore",
       note: "Hari itu kamu ketawa terus gara-gara es krimnya jatuh.",
       tilt: "-2.5deg",
       tape: "pink",
     }
     ```
   - Gunakan foto ukuran wajar (idealnya di bawah 1–2 MB per foto, format `.jpg` atau `.webp`) supaya website tetap ringan saat dibuka di HP.

3. **Memasang Musik Latar ("Sometimes I Wish" – Picture This)**
   - Simpan file musik `"Sometimes I Wish" – Picture This` dengan nama `sometimes-i-wish.mp3` ke folder `assets/music/` (sehingga path-nya menjadi `assets/music/sometimes-i-wish.mp3`).
   - Pengaturan di `js/config.js` sudah disiapkan:
     ```js
     music: {
       src: "assets/music/sometimes-i-wish.mp3",
       title: "Sometimes I Wish — Picture This",
       volume: 0.4,
     }
     ```

5. **Mengedit Surat Cinta (`A Letter For My Sayang`)**
   - Buka `js/config.js`, cari bagian `letter`, lalu ubah `greeting`, `paragraphs`, `closing`, dan `signature`.

6. **Mengisi Timeline Momen (`Our Special Moments`)**
   - Buka `js/config.js`, cari bagian `moments`, lalu ganti placeholder `date`, `title`, `image`, dan `story` dengan tanggal dan cerita asli kalian berdua.

---

## Cara Menjalankan Secara Lokal

Agar video, musik, dan semua fitur browser berjalan optimal (tidak dibatasi `file://`), jalankan melalui local server:

- **Opsi 1 (VS Code)**: Install ekstensi **Live Server**, klik kanan `index.html`, lalu pilih **Open with Live Server**.
- **Opsi 2 (Python)**: Buka terminal di dalam folder proyek ini, lalu jalankan:
  ```bash
  python -m http.server 8080
  ```
  Lalu buka `http://localhost:8080` di browser.

---

## Cara Upload ke GitHub Pages (Penting!)

Agar `css/style.css`, `js/`, dan `assets/` tidak error **404** di GitHub Pages (misal `https://username.github.io/happybirthdaymylovee/`):

1. Buka repository GitHub kamu → klik **Add file → Upload files**.
2. **Jangan** memakai tombol *"choose your files"* lalu memilih file satu per satu dari dalam subfolder (karena itu akan membuang folder `css/`, `js/`, `assets/` dan meletakkan semua file di root).
3. Sebaliknya, buka folder `indri-birthday-surprise` di Windows Explorer, pilih **semua isi folder ini** (`index.html`, `.nojekyll`, `README.md`, dan folder `css`, `js`, `assets`), lalu **seret (drag & drop) langsung** ke area upload GitHub.
4. Pastikan di daftar upload GitHub terlihat path berfolder seperti `css/style.css`, `js/config.js`, `js/script.js`, `assets/images/...`, dan `assets/music/sometimes-i-wish.mp3`, lalu klik **Commit changes**.

---

## Cara Hosting GRATIS ke Netlify

### Cara 1: Drag & Drop (Paling Cepat, Tanpa Coding Git)
1. Pastikan semua foto, video, dan musik sudah masuk di dalam folder `assets/` dan sudah tersimpan di `js/config.js`.
2. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop) (login gratis dengan akun Google/GitHub/Email).
3. **Tarik dan lepaskan seluruh folder proyek** (`indri-birthday-surprise`) ke area upload Netlify Drop.
   > **Penting**: Tarik **folder proyek utamanya** (yang di dalamnya ada `index.html`, `css/`, `js/`, `assets/`), bukan hanya file `index.html` saja, agar semua aset lokal ikut ter-upload.
4. Tunggu beberapa detik hingga deploy selesai, lalu salin link website (misal `https://happy-birthday-indri.netlify.app`). Kamu juga bisa mengganti nama domainnya di **Site configuration → Change site name**.

### Cara 2: Via GitHub + Netlify
1. Upload seluruh isi folder `indri-birthday-surprise` ke repository GitHub (boleh repository Private).
2. Login ke [https://app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Pilih repository tersebut, kosongkan *Build command*, isi *Publish directory* dengan `.` (titik), lalu klik **Deploy site**.
