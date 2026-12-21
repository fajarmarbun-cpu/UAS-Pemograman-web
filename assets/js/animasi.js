/* animasi.js - kartu muncul saat di-scroll dan angka keranjang di menu */
(function () {
  'use strict';

  // hormati pengaturan "kurangi gerakan" di perangkat pengunjung
  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KUNCI_KERANJANG = 'ulos-keranjang';
  const SELEKTOR = '.kartu, .galeri__item, .anggota, .keunggulan article, .info-toko, .form-kontak';

  /* ---------- 1. elemen muncul perlahan saat di-scroll ---------- */
  function siapkanMuncul() {
    if (kurangiGerak || !('IntersectionObserver' in window)) return;

    const pengamat = new IntersectionObserver(function (daftar) {
      let urutan = 0;
      daftar.forEach(function (entri) {
        if (!entri.isIntersecting) return;
        const el = entri.target;
        // elemen yang muncul bersamaan dibuat bergantian
        el.style.transitionDelay = (urutan * 80) + 'ms';
        el.classList.add('terlihat');
        pengamat.unobserve(el);
        urutan += 1;
        // setelah selesai, kembalikan gaya asli supaya efek hover tetap jalan
        setTimeout(function () {
          el.classList.remove('muncul', 'terlihat');
          el.style.transitionDelay = '';
        }, 1000);
      });
    }, { threshold: 0.1 });

    function siapkan(el) {
      if (el.dataset.disiapkan) return;
      el.dataset.disiapkan = '1';
      el.classList.add('muncul');
      pengamat.observe(el);
    }

    function cari(akar) {
      if (akar.matches && akar.matches(SELEKTOR)) siapkan(akar);
      if (akar.querySelectorAll) akar.querySelectorAll(SELEKTOR).forEach(siapkan);
    }

    // elemen yang sudah ada di halaman
    cari(document);

    // kartu yang dibuat JavaScript setelah data dimuat
    new MutationObserver(function (catatan) {
      catatan.forEach(function (c) {
        c.addedNodes.forEach(function (n) {
          if (n.nodeType === 1) cari(n);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- 2. angka keranjang di menu ---------- */
  const tautan = document.querySelector('.menu a[href="keranjang.html"]');
  let lencana = null;
  let terakhir = 0;

  // jumlah seluruh barang di keranjang, dibaca langsung dari localStorage
  function hitungTotal() {
    try {
      const data = JSON.parse(localStorage.getItem(KUNCI_KERANJANG));
      if (!Array.isArray(data)) return 0;
      return data.reduce(function (jumlah, i) {
        return jumlah + (Number(i.jumlah) || 0);
      }, 0);
    } catch (e) {
      return 0;
    }
  }

  function buatLencana() {
    lencana = document.createElement('span');
    lencana.className = 'lencana';
    lencana.setAttribute('aria-hidden', 'true');
    lencana.hidden = true;
    tautan.appendChild(lencana);
    lencana.addEventListener('animationend', function () {
      lencana.classList.remove('lonjak');
    });
  }

  // ubah angka, dan lonjakkan kalau jumlahnya bertambah
  function perbarui() {
    const total = hitungTotal();
    lencana.textContent = total > 99 ? '99+' : String(total);
    lencana.hidden = total === 0;

    if (total > 0) {
      tautan.setAttribute('aria-label', 'Fitur, ' + total + ' barang di keranjang');
    } else {
      tautan.removeAttribute('aria-label');
    }

    if (total > terakhir && !kurangiGerak) {
      lencana.classList.remove('lonjak');
      void lencana.offsetWidth; // memaksa animasi mulai ulang
      lencana.classList.add('lonjak');
    }
    terakhir = total;
  }

  if (tautan) {
    buatLencana();
    terakhir = hitungTotal();
    perbarui();
    document.addEventListener('keranjang:berubah', perbarui);
    window.addEventListener('storage', perbarui);
  }

  siapkanMuncul();
})();
