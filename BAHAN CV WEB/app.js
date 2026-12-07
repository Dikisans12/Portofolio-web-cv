(function () {
  'use strict';

  /* ========================================================================
     1. THEME TOGGLE (Light: Warm Paper / Dark: Obsidian Slate)
     ======================================================================== */
  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#111110' : '#F7F5F0');
    }
    try {
      localStorage.setItem('ds_theme', theme);
    } catch (e) {}
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ========================================================================
     2. MOBILE NAVIGATION DRAWER
     ======================================================================== */
  var menuToggle = document.getElementById('menu-toggle');
  var drawer = document.getElementById('mobile-drawer');
  var drawerBackdrop = document.getElementById('drawer-backdrop');
  var drawerClose = document.getElementById('drawer-close');
  var drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    if (!drawer || !menuToggle) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    if (drawerBackdrop) drawerBackdrop.hidden = false;
    document.body.classList.add('drawer-open');
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer(restoreFocus) {
    if (!drawer || !menuToggle) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    if (drawerBackdrop) drawerBackdrop.hidden = true;
    document.body.classList.remove('drawer-open');
    if (restoreFocus) menuToggle.focus();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeDrawer(false);
      else openDrawer();
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', function () {
      closeDrawer(true);
    });
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', function () {
      closeDrawer(true);
    });
  }

  drawerLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeDrawer(false);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer(true);
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1040 && drawer && drawer.classList.contains('is-open')) {
      closeDrawer(false);
    }
  });

  /* ========================================================================
     3. DOWNLOAD / PRINT CV PDF HANDLER
     ======================================================================== */
  document.querySelectorAll('[data-action="download-cv"]').forEach(function (link) {
    link.addEventListener('click', function () {
      closeDrawer(false);
      showToast('Mengunduh CV 1 Halaman (PDF)...');
    });
  });

  document.querySelectorAll('[data-action="print-cv"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeDrawer(false);
      window.print();
    });
  });

  /* ========================================================================
     4. EXPERIENCE CATEGORY FILTER
     ======================================================================== */
  var filterTabs = document.querySelectorAll('.filter-tab');
  var experienceItems = document.querySelectorAll('#experience-list .ledger-item');

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-filter');

      filterTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      experienceItems.forEach(function (item) {
        var category = item.getAttribute('data-category');
        var visible = target === 'all' || category === target;
        item.classList.toggle('is-hidden', !visible);
        if (visible) item.classList.add('is-visible');
      });
    });
  });

  /* ========================================================================
     5. INTERACTIVE IOT ARCHITECTURE NODE INSPECTOR
     ======================================================================== */
  var nodeDetails = {
    sensor: {
      tag: 'KOMPONEN 01 \u00B7 AKUISISI DATA',
      title: 'Sensor Suhu Ruangan',
      desc: 'Membaca perubahan temperatur pada setiap zona ruangan gedung bertingkat secara berkala, lalu mengirimkan sinyal data ke mikrokontroler ESP32 sebagai dasar pemantauan dan keputusan kendali pendingin.'
    },
    esp32: {
      tag: 'KOMPONEN 02 \u00B7 PEMROSES & KONEKTIVITAS',
      title: 'Mikrokontroler ESP32',
      desc: 'Bertindak sebagai unit pemroses utama sekaligus modul konektivitas Wi-Fi. Mengolah data pembacaan sensor, melayani permintaan HTTP dari Web Server, serta mengirimkan sinyal logika ke modul relay secara real-time.'
    },
    webserver: {
      tag: 'KOMPONEN 03 \u00B7 ANTARMUKA PENGAWASAN',
      title: 'Antarmuka Web Server',
      desc: 'Menyajikan dasbor pemantauan suhu ruangan dan kendali status perangkat pendingin ruangan melalui peramban web. Memungkinkan pengelola gedung mengawasi dan mengontrol perangkat tanpa perlu mendatangi tiap lantai.'
    },
    relay: {
      tag: 'KOMPONEN 04 \u00B7 EKSEKUSI AKTUATOR',
      title: 'Modul Relay & Unit Pendingin Ruangan',
      desc: 'Menerima instruksi switching dari mikrokontroler ESP32 untuk mengaktifkan atau memutus catu daya perangkat pendingin ruangan secara aman dan terukur sesuai kondisi ruangan atau perintah operator.'
    }
  };

  var archNodes = document.querySelectorAll('.arch-node');
  var inspectorTag = document.getElementById('inspector-tag');
  var inspectorTitle = document.getElementById('inspector-title');
  var inspectorDesc = document.getElementById('inspector-desc');

  function selectArchNode(nodeKey) {
    var data = nodeDetails[nodeKey];
    if (!data) return;

    archNodes.forEach(function (node) {
      var isMatch = node.getAttribute('data-node') === nodeKey;
      node.classList.toggle('is-selected', isMatch);
      node.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    if (inspectorTag) inspectorTag.textContent = data.tag;
    if (inspectorTitle) inspectorTitle.textContent = data.title;
    if (inspectorDesc) inspectorDesc.textContent = data.desc;
  }

  archNodes.forEach(function (node) {
    node.addEventListener('click', function () {
      selectArchNode(node.getAttribute('data-node'));
    });
  });

  /* ========================================================================
     6. CREDENTIAL DETAIL ACCORDIONS
     ======================================================================== */
  document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var panelId = trigger.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      var isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
      panel.hidden = isExpanded;
    });
  });

  /* ========================================================================
     6B. CERTIFICATE LIGHTBOX MODAL VIEWER
     ======================================================================== */
  var certificates = [
    {
      id: 'lsp-jaringan',
      badge: 'SERTIFIKAT LSP \u00B7 NO. LSP-DJ/0016/11/2026',
      title: 'Teknisi Madya Jaringan Komputer',
      sub: 'Lembaga Sertifikasi Profesi IIB Darmajaya \u00B7 Bandar Lampung, 27 Juli 2026',
      src: 'assets/certificates/cert-lsp-jaringan.jpg',
      alt: 'Sertifikat Teknisi Madya Jaringan Komputer LSP IIB Darmajaya atas nama Diki Septiadi'
    },
    {
      id: 'dept-540',
      badge: 'BAHASA INGGRIS \u00B7 SKOR TOTAL 540 (L 57 \u00B7 S 53 \u00B7 R 52)',
      title: 'Darmajaya English Proficiency Test (DEPT)',
      sub: 'Darmajaya Language Center \u00B7 10 Juli 2026 \u2013 10 Juli 2027 (ID 2211060012)',
      src: 'assets/certificates/cert-dept-540.jpg',
      alt: 'Sertifikat Darmajaya English Proficiency Test (DEPT) skor 540 atas nama Diki Septiadi'
    },
    {
      id: 'softskill-2026',
      badge: 'CAREER CENTER \u00B7 SRT.070/DMJ/WR.NA/UPT.ICCA/VII-26',
      title: 'Pelatihan Softskill & Pembekalan Dunia Kerja',
      sub: 'Career Center IIB Darmajaya \u00B7 Periode 2, 28 \u2013 30 Juli 2026',
      src: 'assets/certificates/cert-softskill-2026.jpg',
      alt: 'Sertifikat Pelatihan Softskill dan Pembekalan Dunia Kerja Career Center Darmajaya atas nama Diki Septiadi'
    }
  ];

  var certModal = document.getElementById('cert-modal');
  var certModalBadge = document.getElementById('cert-modal-badge');
  var certModalTitle = document.getElementById('cert-modal-title');
  var certModalSub = document.getElementById('cert-modal-sub');
  var certModalImg = document.getElementById('cert-modal-img');
  var certModalCounter = document.getElementById('cert-modal-counter');
  var certModalOpenImg = document.getElementById('cert-modal-open-img');
  var certModalCloseBtn = document.getElementById('cert-modal-close');
  var certPrevBtn = document.getElementById('cert-prev-btn');
  var certNextBtn = document.getElementById('cert-next-btn');

  var activeCertIndex = 0;
  var lastFocusedCertTrigger = null;

  function renderCertModal(index) {
    var total = certificates.length;
    activeCertIndex = ((index % total) + total) % total;
    var item = certificates[activeCertIndex];
    if (!item) return;

    if (certModalBadge) certModalBadge.textContent = item.badge;
    if (certModalTitle) certModalTitle.textContent = item.title;
    if (certModalSub) certModalSub.textContent = item.sub;
    if (certModalImg) {
      certModalImg.src = item.src;
      certModalImg.alt = item.alt;
    }
    if (certModalOpenImg) certModalOpenImg.href = item.src;
    if (certModalCounter) certModalCounter.textContent = (activeCertIndex + 1) + ' / ' + total;
  }

  function openCertModal(certId, triggerEl) {
    if (!certModal) return;
    var idx = certificates.findIndex(function (c) {
      return c.id === certId;
    });
    if (idx === -1) idx = 0;
    lastFocusedCertTrigger = triggerEl || document.activeElement;
    renderCertModal(idx);
    certModal.hidden = false;
    document.body.classList.add('modal-open');
    if (certModalCloseBtn) certModalCloseBtn.focus();
  }

  function closeCertModal() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedCertTrigger && typeof lastFocusedCertTrigger.focus === 'function') {
      lastFocusedCertTrigger.focus();
    }
  }

  document.querySelectorAll('[data-cert-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openCertModal(btn.getAttribute('data-cert-open'), btn);
    });
  });

  document.querySelectorAll('[data-cert-close]').forEach(function (el) {
    el.addEventListener('click', closeCertModal);
  });

  if (certPrevBtn) {
    certPrevBtn.addEventListener('click', function () {
      renderCertModal(activeCertIndex - 1);
    });
  }

  if (certNextBtn) {
    certNextBtn.addEventListener('click', function () {
      renderCertModal(activeCertIndex + 1);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (!certModal || certModal.hidden) return;
    if (event.key === 'Escape') {
      closeCertModal();
    } else if (event.key === 'ArrowLeft') {
      renderCertModal(activeCertIndex - 1);
    } else if (event.key === 'ArrowRight') {
      renderCertModal(activeCertIndex + 1);
    }
  });

  /* ========================================================================
     7. CLIPBOARD COPY & TOAST NOTIFICATION
     ======================================================================== */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(temp);
      }
    });
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      var feedbackLabel = btn.getAttribute('data-copy-label') || 'Tersalin ke papan klip';
      var textSpan = btn.querySelector('.copy-text');
      var originalText = textSpan ? textSpan.textContent : '';

      copyText(value)
        .then(function () {
          showToast(feedbackLabel + ': ' + value);
          if (textSpan) {
            textSpan.textContent = feedbackLabel;
            setTimeout(function () {
              textSpan.textContent = originalText;
            }, 1800);
          }
        })
        .catch(function () {
          showToast('Gagal menyalin otomatis. Silakan salin manual.');
        });
    });
  });

  /* ========================================================================
     8. RECRUITER QUICK MESSAGE COMPOSER (WhatsApp & Email)
     ======================================================================== */
  var form = document.getElementById('contact-composer');
  var emailBtn = document.getElementById('send-email-btn');
  var formFeedback = document.getElementById('form-feedback');

  function getComposedPayload() {
    var nameInput = document.getElementById('recruiter-name');
    var roleInput = document.getElementById('recruiter-role');
    var msgInput = document.getElementById('recruiter-message');

    var name = nameInput ? nameInput.value.trim() : '';
    var role = roleInput ? roleInput.value.trim() : '';
    var message = msgInput ? msgInput.value.trim() : '';

    if (!name || !role || !message) {
      if (formFeedback) {
        formFeedback.textContent = 'Mohon lengkapi nama/perusahaan, posisi, dan pesan singkat terlebih dahulu.';
      }
      if (!name && nameInput) nameInput.focus();
      else if (!role && roleInput) roleInput.focus();
      else if (!message && msgInput) msgInput.focus();
      return null;
    }

    if (formFeedback) formFeedback.textContent = '';

    var body = [
      'Halo Diki Septiadi,',
      '',
      'Perkenalkan, saya dari ' + name + '.',
      'Kami ingin menghubungi Anda terkait posisi: ' + role + '.',
      '',
      message,
      '',
      'Terima kasih.'
    ].join('\n');

    return {
      subject: 'Peluang Kerja: ' + role + ' — ' + name,
      body: body
    };
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var payload = getComposedPayload();
      if (!payload) return;

      var waUrl = 'https://wa.me/62895610116068?text=' + encodeURIComponent(payload.body);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Membuka pesan WhatsApp terstruktur...');
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', function () {
      var payload = getComposedPayload();
      if (!payload) return;

      var mailtoUrl =
        'mailto:dikyseptiadi5@gmail.com?subject=' +
        encodeURIComponent(payload.subject) +
        '&body=' +
        encodeURIComponent(payload.body);
      window.location.href = mailtoUrl;
      showToast('Membuka aplikasi email Anda...');
    });
  }

  /* ========================================================================
     9. DETERMINISTIC SCROLL SPY ACTIVE NAVIGATION & SUBTLE REVEAL
     ======================================================================== */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav .nav-link'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));
  var ticking = false;

  function updateActiveNav() {
    ticking = false;
    if (!sections.length || !navLinks.length) return;

    var scrollPos = window.scrollY + 130;
    var activeId = sections[0].id;

    // If scrolled near bottom of page, activate last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = sections[sections.length - 1].id;
    } else {
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollPos) {
          activeId = sections[i].id;
        }
      }
    }

    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
    });
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveNav);
      }
    },
    { passive: true }
  );
  updateActiveNav();

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-ready');
    var reveals = document.querySelectorAll('.reveal');

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -30px 0px',
        threshold: 0.04
      }
    );

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
})();
