/* ===== WEDO GLOBAL NAV, LOGO, SERVICES POPUP, FOOTER SYNC & DARK MODE FIX ===== */
document.addEventListener('DOMContentLoaded', function () {
  const isSubDir = /\/(services|blog)\//.test(window.location.pathname);
  const pfx = isSubDir ? '../' : '';

  // 1. Remove stray theme toggles & clear stale forced-light attribute
  if (document.documentElement.getAttribute('data-theme') === 'light') {
    document.documentElement.removeAttribute('data-theme');
  }
  document.querySelectorAll('#theme-toggle, .theme-toggle, .dark-mode-toggle, [data-theme-toggle]').forEach(function (el) {
    el.remove();
  });

  // 2. Inject Global CSS (Header, Logo, Services Popup, Blog Mobile, Footer, Dark Mode)
  if (!document.getElementById('wedo-global-nav-fix')) {
    const style = document.createElement('style');
    style.id = 'wedo-global-nav-fix';
    style.textContent = `
      header, header .wrap { position: relative !important; overflow: visible !important; }
      header .logo {
        display: inline-flex !important;
        flex-direction: row !important;
        align-items: center !important;
        gap: 10px !important;
        flex-shrink: 0 !important;
        text-decoration: none !important;
      }
      header .logo img,
      header .header-emblem-img {
        height: 42px !important;
        width: auto !important;
        display: block !important;
        object-fit: contain !important;
        background: #ffffff !important;
        padding: 3px 6px !important;
        border-radius: 8px !important;
      }
      header .header-brand-wedo {
        font-size: 25px !important;
        font-weight: 900 !important;
        color: var(--heading, #022352) !important;
        letter-spacing: -0.5px !important;
        line-height: 1 !important;
      }
      header nav .mega { position: static !important; }
      header nav .mega-trigger {
        display: inline-flex !important;
        align-items: center !important;
        gap: 5px !important;
        cursor: pointer !important;
        white-space: nowrap !important;
      }
      .nav-arrow, .mega > a::after { display: none !important; content: none !important; }
      .topbar, .nav-arrow, .mega > a::after { display: none !important; content: none !important; }

      header nav .nav-btn-start,
      header nav .btn.sm {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        background: linear-gradient(135deg, #0a4d9c 0%, #028090 50%, #059669 100%) !important;
        color: #ffffff !important;
        border: none !important;
        border-radius: 999px !important;
        padding: 9px 22px !important;
        font-size: 14px !important;
        font-weight: 700 !important;
        white-space: nowrap !important;
        box-shadow: 0 4px 14px rgba(5, 150, 105, 0.3) !important;
        text-decoration: none !important;
      }

      /* Blog Breadcrumbs (always horizontal) */
      nav.article-breadcrumbs {
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: wrap !important;
        align-items: center !important;
        gap: 6px !important;
        position: static !important;
        width: 100% !important;
        max-width: 100% !important;
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
        margin-bottom: 14px !important;
      }

      /* 3-Column Services Mega Popup */
      header nav .ref-mega-dd {
        display: none !important;
        position: absolute !important;
        left: 50% !important;
        transform: translateX(-50%) !important;
        top: calc(100% - 2px) !important;
        width: min(1040px, 95vw) !important;
        background: var(--card, #ffffff) !important;
        border-radius: 16px !important;
        box-shadow: 0 20px 50px rgba(2, 35, 82, 0.2) !important;
        border: 1px solid var(--line, #e2e8f0) !important;
        border-top: 3px solid var(--green, #059669) !important;
        padding: 24px !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 22px !important;
        z-index: 9999 !important;
        max-height: 82vh !important;
        overflow-y: auto !important;
      }
      @media (min-width: 901px) {
        header nav .mega:hover:not(.wd-closed) > .ref-mega-dd,
        header nav .mega.wd-open > .ref-mega-dd {
          display: grid !important;
        }
      }
      .ref-mega-dd .mega-col-title {
        margin: 0 0 10px !important;
        font-size: 12.5px !important;
        font-weight: 800 !important;
        text-transform: uppercase !important;
        color: var(--blue, #0a4d9c) !important;
        border-bottom: 2px solid var(--line, #e2e8f0) !important;
        padding-bottom: 8px !important;
      }
      .ref-mega-dd .mega-links-list { display: flex !important; flex-direction: column !important; gap: 4px !important; }
      .ref-mega-dd .mega-item {
        display: flex !important;
        align-items: center !important;
        gap: 10px !important;
        padding: 7px 10px !important;
        border-radius: 8px !important;
        text-decoration: none !important;
      }
      .ref-mega-dd .mega-item:hover { background: var(--surface-soft, #f0f7ff) !important; }
      .ref-mega-dd .mega-item-icon {
        width: 22px !important; height: 22px !important;
        object-fit: contain !important; background: #fff !important; border-radius: 4px !important; flex-shrink: 0 !important;
      }
      .ref-mega-dd .mega-item-text { font-size: 12.5px !important; font-weight: 600 !important; color: var(--text, #0f172a) !important; }

      /* Homepage-Matched 3-Column Footer */
      .ref-footer-section {
        background: linear-gradient(135deg, #021a38 0%, #042e4e 40%, #033f38 75%, #024838 100%) !important;
        color: #ffffff !important;
        padding: 60px 0 28px !important;
        position: relative !important;
        border-top: 4px solid transparent !important;
        border-image: linear-gradient(90deg, #0a4d9c 0%, #028090 50%, #10b981 100%) 1 !important;
      }
      .ref-footer-section .wrap { max-width: 1180px; margin: 0 auto; padding: 0 20px; }
      .ref-footer-brand-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 20px;
        padding-bottom: 28px;
        margin-bottom: 36px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.15);
      }
      .ref-footer-grid {
        display: grid;
        grid-template-columns: 1.35fr 1fr 1fr;
        gap: 34px;
        align-items: start;
      }
      .ref-block-title { font-size: 20px; font-weight: 800; color: #ffffff; margin: 0; }
      .ref-title-bar {
        width: 44px; height: 3.5px;
        background: linear-gradient(90deg, #10b981 0%, #0a4d9c 100%);
        margin: 8px 0 20px; border-radius: 2px;
      }
      .ref-contact-item { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 18px; }
      .ref-contact-icon { margin-top: 2px; flex-shrink: 0; color: #5fd1bd; }
      .ref-contact-label { font-size: 12px; font-weight: 800; color: #5fd1bd; letter-spacing: 0.6px; text-transform: uppercase; margin-bottom: 3px; }
      .ref-contact-desc { font-size: 14px; color: rgba(255, 255, 255, 0.88); line-height: 1.55; }
      .ref-contact-desc a { color: rgba(255, 255, 255, 0.92); display: block; text-decoration: none; }
      .ref-contact-desc a:hover { color: #34d399; text-decoration: underline; }
      .ref-star-list { list-style: none; padding: 0; margin: 0; }
      .ref-star-list li { margin-bottom: 12px; }
      .ref-star-list a {
        font-size: 13.5px; font-weight: 700; color: rgba(255, 255, 255, 0.88);
        text-transform: uppercase; letter-spacing: 0.4px;
        display: inline-flex; align-items: center; gap: 9px; text-decoration: none; transition: all 0.2s;
      }
      .ref-star-list a:hover { color: #ffffff; transform: translateX(4px); }
      .ref-star-icon { color: #10b981; font-size: 14px; }
      .ref-social-icons { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
      .ref-social-btn {
        width: 38px; height: 38px; border-radius: 50%; background: #ffffff; color: #022352;
        display: grid; place-items: center; transition: all 0.25s ease; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
      }
      .ref-social-btn:hover { background: linear-gradient(135deg, #0a4d9c, #059669); color: #ffffff; transform: translateY(-3px); }
      .ref-copyright-bar {
        border-top: 1px solid rgba(255, 255, 255, 0.14);
        margin-top: 38px; padding-top: 20px; font-size: 13.5px;
        color: rgba(255, 255, 255, 0.72);
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;
      }

      /* Global Dark Mode Fix Across All Pages */
      @media (prefers-color-scheme: dark) {
        :root:not([data-theme="light"]) {
          --bg: #0b1120;
          --alt: #111827;
          --card: #182234;
          --surface-soft: #1e293b;
          --text: #f1f5f9;
          --heading: #f8fafc;
          --muted: #94a3b8;
          --line: #283548;
          --blue: #38bdf8;
          --green: #34d399;
          color-scheme: dark;
        }
        :root:not([data-theme="light"]) body {
          background: #0b1120 !important;
          color: #f1f5f9 !important;
        }
        :root:not([data-theme="light"]) header,
        :root:not([data-theme="light"]) .header {
          background: #0b1120 !important;
          border-bottom-color: #283548 !important;
        }
        :root:not([data-theme="light"]) header .nav-link,
        :root:not([data-theme="light"]) header .mega-trigger,
        :root:not([data-theme="light"]) header .header-brand-wedo {
          color: #f1f5f9 !important;
        }
        :root:not([data-theme="light"]) .article-header,
        :root:not([data-theme="light"]) .detail-breadcrumbs,
        :root:not([data-theme="light"]) .detail-main-section,
        :root:not([data-theme="light"]) .detail-quote-section,
        :root:not([data-theme="light"]) .blog-filters-section,
        :root:not([data-theme="light"]) .blog-content-section {
          background: #0b1120 !important;
          border-color: #283548 !important;
        }
        :root:not([data-theme="light"]) .detail-hero {
          background: linear-gradient(180deg, #0b1426 0%, #0f172a 100%) !important;
        }
        :root:not([data-theme="light"]) .article-header h1,
        :root:not([data-theme="light"]) .article-prose h2,
        :root:not([data-theme="light"]) .article-prose h3,
        :root:not([data-theme="light"]) .article-main-card strong,
        :root:not([data-theme="light"]) .article-sidebar h3,
        :root:not([data-theme="light"]) .article-sidebar h4,
        :root:not([data-theme="light"]) .detail-hero h1,
        :root:not([data-theme="light"]) .detail-card h2,
        :root:not([data-theme="light"]) .sidebar-box h3,
        :root:not([data-theme="light"]) .quote-container h3,
        :root:not([data-theme="light"]) .faq-question {
          color: #f8fafc !important;
        }
        :root:not([data-theme="light"]) .article-prose,
        :root:not([data-theme="light"]) .article-prose p,
        :root:not([data-theme="light"]) .article-prose li,
        :root:not([data-theme="light"]) .article-header p,
        :root:not([data-theme="light"]) .article-breadcrumbs,
        :root:not([data-theme="light"]) .detail-hero-desc,
        :root:not([data-theme="light"]) .detail-card p,
        :root:not([data-theme="light"]) .detail-card li,
        :root:not([data-theme="light"]) .faq-answer,
        :root:not([data-theme="light"]) .quote-intro {
          color: #cbd5e1 !important;
        }
        :root:not([data-theme="light"]) .article-main-card,
        :root:not([data-theme="light"]) .article-sidebar > div,
        :root:not([data-theme="light"]) .detail-card,
        :root:not([data-theme="light"]) .sidebar-box,
        :root:not([data-theme="light"]) .quote-container,
        :root:not([data-theme="light"]) .related-service-card,
        :root:not([data-theme="light"]) .blog-card {
          background: #182234 !important;
          border-color: #283548 !important;
          color: #f1f5f9 !important;
        }
        :root:not([data-theme="light"]) .faq-box,
        :root:not([data-theme="light"]) .benefit-card,
        :root:not([data-theme="light"]) .detail-meta-chip,
        :root:not([data-theme="light"]) .article-sidebar a[href*="../services/"] {
          background: #1e293b !important;
          border-color: #334155 !important;
          color: #f1f5f9 !important;
        }
        :root:not([data-theme="light"]) .faq-box h3 { color: #38bdf8 !important; }
        :root:not([data-theme="light"]) .blog-hero {
          background: linear-gradient(135deg, #071326 0%, #0b2239 55%, #072f2b 100%) !important;
          color: #f8fafc !important;
        }
        :root:not([data-theme="light"]) .blog-hero-title { color: #f8fafc !important; }
        :root:not([data-theme="light"]) .blog-hero-sub { color: #cbd5e1 !important; }
        :root:not([data-theme="light"]) .blog-filter-btn {
          background: #182234 !important;
          color: #cbd5e1 !important;
          border-color: #283548 !important;
        }
        :root:not([data-theme="light"]) .blog-filter-btn.active {
          background: linear-gradient(135deg, #153E82 0%, #0284c7 100%) !important;
          color: #ffffff !important;
          border-color: transparent !important;
        }
        :root:not([data-theme="light"]) .blog-filter-count {
          background: rgba(255, 255, 255, 0.14) !important;
          color: #e2e8f0 !important;
        }
        :root:not([data-theme="light"]) .blog-card-title { color: #f8fafc !important; }
        :root:not([data-theme="light"]) .blog-card-excerpt,
        :root:not([data-theme="light"]) .blog-card-meta-item { color: #94a3b8 !important; }
        :root:not([data-theme="light"]) .blog-card-footer { border-top-color: #283548 !important; }
        :root:not([data-theme="light"]) .article-layout { background: #0b1120 !important; }
        :root:not([data-theme="light"]) .article-main-card span,
        :root:not([data-theme="light"]) .article-header span,
        :root:not([data-theme="light"]) .article-header strong,
        :root:not([data-theme="light"]) .article-sidebar p { color: #cbd5e1 !important; }
        :root:not([data-theme="light"]) input,
        :root:not([data-theme="light"]) textarea,
        :root:not([data-theme="light"]) select {
          background: #0f172a !important;
          color: #f1f5f9 !important;
          border-color: #334155 !important;
        }
        :root:not([data-theme="light"]) input::placeholder,
        :root:not([data-theme="light"]) textarea::placeholder {
          color: #94a3b8 !important;
        }
        :root:not([data-theme="light"]) #quote-section div[style*="background:#f0f7ff"] {
          background: #1e293b !important;
          border-color: #334155 !important;
          color: #38bdf8 !important;
        }
      }

      @media (max-width: 900px) {
        .article-layout { padding: 28px 0 48px !important; }
        .article-layout > .wrap {
          display: grid !important;
          grid-template-columns: 1fr !important;
          gap: 24px !important;
        }
        .article-main-card { padding: 20px 16px !important; }
        .article-sidebar > div { padding: 20px 16px !important; }
        .ref-footer-grid { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }

        header .nav-actions { display: flex !important; align-items: center !important; margin-left: auto !important; }
        header .menu-btn, header .menu {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          margin-left: auto !important;
          background: transparent !important;
          border: 2px solid var(--blue, #0a4d9c) !important;
          color: var(--blue, #0a4d9c) !important;
          border-radius: 8px !important;
          padding: 7px 14px !important;
          font-weight: 700 !important;
          font-size: 14px !important;
          cursor: pointer !important;
        }
        header nav {
          display: none !important;
          position: absolute !important;
          top: 100% !important;
          right: 0 !important;
          width: min(340px, 86vw) !important;
          max-height: calc(100vh - 80px) !important;
          overflow-y: auto !important;
          background: var(--card, #ffffff) !important;
          flex-direction: column !important;
          align-items: stretch !important;
          gap: 10px !important;
          padding: 18px !important;
          border-left: 3px solid var(--green, #059669) !important;
          box-shadow: -8px 12px 28px rgba(0, 0, 0, 0.25) !important;
          z-index: 10001 !important;
        }
        header nav.open { display: flex !important; }
        header nav .mega { position: relative !important; width: 100% !important; }
        header nav .mega > .ref-mega-dd {
          display: none !important;
          position: static !important;
          transform: none !important;
          width: 100% !important;
          max-height: none !important;
          overflow: visible !important;
          margin-top: 8px !important;
          padding: 12px !important;
          grid-template-columns: 1fr !important;
          gap: 14px !important;
          box-shadow: none !important;
        }
        header nav .mega.wd-open > .ref-mega-dd,
        header nav .mega.is-open > .ref-mega-dd {
          display: grid !important;
        }
      }

      @media (max-width: 640px) {
        .ref-footer-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        .ref-copyright-bar { flex-direction: column; text-align: center; }
      }
    `;
    document.head.appendChild(style);
  }
// Ensure office photo loads on both About & Home pages
  document.querySelectorAll('img[alt*="Office" i], #about img.photo').forEach(function (img) {
    if (!img.complete || img.naturalWidth === 0 || (img.getAttribute('src') || '').indexOf('about-office') !== -1) {
      img.setAttribute('data-fallbacks', pfx + 'wedo-office.jpeg,' + pfx + 'wedo-office.png');
      img.onerror = function () {
        var f = (this.getAttribute('data-fallbacks') || '').split(',').filter(Boolean);
        if (f.length) { this.setAttribute('data-fallbacks', f.slice(1).join(',')); this.src = f[0]; }
      };
      img.src = pfx + 'wedo-office.jpg';
    }
  });

  // 3. Sync Header Logo to match Homepage (wedo-emblem.png + WeDo)
  const logoEl = document.querySelector('header .logo');
  if (logoEl) {
    logoEl.innerHTML =
      '<img src="' + pfx + 'wedo-emblem.png" alt="WeDo Emblem" class="header-emblem-img" onerror="this.onerror=null;this.src=\'' + pfx + 'wedo-logo.jpeg\';">' +
      '<span class="header-brand-wedo">WeDo</span>';
  }

  // 4. Ensure Mobile Menu Button exists on every page
  const headerWrap = document.querySelector('header .wrap, header .header-wrap');
  const nav = document.querySelector('header nav');
  let menuBtn = document.querySelector('header .menu-btn, header .menu');
  if (!menuBtn && headerWrap && nav) {
    menuBtn = document.createElement('button');
    menuBtn.className = 'menu-btn';
    menuBtn.type = 'button';
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open Navigation Menu');
    menuBtn.innerHTML = '&#9776; Menu';
    headerWrap.insertBefore(menuBtn, nav);
  }
  if (menuBtn && nav && !menuBtn.dataset.wdBound) {
    // Purane inline onclick aur duplicate script listeners hatakar sirf ek clean toggle lagayein
    menuBtn.removeAttribute('onclick');
    const cleanBtn = menuBtn.cloneNode(true);
    menuBtn.parentNode.replaceChild(cleanBtn, menuBtn);
    cleanBtn.dataset.wdBound = '1';

    cleanBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = nav.classList.toggle('open');
      cleanBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !cleanBtn.contains(e.target)) {
        nav.classList.remove('open');
        cleanBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 5. Upgrade plain "Services" nav link into 3-column Mega Popup
  if (nav && !nav.querySelector('.mega .ref-mega-dd')) {
    const svcLink = Array.from(nav.querySelectorAll('a')).find(function (a) {
      return a.textContent.trim().toLowerCase() === 'services';
    });
    if (svcLink) {
      const cols = [
        {
          title: '🏛️ BIS & CORE SCHEMES',
          items: [
            ['bis-crs-for-electronics-crs.html', 'badge_bis_crs.jpeg', 'BIS - CRS Registration'],
            ['bis-for-domestic-manufacturer-isi.html', 'badge_bis_isi.jpeg', 'BIS - ISI Certification'],
            ['bis-hallmark.html', 'badge_bis_hallmark.jpeg', 'BIS - Hallmark'],
            ['bis-for-foreign-manufacturer-fmcs.html', 'badge_bis_fmcs.jpeg', 'BIS - FMCS'],
            ['wpc-eta-approval.html', 'badge_wpc.jpeg', 'WPC Approval'],
            ['bee-star-rating.html', 'badge_bee.jpeg', 'BEE Approval'],
            ['plastic-waste-epr.html', 'gen_epr_waste.jpeg', 'EPR - Plastic, Battery, Waste']
          ]
        },
        {
          title: '🔬 GLOBAL & TECHNICAL STANDARDS',
          items: [
            ['g-mark-certification.html', 'logo_g_mark.jpeg', 'G-mark'],
            ['ce-marking.html', 'badge_ce_mark.jpeg', 'CE Certification'],
            ['tec-approval.html', 'logo_tec.jpeg', 'TEC Certification'],
            ['gst-registration.html', 'logo_gst.jpeg', 'GST'],
            ['msme-and-nsic-registration.html', 'badge_msme_nsic.jpeg', 'MSME'],
            ['iso-certification.html', 'logo_iso.jpeg', 'ISO'],
            ['cdsco-md-registration-india.html', 'logo_cdsco.jpeg', 'CDSCO']
          ]
        },
        {
          title: '⚖️ CORPORATE, TRADE & CLEARANCES',
          items: [
            ['fssai-license.html', 'badge_fssai.jpeg', 'FSSAI'],
            ['legal-metrology-product-compliance.html', 'badge_lmpc.jpeg', 'LMPC'],
            ['rohs-compliance-and-approval.html', 'badge_rohs.jpeg', 'RoHS'],
            ['import-export-license-iec.html', 'badge_iec.jpeg', 'IEC'],
            ['trademark-registration.html', 'badge_trademark.jpeg', 'Trademark'],
            ['make-in-india-mark.html', 'badge_make_in_india.jpeg', 'Make In India'],
            ['saso-saber.html', 'logo_saso_saber.jpeg', 'SASO, Saber']
          ]
        }
      ];

      const mega = document.createElement('div');
      mega.className = 'mega';
      mega.innerHTML =
        '<a href="' + pfx + 'services.html" class="nav-link mega-trigger" style="outline:none;border-bottom:none;">Services</a>' +
        '<div class="dd ref-mega-dd">' +
        cols.map(function (c) {
          return (
            '<div class="mega-col">' +
            '<h5 class="mega-col-title">' + c.title + '</h5>' +
            '<div class="mega-links-list">' +
            c.items.map(function (it) {
              return (
                '<a href="' + pfx + 'services/' + it[0] + '" class="mega-item">' +
                '<img src="' + pfx + 'assets/images/services/new_logos/' + it[1] + '" alt="' + it[2] + '" class="mega-item-icon">' +
                '<span class="mega-item-text">' + it[2] + '</span></a>'
              );
            }).join('') +
            '</div></div>'
          );
        }).join('') +
        '</div>';

      svcLink.parentNode.replaceChild(mega, svcLink);
    }
  }

  // 6. Services popup click (hold on 1st tap), mouseleave, and outside-click close
  const megaBox = nav ? nav.querySelector('.mega') : null;
  const trigger = megaBox ? megaBox.querySelector('.mega-trigger') : null;
  if (megaBox && trigger && !trigger.dataset.wdBound) {
    trigger.dataset.wdBound = '1';
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (window.innerWidth > 900) {
        if (megaBox.classList.contains('wd-open')) {
          megaBox.classList.remove('wd-open');
          megaBox.classList.add('wd-closed');
        } else {
          megaBox.classList.remove('wd-closed');
          megaBox.classList.add('wd-open');
        }
      } else {
        megaBox.classList.toggle('wd-open');
      }
      trigger.blur();
    });

    megaBox.addEventListener('mouseleave', function () {
      megaBox.classList.remove('wd-closed');
    });

    document.addEventListener('click', function (e) {
      if (!megaBox.contains(e.target)) {
        megaBox.classList.remove('wd-open', 'wd-closed');
      }
    });
  }

  // 7. Sync Homepage 3-Column Footer across all other pages
  const oldFooter = document.querySelector('footer, .blog-footer');
  if (oldFooter && !document.querySelector('.ref-footer-section')) {
    const unifiedFooter = document.createElement('section');
    unifiedFooter.id = 'contact';
    unifiedFooter.className = 'ref-footer-section';
    unifiedFooter.innerHTML =
      '<div class="wrap">' +
      '  <div class="ref-footer-brand-bar">' +
      '    <div style="max-width:680px;">' +
      '      <div style="display:inline-flex;align-items:center;gap:14px;margin-bottom:10px;">' +
      '        <div style="background:#ffffff;padding:7px 12px;border-radius:10px;display:inline-flex;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,0.2);">' +
      '          <img src="' + pfx + 'wedo-emblem.png" alt="WeDo Emblem" style="height:36px;width:auto;display:block;object-fit:contain;">' +
      '        </div>' +
      '        <span style="font-size:25px;font-weight:900;color:#ffffff;letter-spacing:-0.3px;">WeDo</span>' +
      '      </div>' +
      '      <p style="font-size:13.5px;line-height:1.65;color:rgba(255,255,255,0.86);margin:0;">WeDo is India\'s premier regulatory compliance and testing partner. We deliver turnkey, end-to-end certification solutions for BIS (CRS &amp; ISI), WPC-ETA, BEE, EPR, CDSCO, and international compliance standards with complete transparency and unmatched speed.</p>' +
      '    </div>' +
      '    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
      '      <a href="tel:+919953570505" style="display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);color:#ffffff;padding:11px 20px;border-radius:10px;font-size:13.5px;font-weight:700;text-decoration:none;"><span>📞</span> +91 99535 70505</a>' +
      '      <a href="' + pfx + 'contact.html" style="display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#0a4d9c 0%,#059669 100%);color:#ffffff;padding:12px 24px;border-radius:10px;font-size:13.5px;font-weight:700;text-decoration:none;box-shadow:0 4px 14px rgba(5,150,105,0.35);"><span>✉️</span> Get Free Quote</a>' +
      '    </div>' +
      '  </div>' +
      '  <div class="ref-footer-grid">' +
      '    <div class="ref-grid-cell">' +
      '      <h3 class="ref-block-title">Contact Us</h3>' +
      '      <div class="ref-title-bar"></div>' +
      '      <div class="ref-contact-item">' +
      '        <div class="ref-contact-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></div>' +
      '        <div>' +
      '          <div class="ref-contact-label">CORPORATE OFFICE</div>' +
      '          <div class="ref-contact-desc">351, Ground Floor, Ward No. 12, Sec-37, Noida, Uttar Pradesh, 201303<br><span style="opacity:0.78;font-size:12.5px;">Regd. Office: V-235/A, Street No. 1, Arvind Nagar, Ghonda, Delhi &ndash; 110053</span></div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="ref-contact-item">' +
      '        <div class="ref-contact-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div>' +
      '        <div>' +
      '          <div class="ref-contact-label">PHONE</div>' +
      '          <div class="ref-contact-desc"><a href="tel:+919953570505">+91 99535 70505</a><a href="tel:+919953580505">+91 99535 80505</a></div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="ref-contact-item">' +
      '        <div class="ref-contact-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>' +
      '        <div>' +
      '          <div class="ref-contact-label">EMAIL</div>' +
      '          <div class="ref-contact-desc"><a href="mailto:info@wedocertification.com">info@wedocertification.com</a></div>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="ref-grid-cell">' +
      '      <h3 class="ref-block-title">Services</h3>' +
      '      <div class="ref-title-bar"></div>' +
      '      <ul class="ref-star-list">' +
      '        <li><a href="' + pfx + 'services/wpc-eta-approval.html"><span class="ref-star-icon">&#9733;</span> WPC-ETA APPROVAL</a></li>' +
      '        <li><a href="' + pfx + 'services/bee-star-rating.html"><span class="ref-star-icon">&#9733;</span> BEE CERTIFICATION</a></li>' +
      '        <li><a href="' + pfx + 'services/plastic-waste-epr.html"><span class="ref-star-icon">&#9733;</span> E-WASTE MANAGEMENT (EPR)</a></li>' +
      '        <li><a href="' + pfx + 'services/bis-for-domestic-manufacturer-isi.html"><span class="ref-star-icon">&#9733;</span> ISI REGISTRATION</a></li>' +
      '        <li><a href="' + pfx + 'services/bis-crs-for-electronics-crs.html"><span class="ref-star-icon">&#9733;</span> BIS CRS REGISTRATION</a></li>' +
      '      </ul>' +
      '      <h3 class="ref-block-title" style="margin-top:26px;">Social Presence</h3>' +
      '      <div class="ref-title-bar"></div>' +
      '      <div class="ref-social-icons">' +
      '        <a class="ref-social-btn" href="https://wa.me/919953570505" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.458 3.473 1.328 4.984L2 22l5.203-1.364c1.456.794 3.095 1.213 4.828 1.213 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.828 14.125c-.242.68-1.406 1.305-1.93 1.383-.5.078-1.133.109-1.828-.109-.422-.133-.961-.313-1.656-.617-2.914-1.258-4.82-4.195-4.969-4.391-.148-.195-1.188-1.578-1.188-3.008 0-1.43.75-2.133 1.016-2.422.266-.289.578-.359.773-.359.195 0 .391.008.563.016.18.008.422-.07.656.5.242.586.828 2.016.906 2.164.078.148.125.32.023.516-.102.195-.148.32-.297.492-.148.172-.313.383-.445.516-.148.148-.305.313-.133.609.172.297.766 1.266 1.648 2.047 1.133 1.008 2.086 1.32 2.383 1.469.297.148.469.125.641-.078.172-.203.742-.867.938-1.164.195-.297.391-.25.656-.148.266.102 1.688.797 1.977.945.289.148.484.227.555.352.07.125.07.727-.172 1.406z"/></svg></a>' +
      '        <a class="ref-social-btn" href="https://www.facebook.com/share/1FzUpYt6qV/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg></a>' +
      '        <a class="ref-social-btn" href="https://www.linkedin.com/in/wedo-certification-846301453" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.67H6.12V17.34H8.34M7.23 9.75C8 9.75 8.48 9.24 8.48 8.61C8.47 7.96 8 7.47 7.25 7.47C6.5 7.47 6 7.96 6 8.61C6 9.24 6.48 9.75 7.21 9.75H7.23M18 17.34V13.52C18 11.47 16.91 10.52 15.45 10.52C14.28 10.52 13.76 11.16 13.47 11.61V10.67H11.25C11.28 11.14 11.25 17.34 11.25 17.34H13.47V13.62C13.47 13.42 13.49 13.22 13.55 13.08C13.71 12.68 14.07 12.27 14.68 12.27C15.47 12.27 15.79 12.87 15.79 13.75V17.34H18Z"/></svg></a>' +
      '        <a class="ref-social-btn" href="https://www.instagram.com/wedo.certification" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>' +
      '      </div>' +
      '    </div>' +
      '    <div class="ref-grid-cell">' +
      '      <h3 class="ref-block-title">Useful Links</h3>' +
      '      <div class="ref-title-bar"></div>' +
      '      <ul class="ref-star-list">' +
      '        <li><a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer"><span class="ref-star-icon">&#9733;</span> BUREAU OF INDIAN STANDARDS (BIS)</a></li>' +
      '        <li><a href="https://saralsanchar.gov.in/" target="_blank" rel="noopener noreferrer"><span class="ref-star-icon">&#9733;</span> WIRELESS PLANNING</a></li>' +
      '        <li><a href="https://nabl-india.org/" target="_blank" rel="noopener noreferrer"><span class="ref-star-icon">&#9733;</span> NABL INDIA</a></li>' +
      '        <li><a href="https://www.beeindia.gov.in/" target="_blank" rel="noopener noreferrer"><span class="ref-star-icon">&#9733;</span> BEE INDIA</a></li>' +
      '        <li><a href="https://steel.gov.in/" target="_blank" rel="noopener noreferrer"><span class="ref-star-icon">&#9733;</span> MINISTRY OF STEEL</a></li>' +
      '      </ul>' +
      '      <h3 class="ref-block-title" style="margin-top:26px;">Important Links</h3>' +
      '      <div class="ref-title-bar"></div>' +
      '      <ul class="ref-star-list">' +
      '        <li><a href="' + pfx + 'privacy-policy.html"><span class="ref-star-icon">&#9733;</span> PRIVACY POLICY</a></li>' +
      '        <li><a href="' + pfx + 'refund-policy.html"><span class="ref-star-icon">&#9733;</span> REFUND POLICY</a></li>' +
      '        <li><a href="' + pfx + 'copyright-policy.html"><span class="ref-star-icon">&#9733;</span> COPYRIGHT POLICY</a></li>' +
      '        <li><a href="' + pfx + 'terms-of-use.html"><span class="ref-star-icon">&#9733;</span> TERMS OF USE</a></li>' +
      '      </ul>' +
      '    </div>' +
      '  </div>' +
      '  <div class="ref-copyright-bar">' +
      '    <span>&copy; 2026 WeDo Certification &amp; Services. All rights reserved.</span>' +
      '    <span>Noida &amp; Delhi, India</span>' +
      '  </div>' +
      '</div>';
    oldFooter.parentNode.replaceChild(unifiedFooter, oldFooter);
  }
});
