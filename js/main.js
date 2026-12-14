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

/**
 * Menampilkan notifikasi toast singkat di bagian bawah layar.
 * @param {string} message
 */
let toastTimer = null;
function showToast(message) {
  let toastEl = document.getElementById('app-toast');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'app-toast';
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }

  toastEl.textContent = message;
  toastEl.classList.add('is-visible');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2600);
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

/* 3. HEADER SCROLL ELEVATION & TOMBOL KEMBALI KE ATAS */
function initScrollEnhancements() {
  const header = document.querySelector('.site-header');

  const backToTopBtn = document.createElement('button');
  backToTopBtn.type = 'button';
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.setAttribute('aria-label', 'Kembali ke atas');
  backToTopBtn.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15" /></svg>';
  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 16);
    }
    backToTopBtn.classList.toggle('is-visible', y > 360);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* 4. ANIMASI SCROLL REVEAL */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.service-card, .feature-card, .gallery-card, .vm-panel, .panel-card, .cta-band'
  );
  if (targets.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    return;
  }

  targets.forEach((el, index) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(index % 4) * 55}ms`;
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* 5. STATUS JAM BUKA LIVE (BERANDA & KONTAK) */
function initLiveOpenStatus() {
  const badges = document.querySelectorAll('[data-live-status]');
  if (badges.length === 0) return;

  const now = new Date();
  const day = now.getDay(); // 0=Minggu, 1=Senin, ..., 5=Jumat, 6=Sabtu
  const hour = now.getHours();
  const minute = now.getMinutes();
  const timeVal = hour + minute / 60;

  // Senin–Kamis: 10.00–23.00 | Jumat–Minggu: 10.00–01.00 (lewat tengah malam)
  const isWeekend = day === 0 || day === 5 || day === 6;
  const isAfterMidnightWeekend = (day === 6 || day === 0 || day === 1) && timeVal < 1;

  let isOpen = false;
  let statusText = 'Tutup · Buka 10.00 WIB';

  if (isAfterMidnightWeekend) {
    isOpen = true;
    statusText = 'Sedang Buka · Sampai 01.00 WIB';
  } else if (isWeekend && timeVal >= 10) {
    isOpen = true;
    statusText = 'Sedang Buka · Sampai 01.00 WIB';
  } else if (!isWeekend && timeVal >= 10 && timeVal < 23) {
    isOpen = true;
    statusText = 'Sedang Buka · Sampai 23.00 WIB';
  }

  badges.forEach((badge) => {
    badge.className = `status-badge ${isOpen ? 'status-badge--open' : 'status-badge--closed'}`;
    badge.innerHTML = '';

    const dot = document.createElement('span');
    dot.className = 'status-dot';
    dot.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.textContent = statusText;

    badge.appendChild(dot);
    badge.appendChild(label);
  });
}

/* 6. HAMBURGER MENU & BACKDROP (NAVIGASI MOBILE) */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (!hamburgerBtn || !mobileDrawer) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'mobile-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(backdrop);

  const setMenuOpen = (isOpen) => {
    mobileDrawer.classList.toggle('is-open', isOpen);
    backdrop.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('drawer-open', isOpen);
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

  backdrop.addEventListener('click', () => setMenuOpen(false));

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

/* 7. FILTER KATALOG LAYANAN (HALAMAN SERVICES) */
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
    btn.setAttribute('aria-pressed', String(btn.classList.contains('is-active')));

    btn.addEventListener('click', () => {
      filterButtons.forEach((item) => {
        item.classList.remove('is-active');
        item.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      const category = btn.getAttribute('data-filter') || 'all';
      applyFilter(category);
    });
  });
}

/* 8A. PEMILIH KONSOL VISUAL (SINKRON DENGAN SELECT TERSEMBUNYI) */
function initConsolePickers() {
  const pickers = document.querySelectorAll('[data-console-picker]');
  if (pickers.length === 0) return;

  pickers.forEach((picker) => {
    const selectId = picker.getAttribute('data-console-picker');
    const selectEl = selectId ? document.getElementById(selectId) : null;
    if (!selectEl) return;

    const options = picker.querySelectorAll('.console-option');

    const syncVisual = () => {
      const currentVal = selectEl.value;
      options.forEach((opt) => {
        const isSelected = opt.getAttribute('data-value') === currentVal;
        opt.classList.toggle('is-selected', isSelected);
        opt.setAttribute('aria-checked', String(isSelected));
      });
    };

    options.forEach((opt) => {
      opt.addEventListener('click', () => {
        const nextVal = opt.getAttribute('data-value');
        if (!nextVal || selectEl.value === nextVal) return;
        selectEl.value = nextVal;
        syncVisual();
        selectEl.dispatchEvent(new Event('change'));
      });
    });

    selectEl.addEventListener('change', syncVisual);
    syncVisual();
  });
}

/* 8. KALKULATOR HARGA RENTAL OTOMATIS (HALAMAN SERVICES) */
function initRentalCalculator() {
  const calcConsole = document.getElementById('calc-console');
  const calcDuration = document.getElementById('calc-duration');
  const summaryName = document.getElementById('calc-summary-name');
  const summaryRate = document.getElementById('calc-summary-rate');
  const summaryHours = document.getElementById('calc-summary-hours');
  const summaryTotal = document.getElementById('calc-summary-total');
  const applyCalcBtn = document.getElementById('apply-calc-btn');
  const packageButtons = document.querySelectorAll('.select-package-btn');
  const stepperButtons = document.querySelectorAll('[data-calc-step]');
  const presetChips = document.querySelectorAll('[data-calc-hours]');

  if (!calcConsole || !calcDuration) return;

  const clampHours = (val) => {
    let hours = parseInt(val, 10);
    if (Number.isNaN(hours) || hours < 1) hours = 1;
    if (hours > 12) hours = 12;
    return hours;
  };

  const syncChipActive = (hours) => {
    presetChips.forEach((chip) => {
      const chipHours = parseInt(chip.getAttribute('data-calc-hours'), 10);
      chip.classList.toggle('is-active', chipHours === hours);
      chip.setAttribute('aria-pressed', String(chipHours === hours));
    });
  };

  const updateCalculator = (animate = false) => {
    const selectedKey = calcConsole.value;
    const pkg =
      BUSINESS_CONFIG.packages[selectedKey] ||
      BUSINESS_CONFIG.packages['ps4-regular'];

    const hours = clampHours(calcDuration.value);
    const total = pkg.pricePerHour * hours;

    if (summaryName) summaryName.textContent = pkg.label;
    if (summaryRate) summaryRate.textContent = formatRupiah(pkg.pricePerHour);
    if (summaryHours) summaryHours.textContent = `${hours} jam`;
    if (summaryTotal) {
      summaryTotal.textContent = formatRupiah(total);
      if (animate) {
        summaryTotal.classList.remove('is-updated');
        void summaryTotal.offsetWidth;
        summaryTotal.classList.add('is-updated');
      }
    }

    syncChipActive(hours);
  };

  calcConsole.addEventListener('change', () => updateCalculator(true));
  calcDuration.addEventListener('input', () => updateCalculator(true));
  calcDuration.addEventListener('blur', () => {
    calcDuration.value = String(clampHours(calcDuration.value));
    updateCalculator(false);
  });

  // Tombol stepper (-) dan (+)
  stepperButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = parseInt(btn.getAttribute('data-calc-step'), 10) || 0;
      const nextHours = clampHours(clampHours(calcDuration.value) + step);
      calcDuration.value = String(nextHours);
      updateCalculator(true);
    });
  });

  // Preset durasi cepat (1 Jam, 2 Jam, 3 Jam, 5 Jam)
  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const targetHours = clampHours(chip.getAttribute('data-calc-hours'));
      calcDuration.value = String(targetHours);
      updateCalculator(true);
    });
  });

  // Tombol "Hitung & Booking" pada kartu katalog
  packageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetConsole = btn.getAttribute('data-console');
      if (!targetConsole || !BUSINESS_CONFIG.packages[targetConsole]) return;

      calcConsole.value = targetConsole;
      calcConsole.dispatchEvent(new Event('change'));

      const bookingConsole = document.getElementById('booking-console');
      if (bookingConsole) {
        bookingConsole.value = targetConsole;
        bookingConsole.dispatchEvent(new Event('change'));
      }

      const calcSection = document.getElementById('kalkulator');
      if (calcSection) {
        calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      showToast(`Paket ${BUSINESS_CONFIG.packages[targetConsole].label} dipilih.`);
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
        bookingDuration.value = String(clampHours(calcDuration.value));
        bookingDuration.dispatchEvent(new Event('input'));
      }

      const bookingNameInput = document.getElementById('booking-name');
      if (bookingNameInput) {
        bookingNameInput.focus({ preventScroll: false });
      }
      showToast('Data kalkulator disalin ke formulir booking.');
    });
  }

  // Dukungan parameter URL (?paket=ps5-premium) dari halaman Beranda / Footer
  const urlParams = new URLSearchParams(window.location.search);
  const paketParam = urlParams.get('paket');
  if (paketParam && BUSINESS_CONFIG.packages[paketParam]) {
    calcConsole.value = paketParam;
    calcConsole.dispatchEvent(new Event('change'));
  }

  updateCalculator(false);
}

/**
 * Memformat tanggal YYYY-MM-DD menjadi format Indonesia ringkas (contoh: Senin, 14 Des 2026).
 * @param {string} isoDate
 * @returns {string}
 */
function formatDateIndo(isoDate) {
  if (!isoDate) return 'Pilih tanggal';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
  ];
  return `${days[dateObj.getDay()]}, ${d} ${months[m - 1]} ${y}`;
}

/**
 * Menghitung rentang waktu sesi bermain (contoh: 14.00 – 16.00 WIB).
 * @param {string} startTime - format HH:MM
 * @param {number} hours
 * @returns {string}
 */
function formatSessionRange(startTime, hours) {
  const [startH, startM] = (startTime || '14:00').split(':').map(Number);
  const endH = (startH + hours) % 24;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(startH)}.${pad(startM || 0)} – ${pad(endH)}.${pad(startM || 0)} WIB`;
}

