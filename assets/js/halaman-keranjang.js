/* halaman-keranjang.js - menampilkan isi keranjang dan menghitung total */
(function () {
  'use strict';

  const daftarEl = document.getElementById('daftar-keranjang');
  const kosongEl = document.getElementById('keranjang-kosong');
  const ringkasanEl = document.getElementById('ringkasan');
  const elSub = document.getElementById('subtotal');
  const elOngkir = document.getElementById('ongkir');
  const elTotal = document.getElementById('total');
  if (!daftarEl || !kosongEl || !ringkasanEl) return;

  // ongkir sementara, ganti dengan tarif toko kalian
  const ONGKIR = 25000;
  let katalog = [];

  function cari(id) {
    return katalog.find(function (p) { return p.id === id; });
  }

  // tombol kecil untuk tambah, kurang, atau hapus
  function buatTombol(teks, aksi, id, label, kelas) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = teks;
    b.dataset.aksi = aksi;
    b.dataset.id = id;
    b.setAttribute('aria-label', label);
    if (kelas) b.className = kelas;
    return b;
  }

  // satu baris barang di keranjang
  function buatBaris(item, p) {
    const li = document.createElement('li');
    li.className = 'baris';

    const foto = document.createElement('div');
    foto.className = 'baris__foto';
    const gambar = document.createElement('img');
    gambar.src = p.foto;
    gambar.alt = p.alt;
    gambar.width = 800;
    gambar.height = 600;
    foto.appendChild(gambar);

    const info = document.createElement('div');
    info.className = 'baris__info';
    const nama = document.createElement('a');
    nama.className = 'baris__nama';
    nama.href = 'detail.html?id=' + encodeURIComponent(p.id);
    nama.textContent = p.nama;
    const harga = document.createElement('p');
    harga.className = 'baris__harga';
    harga.textContent = Produk.rupiah(p.harga) + ' per buah';
    info.append(nama, harga);

    const aksi = document.createElement('div');
    aksi.className = 'baris__aksi';
    const atur = document.createElement('div');
    atur.className = 'atur';
    const angka = document.createElement('output');
    angka.textContent = String(item.jumlah);
    atur.append(
      buatTombol('-', 'kurang', p.id, 'Kurangi jumlah ' + p.nama),
      angka,
      buatTombol('+', 'tambah', p.id, 'Tambah jumlah ' + p.nama)
    );
    const total = document.createElement('p');
    total.className = 'baris__total';
    total.textContent = Produk.rupiah(p.harga * item.jumlah);
    aksi.append(
      atur,
      total,
      buatTombol('Hapus', 'hapus', p.id, 'Hapus ' + p.nama + ' dari keranjang', 'tombol-hapus')
    );

    li.append(foto, info, aksi);
    return li;
  }

  // gambar ulang seluruh keranjang dan hitung total
  function gambar() {
    const isi = Keranjang.ambil().filter(function (i) { return cari(i.id); });
    daftarEl.textContent = '';

    if (isi.length === 0) {
      kosongEl.hidden = false;
      ringkasanEl.hidden = true;
      return;
    }
    kosongEl.hidden = true;
    ringkasanEl.hidden = false;

    let subtotal = 0;
    isi.forEach(function (item) {
      const p = cari(item.id);
      subtotal += p.harga * item.jumlah;
      daftarEl.appendChild(buatBaris(item, p));
    });

    elSub.textContent = Produk.rupiah(subtotal);
    elOngkir.textContent = Produk.rupiah(ONGKIR);
    elTotal.textContent = Produk.rupiah(subtotal + ONGKIR);
  }

  // satu pendengar untuk semua tombol di daftar
  daftarEl.addEventListener('click', function (e) {
    const tombol = e.target.closest('button[data-aksi]');
    if (!tombol) return;
    const id = tombol.dataset.id;
    const item = Keranjang.ambil().find(function (i) { return i.id === id; });
    if (!item) return;

    if (tombol.dataset.aksi === 'tambah') Keranjang.ubahJumlah(id, item.jumlah + 1);
    if (tombol.dataset.aksi === 'kurang') Keranjang.ubahJumlah(id, item.jumlah - 1);
    if (tombol.dataset.aksi === 'hapus') Keranjang.hapus(id);
    gambar();
  });

  Produk.ambilSemua()
    .then(function (daftar) {
      katalog = daftar;
      gambar();
    })
    .catch(function () {
      kosongEl.hidden = false;
      kosongEl.querySelector('p').textContent = 'Keranjang belum bisa ditampilkan. Coba muat ulang halaman.';
    });
})();
