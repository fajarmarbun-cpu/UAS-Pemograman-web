/* galeri.js - grid foto dari data/galeri.json dan lightbox */
(function () {
  'use strict';

  const grid = document.getElementById('grid-galeri');
  const kotak = document.getElementById('lightbox');
  const info = document.getElementById('info-galeri');
  if (!grid || !kotak || !info) return;

  const gambarBesar = document.getElementById('lightbox-gambar');
  const keterangan = document.getElementById('lightbox-ket');

  let daftar = [];
  let indeks = 0;

  // lokasi, tanggal, dan fotografer dalam satu kalimat
  function teksKeterangan(f) {
    return f.lokasi + ' | ' + f.tanggal + ' | Foto: ' + f.fotografer;
  }

  // satu foto di grid: tombol berisi gambar, lalu keterangannya
  function buatItem(f, i) {
    const item = document.createElement('figure');
    item.className = 'galeri__item';

    const tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'galeri__tombol';
    tombol.dataset.indeks = String(i);
    tombol.setAttribute('aria-label', 'Perbesar foto: ' + f.alt);

    const gambar = document.createElement('img');
    gambar.src = f.foto;
    gambar.alt = f.alt;
    gambar.width = 800;
    gambar.height = 600;
    gambar.loading = 'lazy';
    tombol.appendChild(gambar);

    const ket = document.createElement('figcaption');
    ket.className = 'galeri__ket';
    ket.textContent = teksKeterangan(f);

    item.append(tombol, ket);
    return item;
  }

  // tampilkan foto ke-i di lightbox, berputar kalau melewati ujung daftar
  function tampilkan(i) {
    indeks = (i + daftar.length) % daftar.length;
    const f = daftar[indeks];
    gambarBesar.src = f.foto;
    gambarBesar.alt = f.alt;
    keterangan.textContent = teksKeterangan(f);
  }

  function buka(i) {
    tampilkan(i);
    kotak.showModal();
  }

  // klik foto di grid
  grid.addEventListener('click', function (e) {
    const tombol = e.target.closest('button[data-indeks]');
    if (tombol) buka(Number(tombol.dataset.indeks));
  });

  // klik tombol di lightbox, atau klik area gelap di luar foto
  kotak.addEventListener('click', function (e) {
    if (e.target === kotak) {
      kotak.close();
      return;
    }
    const tombol = e.target.closest('button[data-aksi]');
    if (!tombol) return;
    if (tombol.dataset.aksi === 'tutup') kotak.close();
    if (tombol.dataset.aksi === 'sebelumnya') tampilkan(indeks - 1);
    if (tombol.dataset.aksi === 'berikutnya') tampilkan(indeks + 1);
  });

  // panah kiri dan kanan berpindah foto (Esc menutup otomatis)
  kotak.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') tampilkan(indeks - 1);
    if (e.key === 'ArrowRight') tampilkan(indeks + 1);
  });

  fetch('data/galeri.json')
    .then(function (respons) {
      if (!respons.ok) throw new Error('Gagal memuat galeri');
      return respons.json();
    })
    .then(function (data) {
      daftar = data;
      grid.textContent = '';
      daftar.forEach(function (f, i) {
        grid.appendChild(buatItem(f, i));
      });
      info.textContent = daftar.length + ' foto';
    })
    .catch(function () {
      info.textContent = 'Foto belum bisa ditampilkan. Coba muat ulang halaman.';
    });
})();
