/* katalog.js - pencarian dan filter kategori di halaman Katalog */
(function () {
  'use strict';

  const grid = document.getElementById('daftar-produk');
  const kolomCari = document.getElementById('cari');
  const wadahFilter = document.getElementById('filter-kategori');
  const info = document.getElementById('info-hasil');
  if (!grid || !kolomCari || !wadahFilter || !info) return;

  let semua = [];
  let kategoriAktif = 'Semua';

  // tampilkan kartu sesuai kata kunci dan kategori yang dipilih
  function tampilkan() {
    const kata = kolomCari.value.trim().toLowerCase();
    const hasil = semua.filter(function (p) {
      const cocokKategori = kategoriAktif === 'Semua' || p.kategori === kategoriAktif;
      const cocokKata = p.nama.toLowerCase().includes(kata) ||
                        p.kategori.toLowerCase().includes(kata);
      return cocokKategori && cocokKata;
    });

    grid.textContent = '';
    hasil.forEach(function (p) {
      grid.appendChild(Produk.buatKartu(p));
    });

    info.textContent = hasil.length > 0
      ? hasil.length + ' produk ditemukan'
      : 'Tidak ada produk yang cocok. Coba kata kunci lain.';
  }

  // tandai tombol filter yang sedang dipilih
  function tandaiAktif() {
    wadahFilter.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.kategori === kategoriAktif));
    });
  }

  // buat tombol filter dari kategori yang ada di data
  function buatFilter() {
    const daftar = ['Semua'];
    semua.forEach(function (p) {
      if (!daftar.includes(p.kategori)) daftar.push(p.kategori);
    });
    daftar.forEach(function (nama) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter__tombol';
      b.textContent = nama;
      b.dataset.kategori = nama;
      wadahFilter.appendChild(b);
    });
    tandaiAktif();
  }

  wadahFilter.addEventListener('click', function (e) {
    const tombol = e.target.closest('button');
    if (!tombol) return;
    kategoriAktif = tombol.dataset.kategori;
    tandaiAktif();
    tampilkan();
  });

  kolomCari.addEventListener('input', tampilkan);

  Produk.ambilSemua()
    .then(function (daftar) {
      semua = daftar;
      buatFilter();
      tampilkan();
    })
    .catch(function () {
      info.textContent = 'Produk belum bisa ditampilkan. Coba muat ulang halaman.';
    });
})();