/* 9. VALIDASI & SIMULASI FORMULIR BOOKING (HALAMAN SERVICES) */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const nameInput = document.getElementById('booking-name');
  const consoleSelect = document.getElementById('booking-console');
  const dateInput = document.getElementById('booking-date');
  const timeInput = document.getElementById('booking-time');
  const durationInput = document.getElementById('booking-duration');
  const liveTotalEl = document.getElementById('booking-live-total');
  const summaryPkgEl = document.getElementById('booking-summary-pkg');
  const summaryRateEl = document.getElementById('booking-summary-rate');
  const summaryScheduleEl = document.getElementById('booking-summary-schedule');
  const summaryHoursEl = document.getElementById('booking-summary-hours');
  const sessionRangeEl = document.getElementById('booking-session-range');
  const packageButtons = document.querySelectorAll('.select-package-btn');
  const resultBox = document.getElementById('booking-result');
  const summaryList = document.getElementById('booking-summary-list');
  const waLink = document.getElementById('booking-wa-link');

  // Elemen Custom Calendar Picker
  const calWrapper = document.getElementById('booking-calendar-wrapper');
  const dateTrigger = document.getElementById('booking-date-trigger');
  const dateDisplay = document.getElementById('booking-date-display');
  const calPopover = document.getElementById('booking-calendar-popover');
  const calMonthLabel = document.getElementById('cal-month-label');
  const calDaysGrid = document.getElementById('cal-days-grid');
  const calPrevBtn = document.getElementById('cal-prev-month');
  const calNextBtn = document.getElementById('cal-next-month');
  const quickDateBtns = document.querySelectorAll('[data-quick-date]');

  // Elemen Custom Time Slot Picker & Durasi
  const timeSlotGrid = document.getElementById('time-slot-grid');
  const bookingStepBtns = document.querySelectorAll('[data-booking-step]');
  const bookingHourChips = document.querySelectorAll('[data-booking-hours]');

  const monthNamesFull = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  const toIsoDate = (dateObj) => {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const clampHours = (val) => {
    let hours = parseInt(val, 10);
    if (Number.isNaN(hours) || hours < 1) hours = 1;
    if (hours > 12) hours = 12;
    return hours;
  };

  const getQuickDateIso = (type) => {
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    if (type === 'tomorrow') {
      base.setDate(base.getDate() + 1);
    } else if (type === 'weekend') {
      const day = base.getDay();
      // Cari Sabtu terdekat (atau gunakan hari ini jika sudah Sabtu/Minggu)
      const diff = day === 6 || day === 0 ? 0 : 6 - day;
      base.setDate(base.getDate() + diff);
    }
    return toIsoDate(base);
  };

  const setFieldError = (inputEl, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) {
      const hasError = Boolean(message);
      inputEl.classList.toggle('is-invalid', hasError);
      inputEl.setAttribute('aria-invalid', String(hasError));
    }
  };

  // Sinkronkan chip durasi aktif di form booking
  const syncBookingChips = (hours) => {
    bookingHourChips.forEach((chip) => {
      const val = parseInt(chip.getAttribute('data-booking-hours'), 10);
      chip.classList.toggle('is-active', val === hours);
      chip.setAttribute('aria-pressed', String(val === hours));
    });
  };

  // Perbarui estimasi harga live & rentang waktu sesi
  const updateLiveTotal = (animate = false) => {
    const pkg =
      BUSINESS_CONFIG.packages[consoleSelect.value] ||
      BUSINESS_CONFIG.packages['ps4-regular'];
    const hours = clampHours(durationInput.value);
    const rangeText = formatSessionRange(timeInput.value, hours);
    const dateText = formatDateIndo(dateInput.value);

    if (summaryPkgEl) summaryPkgEl.textContent = pkg.label;
    if (summaryRateEl) summaryRateEl.textContent = formatRupiah(pkg.pricePerHour);
    if (summaryScheduleEl) summaryScheduleEl.textContent = `${dateText} · ${rangeText}`;
    if (summaryHoursEl) summaryHoursEl.textContent = `${hours} jam`;

    if (liveTotalEl) {
      liveTotalEl.textContent = formatRupiah(pkg.pricePerHour * hours);
      if (animate) {
        liveTotalEl.classList.remove('is-updated');
        void liveTotalEl.offsetWidth;
        liveTotalEl.classList.add('is-updated');
      }
    }
    if (sessionRangeEl) {
      sessionRangeEl.textContent = rangeText;
    }
    syncBookingChips(hours);
  };

  // Render slot jam 24-jam WIB (Jumat–Minggu ada tambahan 23:00 & 00:00)
  const renderTimeSlots = (isoDate) => {
    if (!timeSlotGrid) return;
    const pickedDay = isoDate ? new Date(`${isoDate}T00:00:00`).getDay() : 1;
    const isWeekend = pickedDay === 0 || pickedDay === 5 || pickedDay === 6;

    const slots = [
      '10:00', '11:00', '12:00', '13:00', '14:00',
      '15:00', '16:00', '17:00', '18:00', '19:00',
      '20:00', '21:00', '22:00',
    ];
    if (isWeekend) {
      slots.push('23:00', '00:00');
    }

    if (!slots.includes(timeInput.value)) {
      timeInput.value = '14:00';
    }

    timeSlotGrid.innerHTML = '';
    slots.forEach((slot) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'time-slot-btn';
      btn.setAttribute('role', 'radio');
      btn.textContent = slot.replace(':', '.');
      const isSelected = timeInput.value === slot;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-checked', String(isSelected));

      btn.addEventListener('click', () => {
        timeInput.value = slot;
        timeSlotGrid.querySelectorAll('.time-slot-btn').forEach((item) => {
          const active = item === btn;
          item.classList.toggle('is-selected', active);
          item.setAttribute('aria-checked', String(active));
        });
        setFieldError(timeInput, 'error-booking-time', '');
        updateLiveTotal();
      });

      timeSlotGrid.appendChild(btn);
    });
  };

  // State Custom Calendar
  const todayObj = new Date();
  todayObj.setHours(0, 0, 0, 0);
  const initialTodayStr = toIsoDate(todayObj);
  let viewYear = todayObj.getFullYear();
  let viewMonth = todayObj.getMonth();

  const syncQuickDateButtons = (isoDate) => {
    quickDateBtns.forEach((btn) => {
      const type = btn.getAttribute('data-quick-date');
      btn.classList.toggle('is-active', getQuickDateIso(type) === isoDate);
    });
  };

  const renderCalendar = () => {
    if (!calDaysGrid || !calMonthLabel) return;
    calMonthLabel.textContent = `${monthNamesFull[viewMonth]} ${viewYear}`;
    calDaysGrid.innerHTML = '';

    const todayStr = getTodayDateString();
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    // Konversi Minggu=0..Sabtu=6 menjadi Senin=0..Minggu=6
    const startOffset = (firstDayOfMonth + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    for (let i = 0; i < startOffset; i += 1) {
      const emptyCell = document.createElement('span');
      emptyCell.className = 'calendar-day calendar-day--empty';
      calDaysGrid.appendChild(emptyCell);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayBtn = document.createElement('button');
      dayBtn.type = 'button';
      dayBtn.className = 'calendar-day';
      dayBtn.textContent = String(day);

      if (iso === todayStr) dayBtn.classList.add('is-today');
      if (iso === dateInput.value) dayBtn.classList.add('is-selected');
      if (iso < todayStr) {
        dayBtn.disabled = true;
      } else {
        dayBtn.addEventListener('click', () => {
          selectDate(iso);
          toggleCalendar(false);
        });
      }

      calDaysGrid.appendChild(dayBtn);
    }
  };

  const toggleCalendar = (open) => {
    if (!calPopover || !dateTrigger) return;
    const shouldOpen = typeof open === 'boolean' ? open : calPopover.hidden;
    calPopover.hidden = !shouldOpen;
    dateTrigger.setAttribute('aria-expanded', String(shouldOpen));
    if (shouldOpen) {
      renderCalendar();
    }
  };

  const selectDate = (isoDate) => {
    dateInput.value = isoDate;
    if (dateDisplay) {
      dateDisplay.textContent = formatDateIndo(isoDate);
    }
    const [y, m] = isoDate.split('-').map(Number);
    viewYear = y;
    viewMonth = m - 1;
    syncQuickDateButtons(isoDate);
    renderTimeSlots(isoDate);
    renderCalendar();
    setFieldError(dateTrigger, 'error-booking-date', '');
    updateLiveTotal();
  };

  if (dateTrigger) {
    dateTrigger.addEventListener('click', () => toggleCalendar());
  }

  if (calPrevBtn) {
    calPrevBtn.addEventListener('click', () => {
      viewMonth -= 1;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear -= 1;
      }
      renderCalendar();
    });
  }

  if (calNextBtn) {
    calNextBtn.addEventListener('click', () => {
      viewMonth += 1;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear += 1;
      }
      renderCalendar();
    });
  }

  quickDateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const iso = getQuickDateIso(btn.getAttribute('data-quick-date'));
      selectDate(iso);
      toggleCalendar(false);
    });
  });

  document.addEventListener('click', (event) => {
    if (calWrapper && calPopover && !calPopover.hidden && !calWrapper.contains(event.target)) {
      toggleCalendar(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && calPopover && !calPopover.hidden) {
      toggleCalendar(false);
      if (dateTrigger) dateTrigger.focus();
    }
  });

  // Stepper & Chips Durasi pada Form Booking
  bookingStepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = parseInt(btn.getAttribute('data-booking-step'), 10) || 0;
      durationInput.value = String(clampHours(clampHours(durationInput.value) + step));
      setFieldError(durationInput, 'error-booking-duration', '');
      updateLiveTotal();
    });
  });

  bookingHourChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      durationInput.value = String(clampHours(chip.getAttribute('data-booking-hours')));
      setFieldError(durationInput, 'error-booking-duration', '');
      updateLiveTotal();
    });
  });

  // Sinkronkan paket dari parameter URL (?paket=...)
  const urlParams = new URLSearchParams(window.location.search);
  const paketParam = urlParams.get('paket');
  if (paketParam && BUSINESS_CONFIG.packages[paketParam] && consoleSelect) {
    consoleSelect.value = paketParam;
    consoleSelect.dispatchEvent(new Event('change'));
  }

  // Tombol "Hitung & Booking" pada kartu katalog
  packageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetConsole = btn.getAttribute('data-console');
      if (!targetConsole || !BUSINESS_CONFIG.packages[targetConsole]) return;

      consoleSelect.value = targetConsole;
      consoleSelect.dispatchEvent(new Event('change'));

      const bookingPanel = document.getElementById('booking');
      if (bookingPanel) {
        bookingPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      showToast(`Paket ${BUSINESS_CONFIG.packages[targetConsole].label} dipilih.`);
    });
  });

  // Inisialisasi tanggal default hari ini & slot jam
  selectDate(dateInput.value || initialTodayStr);

  consoleSelect.addEventListener('change', () => updateLiveTotal(true));
  durationInput.addEventListener('input', () => updateLiveTotal(true));

  // Bersihkan pesan error langsung saat user mengetik
  [
    [nameInput, 'error-booking-name'],
    [consoleSelect, 'error-booking-console'],
    [durationInput, 'error-booking-duration'],
  ].forEach(([el, errId]) => {
    if (!el) return;
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, () => setFieldError(el, errId, ''));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const todayStr = getTodayDateString();
    let isValid = true;
    const nameVal = nameInput.value.trim();
    const consoleVal = consoleSelect.value;
    const dateVal = dateInput.value;
    const timeVal = timeInput.value;
    const rawDuration = durationInput.value.trim();
    const durationNum = Number(rawDuration);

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
      setFieldError(dateTrigger, 'error-booking-date', 'Tanggal bermain wajib dipilih.');
      isValid = false;
    } else if (dateVal < todayStr) {
      setFieldError(dateTrigger, 'error-booking-date', 'Tanggal tidak boleh sebelum hari ini.');
      isValid = false;
    } else {
      setFieldError(dateTrigger, 'error-booking-date', '');
    }

    // Validasi Jam Mulai (sesuai jam operasional 10.00–23.00 / 01.00)
    if (!timeVal) {
      setFieldError(timeInput, 'error-booking-time', 'Jam mulai wajib diisi.');
      isValid = false;
    } else {
      const [h, m] = timeVal.split(':').map(Number);
      const selectedHour = h + (m || 0) / 60;
      const pickedDay = dateVal ? new Date(`${dateVal}T00:00:00`).getDay() : 1;
      const isWeekendDay = pickedDay === 0 || pickedDay === 5 || pickedDay === 6;
      const inOperatingHours =
        (selectedHour >= 10 && selectedHour <= 23) ||
        (isWeekendDay && selectedHour >= 0 && selectedHour < 1);

      if (!inOperatingHours) {
        setFieldError(
          timeInput,
          'error-booking-time',
          'Pilih jam operasional (10.00–23.00 WIB, Jumat–Minggu sampai 01.00 WIB).'
        );
        isValid = false;
      } else {
        setFieldError(timeInput, 'error-booking-time', '');
      }
    }

    // Validasi Durasi (harus bilangan bulat 1–12)
    if (!Number.isInteger(durationNum) || durationNum < 1 || durationNum > 12) {
      setFieldError(
        durationInput,
        'error-booking-duration',
        'Durasi bermain harus bilangan bulat antara 1 hingga 12 jam.'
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
    const totalCost = pkg.pricePerHour * durationNum;
    const formattedTotal = formatRupiah(totalCost);
    const formattedDate = formatDateIndo(dateVal);
    const sessionRange = formatSessionRange(timeVal, durationNum);

    if (summaryList) {
      renderSummaryItems(summaryList, [
        { label: 'Status', value: 'Simulasi Booking Lokal (Belum Terhubung Server)' },
        { label: 'Nama Pemesan', value: nameVal },
        { label: 'Paket Konsol', value: `${pkg.label} (${formatRupiah(pkg.pricePerHour)}/jam)` },
        { label: 'Jadwal', value: `${formattedDate} · ${sessionRange}` },
        { label: 'Durasi', value: `${durationNum} jam` },
        { label: 'Estimasi Total', value: formattedTotal },
      ]);
    }

    if (waLink) {
      const waMessage = [
        `Halo ${BUSINESS_CONFIG.name}, saya ingin melakukan pemesanan (simulasi web):`,
        `- Nama: ${nameVal}`,
        `- Paket: ${pkg.label}`,
        `- Tanggal: ${formattedDate}`,
        `- Jam Bermain: ${sessionRange}`,
        `- Durasi: ${durationNum} jam`,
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
    showToast('Simulasi booking berhasil dibuat!');
  });
}

/* 10. VALIDASI & SIMULASI FORMULIR KONTAK (HALAMAN CONTACT) */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const topicSelect = document.getElementById('contact-topic');
  const messageInput = document.getElementById('contact-message');
  const charCountEl = document.getElementById('contact-char-count');
  const topicChips = form.querySelectorAll('.topic-chip');
  const resultBox = document.getElementById('contact-result');
  const summaryList = document.getElementById('contact-summary-list');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const updateCharCount = () => {
    if (!charCountEl || !messageInput) return;
    const len = messageInput.value.trim().length;
    charCountEl.textContent =
      len >= 10 ? `${len} karakter · Siap dikirim` : `${len} / min. 10 karakter`;
    charCountEl.classList.toggle('is-ready', len >= 10);
  };

  if (messageInput) {
    messageInput.addEventListener('input', updateCharCount);
    updateCharCount();
  }

  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.getAttribute('data-topic') || '';
      if (topicSelect) topicSelect.value = val;
      topicChips.forEach((item) => {
        const active = item === chip;
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-checked', String(active));
      });
    });
  });

  const setFieldError = (inputEl, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) {
      const hasError = Boolean(message);
      inputEl.classList.toggle('is-invalid', hasError);
      inputEl.setAttribute('aria-invalid', String(hasError));
    }
  };

  [
    [nameInput, 'error-contact-name'],
    [emailInput, 'error-contact-email'],
    [messageInput, 'error-contact-message'],
  ].forEach(([el, errId]) => {
    if (!el) return;
    el.addEventListener('input', () => setFieldError(el, errId, ''));
  });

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
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    form.reset();
    if (topicSelect) topicSelect.value = 'Informasi Booking';
    topicChips.forEach((chip, idx) => {
      const active = idx === 0;
      chip.classList.toggle('is-selected', active);
      chip.setAttribute('aria-checked', String(active));
    });
    updateCharCount();
    showToast('Pesan simulasi berhasil dikirim!');
  });
}

