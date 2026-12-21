# Ulos Toba

Website toko online ulos Batak, dibuat dengan HTML5, CSS3, dan JavaScript murni (tanpa framework).

## Tim
- Fajar Kristian Marbun - 250305047
- Yuyun Afrida Sari Lumbantobing - 250305046

## Tema dan Objek
- Tema: kerajinan dan produk lokal.
- Objek: ulos, tenun khas Batak dari Sumatera Utara. Toko berada di Tarutung.

## Fitur
- Beranda dengan ulos unggulan yang dibuat dari data JSON.
- Katalog dengan pencarian dan filter kategori.
- Detail produk dengan ukuran, bahan, makna motif, dan ulos terkait.
- Keranjang belanja (disimpan di localStorage) dengan ubah jumlah dan hapus.
- Data penerima, pilihan pengiriman, lalu pesanan dikirim lewat WhatsApp.
- Galeri foto dengan lightbox (elemen dialog).
- Kontak: formulir pesan yang disimpan di localStorage, info toko, dan profil tim.
- Halaman Tentang dan Login (login berupa simulasi di browser, tanpa server).
- Animasi kartu muncul saat di-scroll dan angka keranjang di menu yang melonjak.

## Struktur Folder
    index.html, tentang.html, katalog.html, detail.html, galeri.html,
    keranjang.html, checkout.html, kontak.html, login.html
    assets/css/style.css
    assets/js/    main.js, produk.js, beranda.js, katalog.js, detail.js,
                  keranjang.js, halaman-keranjang.js, checkout.js, galeri.js,
                  kontak.js, login.js, animasi.js
    assets/img/   favicon.svg, placeholder.svg, bukti/
    data/         produk.json, galeri.json

Data produk dan galeri disimpan terpisah di folder `data`, lalu dibaca JavaScript dengan `fetch`.

## Cara Menjalankan
1. Clone repository ini.
2. Buka foldernya di VS Code, klik kanan `index.html`, lalu pilih Open with Live Server.
3. Atau jalankan server lokal di folder proyek:

        python -m http.server 5500

   lalu buka `http://localhost:5500`.

Jangan membuka file HTML dengan klik dua kali, karena `fetch` ke folder `data` akan gagal.

## Pembagian Tugas
| Anggota | Tugas |
|---|---|
|Fajar kristian marbun| Struktur folder, halaman Beranda, data produk (JSON), Katalog, Keranjang, Galeri, Login, Tentang, README, pengujian Lighthouse |
|Yuyun Afrida Sari Lumbantobing| CSS dasar (warna, huruf, header, footer), menu hamburger, kartu unggulan, Detail produk, Data penerima dan WhatsApp, Kontak, animasi dan responsif |

## Bukti Pengujian
Skor Lighthouse (Performance dan Accessibility):

![Lighthouse Beranda](assets/img/bukti/lighthouse-beranda.png)
![Lighthouse Katalog](assets/img/bukti/lighthouse-katalog.png)
![Lighthouse Beranda versi HP](assets/img/bukti/lighthouse-beranda-mobile.png)

Rasio kontras warna teks (WCAG AA, minimal 4,5:1):

![Kontras 1](assets/img/bukti/kontras-1.png)
![Kontras 2](assets/img/bukti/kontras-2.png)
![Kontras 3](assets/img/bukti/kontras-3.png)
![Kontras 4](assets/img/bukti/kontras-4.png)
![Kontras 5](assets/img/bukti/kontras-5.png)
![Kontras 6](assets/img/bukti/kontras-6.png)

## Catatan
- Login dan formulir kontak berjalan di browser saja (localStorage), karena proyek ini tidak memakai server atau database.
- Harga, ukuran, bahan, dan foto produk masih contoh dan dapat diganti di `data/produk.json`.
