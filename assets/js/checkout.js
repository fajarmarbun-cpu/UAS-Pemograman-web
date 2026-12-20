/* checkout.js - ringkasan pesanan, simpan alamat, dan kirim pesan ke WhatsApp */
(function () {
  'use strict';

  const form = document.getElementById('form-penerima');
  const daftarEl = document.getElementById('daftar-ringkasan');
  const kosongEl = document.getElementById('info-kosong');
  const elSub = document.getElementById('subtotal');
  const elOngkir = document.getElementById('ongkir');
  const elTotal = document.getElementById('total');
  const pesanEl = document.getElementById('pesan-form');
  if (!form || !daftarEl) return;

  // GANTI dengan nomor WhatsApp toko, tanpa tanda + atau spasi, contoh 6281234567890
  const NOMOR_WA = '62XXXXXXXXXXX';
  const KUNCI_ALAMAT = 'ulos-alamat';

  // tarif contoh, ganti dengan tarif toko kalian
  const PENGIRIMAN = {
    reguler: { nama: 'Reguler', biaya: 25000 },
    ekspres: { nama: 'Ekspres', biaya: 45000 },
    ambil: { nama: 'Ambil di toko', biaya: 0 }
  };

  const KOLOM_ALAMAT = ['nama', 'telepon', 'email', 'alamat', 'provinsi', 'kota', 'kecamatan', 'kodepos'];

  let katalog = [];

  function metodeDipilih() {
    return PENGIRIMAN[form.elements.pengiriman.value] || PENGIRIMAN.reguler;
  }

  // barang di keranjang yang datanya masih ada di katalog
  function ambilIsi() {
    return Keranjang.ambil()
      .map(function (item) {
        const p = katalog.find(function (x) { return x.id === item.id; });
        return p ? { produk: p, jumlah: item.jumlah } : null;
      })
      .filter(Boolean);
  }

  function hitungSubtotal(isi) {
    return isi.reduce(function (jumlah, i) { return jumlah + i.produk.harga * i.jumlah; }, 0);
  }

  // tampilkan daftar barang dan total
  function gambarRingkasan() {
    const isi = ambilIsi();
    daftarEl.textContent = '';
    kosongEl.hidden = isi.length > 0;

    isi.forEach(function (i) {
      const li = document.createElement('li');
      const nama = document.createElement('span');
      nama.textContent = i.produk.nama + ' x ' + i.jumlah;
      const harga = document.createElement('span');
      harga.textContent = Produk.rupiah(i.produk.harga * i.jumlah);
      li.append(nama, harga);
      daftarEl.appendChild(li);
    });

    const subtotal = hitungSubtotal(isi);
    const ongkir = isi.length > 0 ? metodeDipilih().biaya : 0;
    elSub.textContent = Produk.rupiah(subtotal);
    elOngkir.textContent = Produk.rupiah(ongkir);
    elTotal.textContent = Produk.rupiah(subtotal + ongkir);
  }

  // isi formulir dari alamat yang pernah disimpan
  function muatAlamat() {
    let data = null;
    try {
      data = JSON.parse(localStorage.getItem(KUNCI_ALAMAT));
    } catch (e) {
      data = null;
    }
    if (!data) return;
    KOLOM_ALAMAT.forEach(function (nama) {
      if (data[nama] && form.elements[nama]) form.elements[nama].value = data[nama];
    });
    form.elements.simpan.checked = true;
  }

  function simpanAlamat() {
    try {
      if (form.elements.simpan.checked) {
        const data = {};
        KOLOM_ALAMAT.forEach(function (nama) { data[nama] = form.elements[nama].value.trim(); });
        localStorage.setItem(KUNCI_ALAMAT, JSON.stringify(data));
      } else {
        localStorage.removeItem(KUNCI_ALAMAT);
      }
    } catch (e) {
      /* penyimpanan tidak tersedia, abaikan */
    }
  }

  // susun teks pesan yang akan dikirim ke penjual
  function susunPesan(isi) {
    const f = form.elements;
    const metode = metodeDipilih();
    const subtotal = hitungSubtotal(isi);
    const baris = ['Halo Ulos Toba, saya ingin memesan:', ''];

    isi.forEach(function (i, nomor) {
      baris.push((nomor + 1) + '. ' + i.produk.nama + ' x ' + i.jumlah +
        ' = ' + Produk.rupiah(i.produk.harga * i.jumlah));
    });

    baris.push('');
    baris.push('Subtotal: ' + Produk.rupiah(subtotal));
    baris.push('Ongkir (' + metode.nama + '): ' + Produk.rupiah(metode.biaya));
    baris.push('Total: ' + Produk.rupiah(subtotal + metode.biaya));
    baris.push('');
    baris.push('Data penerima:');
    baris.push('Nama: ' + f.nama.value.trim());
    baris.push('Telepon: ' + f.telepon.value.trim());
    if (f.email.value.trim()) baris.push('Email: ' + f.email.value.trim());
    baris.push('Alamat: ' + f.alamat.value.trim() + ', Kec. ' + f.kecamatan.value.trim() +
      ', ' + f.kota.value.trim() + ', ' + f.provinsi.value.trim() + ' ' + f.kodepos.value.trim());
    if (f.catatan.value.trim()) baris.push('Catatan: ' + f.catatan.value.trim());
    return baris.join('\n');
  }

  form.addEventListener('change', function (e) {
    if (e.target.name === 'pengiriman') gambarRingkasan();
  });

  // formulir hanya sampai sini kalau semua kolom wajib sudah valid
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const isi = ambilIsi();
    if (isi.length === 0) {
      pesanEl.textContent = 'Keranjang masih kosong. Pilih ulos dulu di katalog.';
      return;
    }
    if (NOMOR_WA.indexOf('X') !== -1) {
      pesanEl.textContent = 'Nomor WhatsApp toko belum diisi di checkout.js.';
      return;
    }
    simpanAlamat();
    const alamat = 'https://wa.me/' + NOMOR_WA + '?text=' + encodeURIComponent(susunPesan(isi));
    window.open(alamat, '_blank', 'noopener');
    pesanEl.textContent = 'WhatsApp dibuka. Kirim pesannya agar pesanan kami terima.';
  });

  Produk.ambilSemua()
    .then(function (daftar) {
      katalog = daftar;
      muatAlamat();
      gambarRingkasan();
    })
    .catch(function () {
      pesanEl.textContent = 'Data produk belum bisa dimuat. Coba muat ulang halaman.';
    });
})();
