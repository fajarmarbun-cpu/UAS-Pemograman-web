/* detail.js - menampilkan satu produk berdasarkan ?id= di alamat halaman */
(function () {
  'use strict';

  const wadah = document.getElementById('isi-detail');
  const bagianTerkait = document.getElementById('bagian-terkait');
  const daftarTerkait = document.getElementById('daftar-terkait');
  if (!wadah) return;

  const JUMLAH_TERKAIT = 3;
  const id = new URLSearchParams(location.search).get('id');

  // satu pasang label dan nilai untuk daftar spesifikasi
  function barisSpek(label, nilai) {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = nilai;
    return [dt, dd];
  }

  function tampilkanTidakAda() {
    document.title = 'Produk tidak ditemukan | Ulos Toba';
    wadah.textContent = 'Produk tidak ditemukan. Silakan pilih ulos dari katalog.';
  }

  // susun isi halaman detail dari data satu produk
  function buatDetail(p) {
    document.title = p.nama + ' | Ulos Toba';
    wadah.textContent = '';

    const foto = document.createElement('figure');
    foto.className = 'detail__foto';
    const gambar = document.createElement('img');
    gambar.src = p.foto;
    gambar.alt = p.alt;
    gambar.width = 800;
    gambar.height = 600;
    foto.appendChild(gambar);

    const info = document.createElement('div');
    info.className = 'detail__info';

    const kategori = document.createElement('p');
    kategori.className = 'label-kecil';
    kategori.textContent = p.kategori;

    const nama = document.createElement('h1');
    nama.textContent = p.nama;

    const harga = document.createElement('p');
    harga.className = 'detail__harga';
    harga.textContent = Produk.rupiah(p.harga);

    const spek = document.createElement('dl');
    spek.className = 'detail__spek';
    spek.append(...barisSpek('Ukuran', p.ukuran), ...barisSpek('Bahan', p.bahan));

    const judulMakna = document.createElement('h2');
    judulMakna.className = 'detail__judul-makna';
    judulMakna.textContent = 'Makna motif';
    const makna = document.createElement('p');
    makna.textContent = p.makna;

    const beli = document.createElement('div');
    beli.className = 'detail__beli';

    const kolom = document.createElement('div');
    kolom.className = 'jumlah';
    const label = document.createElement('label');
    label.htmlFor = 'jumlah';
    label.textContent = 'Jumlah';
    const input = document.createElement('input');
    input.type = 'number';
    input.id = 'jumlah';
    input.min = '1';
    input.max = '99';
    input.value = '1';
    kolom.append(label, input);

    const tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'tombol tombol--utama';
    tombol.id = 'tombol-keranjang';
    tombol.textContent = 'Tambah ke Keranjang';

    beli.append(kolom, tombol);

    const pesan = document.createElement('p');
    pesan.className = 'pesan-keranjang';
    pesan.setAttribute('aria-live', 'polite');

    // fitur keranjang dibuat di commit berikutnya, jadi dicek dulu
    tombol.addEventListener('click', function () {
      const jumlah = Math.max(1, Math.min(99, parseInt(input.value, 10) || 1));
      input.value = String(jumlah);
      if (typeof Keranjang !== 'undefined') {
        Keranjang.tambah(p.id, jumlah);
        pesan.textContent = jumlah + ' x ' + p.nama + ' ditambahkan ke keranjang.';
      } else {
        pesan.textContent = 'Keranjang belum tersedia.';
      }
    });

    info.append(kategori, nama, harga, spek, judulMakna, makna, beli, pesan);
    wadah.append(foto, info);
  }

  // tampilkan produk lain, utamakan yang sekategori
  function tampilkanTerkait(daftar, p) {
    const lain = daftar.filter(function (x) { return x.id !== p.id; });
    lain.sort(function (a, b) {
      return (b.kategori === p.kategori) - (a.kategori === p.kategori);
    });
    const pilihan = lain.slice(0, JUMLAH_TERKAIT);
    if (pilihan.length === 0) return;
    pilihan.forEach(function (x) {
      daftarTerkait.appendChild(Produk.buatKartu(x));
    });
    bagianTerkait.hidden = false;
  }

  if (!id) {
    tampilkanTidakAda();
    return;
  }

  Produk.ambilSemua()
    .then(function (daftar) {
      const p = daftar.find(function (x) { return x.id === id; });
      if (!p) {
        tampilkanTidakAda();
        return;
      }
      buatDetail(p);
      tampilkanTerkait(daftar, p);
    })
    .catch(function () {
      wadah.textContent = 'Produk belum bisa ditampilkan. Coba muat ulang halaman.';
    });
})();
