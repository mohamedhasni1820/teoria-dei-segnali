/* ==========================================================================
   Teoria dei Segnali (9 CFU) — Core Application & KaTeX Math Engine
   Configurazione condivisa per index.html e per tutte le future pagine capitolo
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Configurazione KaTeX (delimitatori e macro di Teoria dei Segnali)
     ------------------------------------------------------------------------ */
  const KATEX_VERSION = '0.16.11';
  const KATEX_CDN_BASE = `https://cdn.jsdelivr.net/npm/katex@${KATEX_VERSION}/dist`;

  const TDS_MATH_CONFIG = {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '\\[', right: '\\]', display: true },
      { left: '$', right: '$', display: false },
      { left: '\\(', right: '\\)', display: false },
    ],
    throwOnError: false,
    strict: 'ignore',
    trust: false,
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
    macros: {
      '\\rect': '\\Pi',
      '\\sinc': '\\operatorname{sinc}',
      '\\sgn': '\\operatorname{sgn}',
      '\\sgm': '\\operatorname{sgm}',
      '\\Pf': '\\operatorname{Pf}',
      '\\VP': '\\operatorname{VP}',
      '\\F': '\\mathcal{F}',
      '\\H': '\\mathcal{H}',
      '\\E': '\\mathbb{E}',
      '\\Var': '\\operatorname{Var}',
      '\\Cov': '\\operatorname{Cov}',
      '\\Pr': '\\operatorname{Pr}',
      '\\Ltwo': '\\mathcal{L}^2(\\mathbb{R})',
      '\\Lone': '\\mathcal{L}(\\mathbb{R})',
      '\\dd': '\\,\\mathrm{d}',
      '\\R': '\\mathbb{R}',
      '\\C': '\\mathbb{C}',
      '\\Z': '\\mathbb{Z}',
      '\\N': '\\mathbb{N}',
      '\\norm': '\\left\\|#1\\right\\|',
      '\\inner': '\\left\\langle #1, #2 \\right\\rangle',
      '\\abs': '\\left|#1\\right|',
    },
  };

  function updateMathStatus(state, label) {
    const pill = document.getElementById('mathStatus');
    if (!pill) return;
    pill.classList.toggle('loading', state === 'loading');
    const textEl = pill.querySelector('.status-text');
    if (textEl) textEl.textContent = label;
  }

  function renderTDSMath(root = document.body) {
    if (typeof window.renderMathInElement !== 'function') return false;
    try {
      window.renderMathInElement(root, TDS_MATH_CONFIG);
      updateMathStatus('ready', 'KaTeX attivo');
      return true;
    } catch (err) {
      console.error('[TdS] Errore rendering KaTeX:', err);
      updateMathStatus('loading', 'Errore formule');
      return false;
    }
  }

  function loadStylesheetOnce(href) {
    if (document.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === 'true') {
          resolve();
        } else {
          existing.addEventListener('load', () => resolve(), { once: true });
          existing.addEventListener('error', reject, { once: true });
        }
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.defer = true;
      script.crossOrigin = 'anonymous';
      script.addEventListener('load', () => {
        script.dataset.loaded = 'true';
        resolve();
      });
      script.addEventListener('error', reject);
      document.head.appendChild(script);
    });
  }

  async function ensureKaTeXAndRender() {
    updateMathStatus('loading', 'Caricamento KaTeX…');

    if (typeof window.renderMathInElement === 'function') {
      renderTDSMath(document.body);
      return;
    }

    // Attende eventuale caricamento defer già presente nell'HTML
    let attempts = 0;
    while (typeof window.renderMathInElement !== 'function' && attempts < 25) {
      await new Promise((r) => setTimeout(r, 80));
      attempts += 1;
    }

    if (typeof window.renderMathInElement === 'function') {
      renderTDSMath(document.body);
      return;
    }

    // Fallback automatico: utile se una futura pagina capitolo carica solo app.js
    try {
      loadStylesheetOnce(`${KATEX_CDN_BASE}/katex.min.css`);
      if (typeof window.katex === 'undefined') {
        await loadScriptOnce(`${KATEX_CDN_BASE}/katex.min.js`);
      }
      await loadScriptOnce(`${KATEX_CDN_BASE}/contrib/auto-render.min.js`);
      renderTDSMath(document.body);
    } catch (err) {
      console.warn('[TdS] Impossibile caricare KaTeX da CDN (modalità offline?):', err);
      updateMathStatus('loading', 'KaTeX offline');
    }
  }

  // Espone utility globali per future pagine o componenti dinamici
  window.TDS_MATH_CONFIG = TDS_MATH_CONFIG;
  window.renderTDSMath = renderTDSMath;

  /* ------------------------------------------------------------------------
     2. Navigazione, Progress Bar, Sidebar Mobile & Torna su
     ------------------------------------------------------------------------ */
  function initNavigationHelpers() {
    const progressEl = document.getElementById('readingProgress');
    const backToTopBtn = document.getElementById('backToTop');
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl) {
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressEl.style.width = `${pct.toFixed(1)}%`;
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollTop > 360);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (menuToggle && sidebar) {
      menuToggle.addEventListener('click', () => {
        const isOpen = sidebar.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });

      sidebar.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          if (window.innerWidth <= 900) {
            sidebar.classList.remove('is-open');
            menuToggle.setAttribute('aria-expanded', 'false');
          }
        });
      });

      document.addEventListener('click', (evt) => {
        if (
          window.innerWidth <= 900 &&
          sidebar.classList.contains('is-open') &&
          !sidebar.contains(evt.target) &&
          !menuToggle.contains(evt.target)
        ) {
          sidebar.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Evidenzia sezione attiva nella sidebar
    const sidebarLinks = Array.from(document.querySelectorAll('.sidebar-link[href^="#"]'));
    if (sidebarLinks.length && 'IntersectionObserver' in window) {
      const targetMap = new Map();
      sidebarLinks.forEach((link) => {
        const id = link.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (target) targetMap.set(target, link);
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              sidebarLinks.forEach((l) => l.classList.remove('active'));
              const activeLink = targetMap.get(entry.target);
              if (activeLink) activeLink.classList.add('active');
            }
          });
        },
        { rootMargin: '-18% 0px -68% 0px', threshold: 0.01 }
      );

      targetMap.forEach((_, target) => observer.observe(target));
    }
  }

  /* ------------------------------------------------------------------------
     3. Accordion dei Capitoli + Espandi/Comprimi tutto
     ------------------------------------------------------------------------ */
  function initChapterAccordions() {
    const cards = Array.from(document.querySelectorAll('.chapter-card'));
    const toggleAllBtn = document.getElementById('toggleAllChapters');

    cards.forEach((card) => {
      const btn = card.querySelector('.accordion-btn');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const open = card.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });

    if (toggleAllBtn && cards.length) {
      let allExpanded = false;
      toggleAllBtn.addEventListener('click', () => {
        allExpanded = !allExpanded;
        cards.forEach((card) => {
          card.classList.toggle('is-open', allExpanded);
          const btn = card.querySelector('.accordion-btn');
          if (btn) btn.setAttribute('aria-expanded', String(allExpanded));
        });
        toggleAllBtn.textContent = allExpanded ? 'Comprimi capitoli' : 'Espandi tutti i capitoli';
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Ricerca Live & Filtri del Catalogo dei 39 File PDF
     ------------------------------------------------------------------------ */
  function initSearchAndFilters() {
    const searchInput = document.getElementById('globalSearch');
    const clearBtn = document.getElementById('clearSearch');
    const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
    const chapterCards = Array.from(document.querySelectorAll('.chapter-card'));
    const catalogRows = Array.from(document.querySelectorAll('.catalog-table tbody tr'));
    const catalogCountEl = document.getElementById('catalogCount');

    let activeFilter = 'all';

    function applyFilters() {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();

      // Filtra i capitoli del programma
      chapterCards.forEach((card) => {
        const hay = card.textContent.toLowerCase();
        const matches = !query || hay.includes(query);
        card.classList.toggle('is-hidden', !matches);
      });

      // Filtra le 39 righe del catalogo file
      let visibleRows = 0;
      catalogRows.forEach((row) => {
        const tags = (row.dataset.tags || '').toLowerCase().split(/\s+/);
        const hay = row.textContent.toLowerCase();
        const matchesFilter = activeFilter === 'all' || tags.includes(activeFilter);
        const matchesQuery = !query || hay.includes(query);
        const show = matchesFilter && matchesQuery;
        row.classList.toggle('is-hidden', !show);
        if (show) visibleRows += 1;
      });

      if (catalogCountEl) {
        catalogCountEl.textContent = `${visibleRows} / ${catalogRows.length} file visibili`;
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        activeFilter = 'all';
        filterPills.forEach((p) => p.classList.toggle('active', p.dataset.filter === 'all'));
        applyFilters();
        searchInput.focus();
      });
    }

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        activeFilter = pill.dataset.filter || 'all';
        filterPills.forEach((p) => p.classList.toggle('active', p === pill));
        applyFilters();
      });
    });

    // Scorciatoia da tastiera: "/" per cercare, "Escape" per chiudere/pulire
    document.addEventListener('keydown', (evt) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (evt.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && searchInput) {
        evt.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (evt.key === 'Escape') {
        closeChapterModal();
        if (searchInput && document.activeElement === searchInput && searchInput.value) {
          searchInput.value = '';
          applyFilters();
        }
      }
    });

    applyFilters();
  }

  /* ------------------------------------------------------------------------
     5. Modal anteprima per capitoli non ancora redatti (data-ready="false")
     ------------------------------------------------------------------------ */
  let modalBackdrop = null;

  function closeChapterModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-visible');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  function initChapterModal() {
    modalBackdrop = document.getElementById('chapterModal');
    if (!modalBackdrop) return;

    const modalTitle = document.getElementById('modalTitle');
    const modalPath = document.getElementById('modalPath');
    const modalDesc = document.getElementById('modalDesc');
    const modalExpandBtn = document.getElementById('modalExpandChapter');
    const closeBtns = modalBackdrop.querySelectorAll('[data-modal-close]');

    let currentCard = null;

    closeBtns.forEach((btn) => btn.addEventListener('click', closeChapterModal));
    modalBackdrop.addEventListener('click', (evt) => {
      if (evt.target === modalBackdrop) closeChapterModal();
    });

    if (modalExpandBtn) {
      modalExpandBtn.addEventListener('click', () => {
        if (currentCard) {
          currentCard.classList.add('is-open');
          const accBtn = currentCard.querySelector('.accordion-btn');
          if (accBtn) accBtn.setAttribute('aria-expanded', 'true');
          currentCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        closeChapterModal();
      });
    }

    document.querySelectorAll('a[data-ready="false"]').forEach((link) => {
      link.addEventListener('click', (evt) => {
        evt.preventDefault();
        currentCard = link.closest('.chapter-card');
        const title = link.dataset.title || link.textContent.trim();
        const href = link.getAttribute('href') || '';
        const summary =
          currentCard && currentCard.querySelector('.chapter-summary')
            ? currentCard.querySelector('.chapter-summary').textContent.trim()
            : '';

        if (modalTitle) modalTitle.textContent = title;
        if (modalPath) modalPath.textContent = href;
        if (modalDesc) modalDesc.textContent = summary;

        modalBackdrop.classList.add('is-visible');
        modalBackdrop.setAttribute('aria-hidden', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigationHelpers();
    initChapterAccordions();
    initSearchAndFilters();
    initChapterModal();
    ensureKaTeXAndRender();
  });
})();
