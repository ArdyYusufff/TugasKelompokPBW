/**
 * ============================================================================
 * NextLevel Gaming - Script Interaksi Utama (Vanilla JavaScript)
 * Projek UTS Pemrograman Berbasis Web - Universitas Gunadarma
 *
 * Seluruh data usaha dan tarif dapat diubah dengan mudah pada objek
 * BUSINESS_CONFIG di bawah ini.
 * ============================================================================
 */

'use strict';

/* 1. KONFIGURASI DATA USAHA & HARGA (Mudah diubah untuk pemeliharaan) */
const BUSINESS_CONFIG = {
  name: 'NextLevel Gaming',
  slogan: 'Play More. Level Up.',
  // Format nomor WhatsApp internasional tanpa tanda '+' atau spasi
  whatsappNumber: '6281234567890',
  packages: {
    'ps4-regular': {
      label: 'PS4 Regular',
      pricePerHour: 8000,
    },
    'ps5-premium': {
      label: 'PS5 Premium',
      pricePerHour: 15000,
    },
    'ps5-vip': {
      label: 'PS5 VIP Room',
      pricePerHour: 25000,
    },
  },
};

/**
 * Memformat angka menjadi format mata uang Rupiah (contoh: Rp16.000).
 * @param {number} amount
 * @returns {string}
 */
function formatRupiah(amount) {
  return 'Rp' + new Intl.NumberFormat('id-ID').format(amount);
}

/**
 * Mengambil tanggal hari ini dalam format YYYY-MM-DD (zona waktu lokal).
 * @returns {string}
 */
function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Menambahkan baris informasi aman (tanpa innerHTML) ke elemen ringkasan hasil form.
 * @param {HTMLElement} container
 * @param {Array<{label: string, value: string}>} items
 */
function renderSummaryItems(container, items) {
  container.innerHTML = '';
  items.forEach((item) => {
    const row = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = `${item.label}: `;
    const text = document.createTextNode(item.value);
    row.appendChild(strong);
    row.appendChild(text);
    container.appendChild(row);
  });
}

/* 2. FALLBACK GAMBAR ANTI-BROKEN */
function initImageFallback() {
  const images = document.querySelectorAll('.media-frame img');
  images.forEach((img) => {
    const frame = img.closest('.media-frame');
    if (!frame) return;

    const markBroken = () => {
      frame.classList.add('is-broken');
    };

    img.addEventListener('error', markBroken);

    if (img.complete && img.naturalWidth === 0) {
      markBroken();
    }
  });
}

/* 3. HAMBURGER MENU (NAVIGASI MOBILE) */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (!hamburgerBtn || !mobileDrawer) return;

  const setMenuOpen = (isOpen) => {
    mobileDrawer.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    hamburgerBtn.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
  };

  hamburgerBtn.addEventListener('click', () => {
    const currentlyOpen = mobileDrawer.classList.contains('is-open');
    setMenuOpen(!currentlyOpen);
  });

  // Tutup menu ketika salah satu tautan diklik
  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Tutup menu dengan tombol Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
      setMenuOpen(false);
      hamburgerBtn.focus();
    }
  });

  // Reset drawer jika layar diperlebar ke mode desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && mobileDrawer.classList.contains('is-open')) {
      setMenuOpen(false);
    }
  });
}

/* 5. FILTER KATALOG LAYANAN (HALAMAN SERVICES) */
function initCatalogFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('#catalog-grid .service-card');
  const countLabel = document.getElementById('catalog-count');

  if (filterButtons.length === 0 || serviceCards.length === 0) return;

  const applyFilter = (selectedCategory) => {
    let visibleCount = 0;

    serviceCards.forEach((card) => {
      const categories = (card.getAttribute('data-category') || '').split(' ');
      const shouldShow =
        selectedCategory === 'all' || categories.includes(selectedCategory);

      card.classList.toggle('is-hidden', !shouldShow);
      if (shouldShow) {
        visibleCount += 1;
      }
    });

    if (countLabel) {
      countLabel.textContent = `Menampilkan ${visibleCount} layanan tersedia`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((item) => item.classList.remove('is-active'));
      btn.classList.add('is-active');

      const category = btn.getAttribute('data-filter') || 'all';
      applyFilter(category);
    });
  });
}