/* 11. TOMBOL SALIN KONTAK / ALAMAT (HALAMAN CONTACT) */
function initCopyButtons() {
  const buttons = document.querySelectorAll('[data-copy]');
  if (buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'Teks';
      if (!value) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement('textarea');
          temp.value = value;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast(`${label} berhasil disalin!`);
      } catch {
        showToast(`Gagal menyalin ${label.toLowerCase()}.`);
      }
    });
  });
}

/* 12. LIGHTBOX GALERI FOTO (HALAMAN ABOUT) */
function initGalleryLightbox() {
  const cards = Array.from(document.querySelectorAll('#galeri .gallery-card'));
  if (cards.length === 0) return;

  const items = cards
    .map((card) => {
      const img = card.querySelector('img');
      const title = card.querySelector('.gallery-title');
      const caption = card.querySelector('.gallery-caption');
      return {
        card,
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        title: title ? title.textContent : '',
        caption: caption ? caption.textContent : '',
      };
    })
    .filter((item) => item.src);

  if (items.length === 0) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Pratinjau foto galeri');
  lightbox.innerHTML = `
    <div class="lightbox-dialog">
      <button type="button" class="lightbox-btn lightbox-close" aria-label="Tutup pratinjau">&times;</button>
      <div class="lightbox-media">
        <img src="" alt="" />
      </div>
      <div class="lightbox-meta">
        <div>
          <h3 class="lightbox-title"></h3>
          <p class="lightbox-caption"></p>
        </div>
        <div class="lightbox-controls">
          <button type="button" class="lightbox-btn" data-lb-prev aria-label="Foto sebelumnya">&#8592;</button>
          <button type="button" class="lightbox-btn" data-lb-next aria-label="Foto berikutnya">&#8594;</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector('.lightbox-media img');
  const lbTitle = lightbox.querySelector('.lightbox-title');
  const lbCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('[data-lb-prev]');
  const nextBtn = lightbox.querySelector('[data-lb-next]');

  let activeIndex = 0;
  let lastTrigger = null;

  const showItem = (index) => {
    activeIndex = (index + items.length) % items.length;
    const item = items[activeIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbTitle.textContent = item.title;
    lbCaption.textContent = item.caption;
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger;
    showItem(index);
    lightbox.classList.add('is-open');
    document.body.classList.add('drawer-open');
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    if (lastTrigger) lastTrigger.focus();
  };

  items.forEach((item, index) => {
    item.card.setAttribute('tabindex', '0');
    item.card.setAttribute('role', 'button');
    item.card.setAttribute('aria-label', `Perbesar foto: ${item.title}`);

    item.card.addEventListener('click', () => openLightbox(index, item.card));
    item.card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(index, item.card);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => showItem(activeIndex - 1));
  nextBtn.addEventListener('click', () => showItem(activeIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showItem(activeIndex - 1);
    if (event.key === 'ArrowRight') showItem(activeIndex + 1);
  });
}

/* 13. FAQ ACCORDION (HALAMAN CONTACT) */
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
  initScrollEnhancements();
  initScrollReveal();
  initLiveOpenStatus();
  initMobileMenu();
  initCatalogFilter();
  initConsolePickers();
  initRentalCalculator();
  initBookingForm();
  initContactForm();
  initCopyButtons();
  initGalleryLightbox();
  initFaqAccordion();
});
