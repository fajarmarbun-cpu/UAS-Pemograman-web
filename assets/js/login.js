/* login.js - form masuk (simulasi di browser, tanpa server) */
(function () {
  'use strict';

  const form = document.getElementById('form-login');
  const status = document.getElementById('status-login');
  const kolomSandi = document.getElementById('sandi');
  const tombolLihat = document.getElementById('lihat-sandi');
  const infoMasuk = document.getElementById('info-masuk');
  const teksMasuk = document.getElementById('teks-masuk');
  const tombolKeluar = document.getElementById('tombol-keluar');
  if (!form || !status || !kolomSandi || !tombolLihat || !infoMasuk || !teksMasuk || !tombolKeluar) return;

  const KUNCI_PENGGUNA = 'ulos-pengguna';
  const KUNCI_INGAT = 'ulos-email-ingat';

  function baca(kunci) {
    try {
      return JSON.parse(localStorage.getItem(kunci));
    } catch (e) {
      return null;
    }
  }

  function tulis(kunci, nilai) {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch (e) {
      /* penyimpanan tidak tersedia, abaikan */
    }
  }

  function hapus(kunci) {
    try {
      localStorage.removeItem(kunci);
    } catch (e) {
      /* abaikan */
    }
  }

  // tampilkan kotak "sudah masuk" kalau ada data pengguna
  function tampilkanStatusMasuk() {
    const pengguna = baca(KUNCI_PENGGUNA);
    infoMasuk.hidden = !pengguna;
    if (pengguna) {
      teksMasuk.textContent = 'Kamu sedang masuk sebagai ' + pengguna.email + '.';
    }
  }

  // tombol Tampilkan atau Sembunyikan kata sandi
  tombolLihat.addEventListener('click', function () {
    const tampil = kolomSandi.type === 'password';
    kolomSandi.type = tampil ? 'text' : 'password';
    tombolLihat.textContent = tampil ? 'Sembunyikan' : 'Tampilkan';
    tombolLihat.setAttribute('aria-pressed', String(tampil));
  });

  // formulir hanya sampai sini kalau email dan kata sandi sudah valid
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = form.elements.email.value.trim();

    // hanya email yang disimpan, kata sandi tidak pernah disimpan
    tulis(KUNCI_PENGGUNA, { email: email, waktu: new Date().toISOString() });
    if (form.elements.ingat.checked) {
      tulis(KUNCI_INGAT, email);
    } else {
      hapus(KUNCI_INGAT);
    }

    form.elements.sandi.value = '';
    status.textContent = 'Berhasil masuk.';
    tampilkanStatusMasuk();
  });

  tombolKeluar.addEventListener('click', function () {
    hapus(KUNCI_PENGGUNA);
    status.textContent = 'Kamu sudah keluar.';
    tampilkanStatusMasuk();
  });

  // isi email otomatis kalau pernah memilih "Ingat saya"
  const emailIngat = baca(KUNCI_INGAT);
  if (emailIngat) {
    form.elements.email.value = emailIngat;
    form.elements.ingat.checked = true;
  }
  tampilkanStatusMasuk();
})();
