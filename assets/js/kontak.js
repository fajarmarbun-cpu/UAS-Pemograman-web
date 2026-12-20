/* kontak.js - menyimpan pesan di localStorage dan menampilkannya */
(function () {
  'use strict';

  const form = document.getElementById('form-kontak');
  const daftarEl = document.getElementById('daftar-pesan');
  const kosongEl = document.getElementById('pesan-kosong');
  const status = document.getElementById('status-kontak');
  const tombolHapus = document.getElementById('hapus-pesan');
  if (!form || !daftarEl || !kosongEl || !status || !tombolHapus) return;

  const KUNCI = 'ulos-pesan';
  const BATAS = 50;

  // baca pesan yang tersimpan, kalau kosong atau rusak kembalikan daftar kosong
  function baca() {
    try {
      const data = JSON.parse(localStorage.getItem(KUNCI));
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  // kembalikan true kalau berhasil tersimpan
  function simpan(data) {
    try {
      localStorage.setItem(KUNCI, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function teksWaktu(iso) {
    return new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
  }

  // satu pesan di daftar
  function buatItem(p) {
    const li = document.createElement('li');
    li.className = 'pesan-item';

    const nama = document.createElement('h3');
    nama.textContent = p.nama;

    const waktu = document.createElement('time');
    waktu.dateTime = p.waktu;
    waktu.textContent = teksWaktu(p.waktu);

    const email = document.createElement('p');
    email.className = 'pesan-item__email';
    email.textContent = p.email;

    const isi = document.createElement('p');
    isi.textContent = p.pesan;

    li.append(nama, waktu, email, isi);
    return li;
  }

  // tampilkan semua pesan, yang terbaru di atas
  function gambar() {
    const data = baca();
    daftarEl.textContent = '';
    kosongEl.hidden = data.length > 0;
    tombolHapus.hidden = data.length === 0;
    data.slice().reverse().forEach(function (p) {
      daftarEl.appendChild(buatItem(p));
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = baca();
    data.push({
      nama: form.elements.nama.value.trim(),
      email: form.elements.email.value.trim(),
      pesan: form.elements.pesan.value.trim(),
      waktu: new Date().toISOString()
    });
    const terbaru = data.slice(-BATAS);

    if (simpan(terbaru)) {
      form.reset();
      status.textContent = 'Pesan tersimpan. Untuk balasan lebih cepat, hubungi kami lewat WhatsApp.';
      gambar();
    } else {
      status.textContent = 'Pesan belum bisa disimpan di browser ini.';
    }
  });

  tombolHapus.addEventListener('click', function () {
    if (window.confirm('Hapus semua pesan yang tersimpan?')) {
      simpan([]);
      status.textContent = '';
      gambar();
    }
  });

  gambar();
})();
