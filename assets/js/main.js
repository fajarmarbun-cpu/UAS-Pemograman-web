/* main.js - dipakai di semua halaman */
(function () {
  'use strict';

  const tombol = document.querySelector('.hamburger');
  const navigasi = document.querySelector('.navigasi');
  if (!tombol || !navigasi) return;

  // buka atau tutup menu mobile
  function aturMenu(buka) {
    navigasi.classList.toggle('terbuka', buka);
    tombol.setAttribute('aria-expanded', String(buka));
    tombol.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
  }

  tombol.addEventListener('click', function () {
    aturMenu(!navigasi.classList.contains('terbuka'));
  });

  // Esc menutup menu
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navigasi.classList.contains('terbuka')) {
      aturMenu(false);
      tombol.focus();
    }
  });

  // klik salah satu link menutup menu
  navigasi.addEventListener('click', function (e) {
    if (e.target.closest('a')) aturMenu(false);
  });

  // kalau layar dilebarkan, menu kembali normal
  window.addEventListener('resize', function () {
    if (window.innerWidth > 960) aturMenu(false);
  });

  // halaman yang menginduk ke menu lain
  const induk = {
    'detail.html': 'katalog.html',
    'checkout.html': 'keranjang.html'
  };

  // beri tanda pada menu yang sedang aktif
  let halaman = location.pathname.split('/').pop() || 'index.html';
  halaman = induk[halaman] || halaman;
  navigasi.querySelectorAll('a').forEach(function (a) {
    if (a.getAttribute('href') === halaman) {
      a.setAttribute('aria-current', 'page');
    } else {
      a.removeAttribute('aria-current');
    }
  });

  // tahun otomatis di footer
  const tahun = document.getElementById('tahun');
  if (tahun) tahun.textContent = new Date().getFullYear();
})();