/* 6. KALKULATOR HARGA RENTAL OTOMATIS (HALAMAN SERVICES) */
function initRentalCalculator() {
  const calcConsole = document.getElementById('calc-console');
  const calcDuration = document.getElementById('calc-duration');
  const summaryName = document.getElementById('calc-summary-name');
  const summaryRate = document.getElementById('calc-summary-rate');
  const summaryHours = document.getElementById('calc-summary-hours');
  const summaryTotal = document.getElementById('calc-summary-total');
  const applyCalcBtn = document.getElementById('apply-calc-btn');
  const packageButtons = document.querySelectorAll('.select-package-btn');

  if (!calcConsole || !calcDuration) return;

  const updateCalculator = () => {
    const selectedKey = calcConsole.value;
    const pkg =
      BUSINESS_CONFIG.packages[selectedKey] ||
      BUSINESS_CONFIG.packages['ps4-regular'];

    let hours = parseInt(calcDuration.value, 10);
    if (Number.isNaN(hours) || hours < 1) hours = 1;
    if (hours > 12) hours = 12;

    const total = pkg.pricePerHour * hours;

    if (summaryName) summaryName.textContent = pkg.label;
    if (summaryRate) summaryRate.textContent = formatRupiah(pkg.pricePerHour);
    if (summaryHours) summaryHours.textContent = `${hours} jam`;
    if (summaryTotal) summaryTotal.textContent = formatRupiah(total);
  };

  calcConsole.addEventListener('change', updateCalculator);
  calcDuration.addEventListener('input', updateCalculator);
  calcDuration.addEventListener('blur', () => {
    let hours = parseInt(calcDuration.value, 10);
    if (Number.isNaN(hours) || hours < 1) hours = 1;
    if (hours > 12) hours = 12;
    calcDuration.value = String(hours);
    updateCalculator();
  });

  // Tombol "Hitung & Booking" pada kartu katalog
  packageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetConsole = btn.getAttribute('data-console');
      if (!targetConsole || !BUSINESS_CONFIG.packages[targetConsole]) return;

      calcConsole.value = targetConsole;
      updateCalculator();

      const bookingConsole = document.getElementById('booking-console');
      if (bookingConsole) {
        bookingConsole.value = targetConsole;
        bookingConsole.dispatchEvent(new Event('change'));
      }

      const calcSection = document.getElementById('kalkulator');
      if (calcSection) {
        calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Tombol "Gunakan Data ke Form Booking"
  if (applyCalcBtn) {
    applyCalcBtn.addEventListener('click', () => {
      const bookingConsole = document.getElementById('booking-console');
      const bookingDuration = document.getElementById('booking-duration');

      if (bookingConsole) {
        bookingConsole.value = calcConsole.value;
        bookingConsole.dispatchEvent(new Event('change'));
      }
      if (bookingDuration) {
        bookingDuration.value = calcDuration.value;
        bookingDuration.dispatchEvent(new Event('input'));
      }

      const bookingNameInput = document.getElementById('booking-name');
      if (bookingNameInput) {
        bookingNameInput.focus({ preventScroll: false });
      }
    });
  }

  // Dukungan parameter URL (?paket=ps5-premium) dari halaman Beranda / Footer
  const urlParams = new URLSearchParams(window.location.search);
  const paketParam = urlParams.get('paket');
  if (paketParam && BUSINESS_CONFIG.packages[paketParam]) {
    calcConsole.value = paketParam;
  }

  updateCalculator();
}

/* 7. VALIDASI & SIMULASI FORMULIR BOOKING (HALAMAN SERVICES) */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const nameInput = document.getElementById('booking-name');
  const consoleSelect = document.getElementById('booking-console');
  const dateInput = document.getElementById('booking-date');
  const timeInput = document.getElementById('booking-time');
  const durationInput = document.getElementById('booking-duration');
  const liveTotalEl = document.getElementById('booking-live-total');
  const resultBox = document.getElementById('booking-result');
  const summaryList = document.getElementById('booking-summary-list');
  const waLink = document.getElementById('booking-wa-link');

  // Set tanggal default dan batas minimum ke hari ini
  const todayStr = getTodayDateString();
  if (dateInput) {
    dateInput.min = todayStr;
    if (!dateInput.value) {
      dateInput.value = todayStr;
    }
  }

  // Sinkronkan paket dari parameter URL (?paket=...)
  const urlParams = new URLSearchParams(window.location.search);
  const paketParam = urlParams.get('paket');
  if (paketParam && BUSINESS_CONFIG.packages[paketParam] && consoleSelect) {
    consoleSelect.value = paketParam;
  }

  // Perbarui estimasi harga live pada formulir booking
  const updateLiveTotal = () => {
    const pkg =
      BUSINESS_CONFIG.packages[consoleSelect.value] ||
      BUSINESS_CONFIG.packages['ps4-regular'];
    let hours = parseInt(durationInput.value, 10);
    if (Number.isNaN(hours) || hours < 1) hours = 1;
    if (hours > 12) hours = 12;

    if (liveTotalEl) {
      liveTotalEl.textContent = formatRupiah(pkg.pricePerHour * hours);
    }
  };

  consoleSelect.addEventListener('change', updateLiveTotal);
  durationInput.addEventListener('input', updateLiveTotal);
  updateLiveTotal();

  const setFieldError = (inputEl, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) inputEl.classList.toggle('is-invalid', Boolean(message));
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const consoleVal = consoleSelect.value;
    const dateVal = dateInput.value;
    const timeVal = timeInput.value;
    const durationVal = parseInt(durationInput.value, 10);

    // Validasi Nama
    if (nameVal.length < 3) {
      setFieldError(nameInput, 'error-booking-name', 'Nama minimal terdiri dari 3 karakter.');
      isValid = false;
    } else {
      setFieldError(nameInput, 'error-booking-name', '');
    }

    // Validasi Jenis Konsol
    if (!BUSINESS_CONFIG.packages[consoleVal]) {
      setFieldError(consoleSelect, 'error-booking-console', 'Silakan pilih jenis konsol.');
      isValid = false;
    } else {
      setFieldError(consoleSelect, 'error-booking-console', '');
    }

    // Validasi Tanggal
    if (!dateVal) {
      setFieldError(dateInput, 'error-booking-date', 'Tanggal bermain wajib dipilih.');
      isValid = false;
    } else if (dateVal < todayStr) {
      setFieldError(dateInput, 'error-booking-date', 'Tanggal tidak boleh sebelum hari ini.');
      isValid = false;
    } else {
      setFieldError(dateInput, 'error-booking-date', '');
    }

    // Validasi Jam Mulai
    if (!timeVal) {
      setFieldError(timeInput, 'error-booking-time', 'Jam mulai wajib diisi.');
      isValid = false;
    } else {
      setFieldError(timeInput, 'error-booking-time', '');
    }

    // Validasi Durasi
    if (Number.isNaN(durationVal) || durationVal < 1 || durationVal > 12) {
      setFieldError(
        durationInput,
        'error-booking-duration',
        'Durasi bermain harus antara 1 hingga 12 jam.'
      );
      isValid = false;
    } else {
      setFieldError(durationInput, 'error-booking-duration', '');
    }

    if (!isValid) {
      if (resultBox) resultBox.classList.remove('is-visible');
      return;
    }

    const pkg = BUSINESS_CONFIG.packages[consoleVal];
    const totalCost = pkg.pricePerHour * durationVal;
    const formattedTotal = formatRupiah(totalCost);

    if (summaryList) {
      renderSummaryItems(summaryList, [
        { label: 'Status', value: 'Simulasi Booking Lokal (Belum Terhubung Server)' },
        { label: 'Nama Pemesan', value: nameVal },
        { label: 'Paket Konsol', value: `${pkg.label} (${formatRupiah(pkg.pricePerHour)}/jam)` },
        { label: 'Jadwal', value: `${dateVal} pukul ${timeVal} WIB` },
        { label: 'Durasi', value: `${durationVal} jam` },
        { label: 'Estimasi Total', value: formattedTotal },
      ]);
    }

    if (waLink) {
      const waMessage = [
        `Halo ${BUSINESS_CONFIG.name}, saya ingin melakukan pemesanan (simulasi web):`,
        `- Nama: ${nameVal}`,
        `- Paket: ${pkg.label}`,
        `- Tanggal: ${dateVal}`,
        `- Jam Mulai: ${timeVal} WIB`,
        `- Durasi: ${durationVal} jam`,
        `- Estimasi Biaya: ${formattedTotal}`,
      ].join('\n');

      waLink.href = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        waMessage
      )}`;
    }

    if (resultBox) {
      resultBox.classList.add('is-visible');
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

/* 8. VALIDASI & SIMULASI FORMULIR KONTAK (HALAMAN CONTACT) */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const topicSelect = document.getElementById('contact-topic');
  const messageInput = document.getElementById('contact-message');
  const resultBox = document.getElementById('contact-result');
  const summaryList = document.getElementById('contact-summary-list');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setFieldError = (inputEl, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) inputEl.classList.toggle('is-invalid', Boolean(message));
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const topicVal = topicSelect.value;
    const messageVal = messageInput.value.trim();

    if (nameVal.length < 3) {
      setFieldError(nameInput, 'error-contact-name', 'Nama minimal terdiri dari 3 karakter.');
      isValid = false;
    } else {
      setFieldError(nameInput, 'error-contact-name', '');
    }

    if (!emailPattern.test(emailVal)) {
      setFieldError(
        emailInput,
        'error-contact-email',
        'Masukkan format alamat email yang valid (contoh: nama@email.com).'
      );
      isValid = false;
    } else {
      setFieldError(emailInput, 'error-contact-email', '');
    }

    if (messageVal.length < 10) {
      setFieldError(
        messageInput,
        'error-contact-message',
        'Pesan minimal terdiri dari 10 karakter.'
      );
      isValid = false;
    } else {
      setFieldError(messageInput, 'error-contact-message', '');
    }

    if (!isValid) {
      if (resultBox) resultBox.classList.remove('is-visible');
      return;
    }

    if (summaryList) {
      renderSummaryItems(summaryList, [
        { label: 'Status', value: 'Simulasi Terkirim (Client-Side)' },
        { label: 'Pengirim', value: `${nameVal} (${emailVal})` },
        { label: 'Keperluan', value: topicVal },
        { label: 'Isi Pesan', value: messageVal },
      ]);
    }

    if (resultBox) {
      resultBox.classList.add('is-visible');
    }

    form.reset();
  });
}

/* 9. FAQ ACCORDION (HALAMAN CONTACT) */
function initFaqAccordion() {
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  if (faqTriggers.length === 0) return;

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const currentItem = trigger.closest('.faq-item');
      if (!currentItem) return;

      const isCurrentlyOpen = currentItem.classList.contains('is-open');

      // Tutup item lain agar tampilan tetap ringkas dan mudah dibaca
      document.querySelectorAll('.faq-item').forEach((item) => {
        item.classList.remove('is-open');
        const btn = item.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!isCurrentlyOpen) {
        currentItem.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* INISIALISASI SELURUH MODUL SAAT DOM SIAP */
document.addEventListener('DOMContentLoaded', () => {
  initImageFallback();
  initMobileMenu();
  initCatalogFilter();
  initRentalCalculator();
  initBookingForm();
  initContactForm();
  initFaqAccordion();
});
