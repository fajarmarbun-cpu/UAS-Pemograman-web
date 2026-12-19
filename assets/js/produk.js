/* produk.js - fungsi bersama untuk membaca data dan membuat kartu produk */
const Produk = (function () {
  'use strict';

  const LOKASI_DATA = 'data/produk.json';
  let simpanan = null;

  // data hanya diambil sekali, pemanggilan berikutnya memakai salinan
  async function ambilSemua() {
    if (simpanan) return simpanan;
    const respons = await fetch(LOKASI_DATA);
    if (!respons.ok) {
      throw new Error('Data produk gagal dimuat (' + respons.status + ')');
    }
    simpanan = await respons.json();
    return simpanan;
  }

  // cari satu produk berdasarkan id
  async function cariById(id) {
    const daftar = await ambilSemua();
    return daftar.find(function (p) { return p.id === id; }) || null;
  }

  // 650000 -> "Rp 650.000"
  function rupiah(angka) {
    return 'Rp ' + Number(angka).toLocaleString('id-ID');
  }

  // buat satu elemen kartu dari satu data produk
  function buatKartu(p) {
    const kartu = document.createElement('article');
    kartu.className = 'kartu';

    const foto = document.createElement('figure');
    foto.className = 'kartu__foto';
    const gambar = document.createElement('img');
    gambar.src = p.foto;
    gambar.alt = p.alt;
    gambar.width = 800;
    gambar.height = 600;
    gambar.loading = 'lazy';
    foto.appendChild(gambar);

    const isi = document.createElement('div');
    isi.className = 'kartu__isi';

    const kategori = document.createElement('p');
    kategori.className = 'kartu__kategori';
    kategori.textContent = p.kategori;

    const nama = document.createElement('h3');
    nama.className = 'kartu__nama';
    nama.textContent = p.nama;

    const harga = document.createElement('p');
    harga.className = 'kartu__harga';
    harga.textContent = rupiah(p.harga);

    const tombol = document.createElement('a');
    tombol.className = 'tombol tombol--garis tombol--kecil';
    tombol.href = 'detail.html?id=' + encodeURIComponent(p.id);
    tombol.textContent = 'Lihat Detail';
    tombol.setAttribute('aria-label', 'Lihat detail ' + p.nama);

    isi.append(kategori, nama, harga, tombol);
    kartu.append(foto, isi);
    return kartu;
  }

  return { ambilSemua: ambilSemua, cariById: cariById, rupiah: rupiah, buatKartu: buatKartu };
})();
