/* keranjang.js - menyimpan isi keranjang di localStorage */
const Keranjang = (function () {
  'use strict';

  const KUNCI = 'ulos-keranjang';
  const BATAS = 99;

  // baca isi keranjang, kalau kosong atau rusak kembalikan daftar kosong
  function ambil() {
    try {
      const data = JSON.parse(localStorage.getItem(KUNCI));
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function simpan(daftar) {
    try {
      localStorage.setItem(KUNCI, JSON.stringify(daftar));
    } catch (e) {
      /* penyimpanan penuh atau dimatikan, abaikan */
    }
    document.dispatchEvent(new CustomEvent('keranjang:berubah'));
  }

  // tambah produk, kalau sudah ada jumlahnya ditambah
  function tambah(id, jumlah) {
    const daftar = ambil();
    const n = Math.max(1, Math.floor(Number(jumlah)) || 1);
    const ada = daftar.find(function (i) { return i.id === id; });
    if (ada) {
      ada.jumlah = Math.min(BATAS, ada.jumlah + n);
    } else {
      daftar.push({ id: id, jumlah: Math.min(BATAS, n) });
    }
    simpan(daftar);
  }

  // ubah jumlah satu produk (minimal 1, maksimal 99)
  function ubahJumlah(id, jumlah) {
    const daftar = ambil();
    const item = daftar.find(function (i) { return i.id === id; });
    if (!item) return;
    item.jumlah = Math.max(1, Math.min(BATAS, Math.floor(Number(jumlah)) || 1));
    simpan(daftar);
  }

  function hapus(id) {
    simpan(ambil().filter(function (i) { return i.id !== id; }));
  }

  function kosongkan() {
    simpan([]);
  }

  // jumlah seluruh barang, dipakai untuk angka di header nanti
  function totalItem() {
    return ambil().reduce(function (jumlah, i) { return jumlah + i.jumlah; }, 0);
  }

  return {
    ambil: ambil,
    tambah: tambah,
    ubahJumlah: ubahJumlah,
    hapus: hapus,
    kosongkan: kosongkan,
    totalItem: totalItem
  };
})();
