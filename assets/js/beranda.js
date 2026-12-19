/* beranda.js - menampilkan ulos unggulan di halaman Beranda */
(function () {
  'use strict';

  const wadah = document.getElementById('daftar-unggulan');
  if (!wadah) return;

  const JUMLAH_TAMPIL = 3;

  Produk.ambilSemua()
    .then(function (daftar) {
      const unggulan = daftar
        .filter(function (p) { return p.unggulan; })
        .slice(0, JUMLAH_TAMPIL);

      wadah.textContent = '';
      if (unggulan.length === 0) {
        wadah.textContent = 'Belum ada produk unggulan.';
        return;
      }
      unggulan.forEach(function (p) {
        wadah.appendChild(Produk.buatKartu(p));
      });
    })
    .catch(function () {
      wadah.textContent = 'Produk belum bisa ditampilkan. Coba muat ulang halaman.';
    });
})();