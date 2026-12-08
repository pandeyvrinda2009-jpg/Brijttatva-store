/* ==========================================================================
   Brijttatva UI Interactions, Carousels, Scroll Animations & Page Controllers
   Pure Vanilla JavaScript
   ========================================================================== */

(function (window) {
  'use strict';

  var DATA = window.BRIJ_DATA;
  var STORE = window.BRIJ_STORE;

  /* 1. Scroll-Hide / Reveal Header (matches bilyzna-shop.com.ua .header.hide) */
  function initHeaderScroll() {
    var header = document.querySelector('.header');
    if (!header) return;
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var currY = window.scrollY;
      header.classList.toggle('scrolled', currY > 12);
      if (currY > 140 && currY > lastY) {
        header.classList.add('hide');
      } else {
        header.classList.remove('hide');
      }
      lastY = currY;
    }, { passive: true });
  }

  /* 2. Fullscreen Menu Overlay & Search Overlay */
  function initOverlays() {
    var menuBtn = document.getElementById('menu-btn');
    var menuOverlay = document.getElementById('menu-overlay');
    if (menuBtn && menuOverlay) {
      menuBtn.addEventListener('click', function () {
        var open = menuOverlay.classList.toggle('is-open');
        menuBtn.classList.toggle('active', open);
        document.body.classList.toggle('scroll-lock', open);
      });
    }

    var searchTrigger = document.getElementById('search-trigger');
    var searchOverlay = document.getElementById('search-overlay');
    var searchClose = document.getElementById('search-close');
    var searchInput = document.getElementById('search-input');
    var searchResults = document.getElementById('search-results');

    function renderSearch(query) {
      if (!searchResults || !DATA) return;
      var q = (query || '').trim().toLowerCase();
      var matches = DATA.products.filter(function (p) {
        return !q ||
          p.title.toLowerCase().indexOf(q) !== -1 ||
          p.aroma.toLowerCase().indexOf(q) !== -1 ||
          p.categoryLabel.toLowerCase().indexOf(q) !== -1;
      }).slice(0, 4);

      if (matches.length === 0) {
        searchResults.innerHTML = '<p style="grid-column:1/-1;color:var(--ink-muted);font-size:14px;">No matching incense or dhoop found.</p>';
        return;
      }

      searchResults.innerHTML = matches.map(function (p) {
        return (
          '<a class="search-result-item" href="' + STORE.resolveUrl('pages/product.html?id=' + p.id) + '">' +
          '<img src="' + STORE.resolveUrl(p.image) + '" alt="' + p.title + '">' +
          '<div>' +
          '<div style="font-size:13px;font-weight:700;text-transform:uppercase;">' + p.title + '</div>' +
          '<div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">' + STORE.formatINR(p.price) + '</div>' +
          '</div>' +
          '</a>'
        );
      }).join('');
    }

    if (searchTrigger && searchOverlay) {
      searchTrigger.addEventListener('click', function () {
        searchOverlay.classList.add('is-open');
        renderSearch('');
        if (searchInput) setTimeout(function () { searchInput.focus(); }, 100);
      });
    }
    if (searchClose && searchOverlay) {
      searchClose.addEventListener('click', function () {
        searchOverlay.classList.remove('is-open');
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderSearch(searchInput.value);
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (searchOverlay) searchOverlay.classList.remove('is-open');
        if (menuOverlay && menuOverlay.classList.contains('is-open')) {
          menuOverlay.classList.remove('is-open');
          if (menuBtn) menuBtn.classList.remove('active');
          document.body.classList.remove('scroll-lock');
        }
        STORE.closeCartDrawer();
      }
    });
  }

  /* 3. Scroll Reveal Observer */
  function initScrollReveal() {
    var items = document.querySelectorAll('.reveal-on-scroll');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* 4. Horizontal Track Slider Helper */
  function wireHorizontalSlider(trackId, prevSel, nextSel) {
    var track = document.getElementById(trackId);
    var prev = document.querySelector(prevSel);
    var next = document.querySelector(nextSel);
    if (!track) return;
    function stepSize() {
      return Math.max(280, Math.round(track.clientWidth * 0.75));
    }
    if (prev) {
      prev.addEventListener('click', function () {
        track.scrollBy({ left: -stepSize(), behavior: 'smooth' });
      });
    }
    if (next) {
      next.addEventListener('click', function () {
        track.scrollBy({ left: stepSize(), behavior: 'smooth' });
      });
    }
  }

  /* 5. Homepage Initialization */
  function initHomePage() {
    var heroSlidesEl = document.getElementById('hero-slides');
    var heroPagEl = document.getElementById('hero-pagination');
    if (heroSlidesEl && heroPagEl && DATA) {
      heroSlidesEl.innerHTML = DATA.heroSlides.map(function (s, idx) {
        return (
          '<div class="hero__slide' + (idx === 0 ? ' is-active' : '') + '" data-hero-slide="' + idx + '">' +
          '<div class="hero__row">' +
          '<div class="hero__col _col-content">' +
          '<div class="hero__content">' +
          '<h1 class="main-title">' + s.title + '<span class="title-circle"></span></h1>' +
          '<p class="hero__subcopy">' + s.copy + '</p>' +
          '<a class="btn btn-primary" href="' + s.ctaHref + '">' +
          '<span>' + s.ctaText + '</span>' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>' +
          '</a>' +
          '</div>' +
          '</div>' +
          '<div class="hero__col _col-pictures">' +
          '<div class="hero__pictures">' +
          '<div class="hero__picture-large"><img class="hero__picture-large__img" src="' + s.imgLarge + '" alt="Brijttatva Mathura Incense"></div>' +
          '<div class="hero__picture-small"><img src="' + s.imgSmall + '" alt="Handcrafted Dhoop & Agarbatti"></div>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      }).join('');

      heroPagEl.innerHTML = DATA.heroSlides.map(function (_, idx) {
        return (
          '<button type="button" class="hero__pagination-bullet' + (idx === 0 ? ' is-active' : '') + '" data-hero-dot="' + idx + '">0' + (idx + 1) + '</button>'
        );
      }).join('');

      var activeHero = 0;
      var heroTimer = null;

      function setHeroSlide(index) {
        activeHero = (index + DATA.heroSlides.length) % DATA.heroSlides.length;
        heroSlidesEl.querySelectorAll('.hero__slide').forEach(function (el, i) {
          el.classList.toggle('is-active', i === activeHero);
        });
        heroPagEl.querySelectorAll('.hero__pagination-bullet').forEach(function (el, i) {
          el.classList.toggle('is-active', i === activeHero);
        });
      }

      function startHeroAuto() {
        clearInterval(heroTimer);
        heroTimer = setInterval(function () {
          setHeroSlide(activeHero + 1);
        }, 6200);
      }

      heroPagEl.addEventListener('click', function (e) {
        var dot = e.target.closest('[data-hero-dot]');
        if (!dot) return;
        setHeroSlide(parseInt(dot.getAttribute('data-hero-dot'), 10));
        startHeroAuto();
      });

      startHeroAuto();
    }

    /* Novelties Track */
    var noveltiesTrack = document.getElementById('novelties-track');
    if (noveltiesTrack && DATA) {
      var newItems = DATA.products.filter(function (p) { return p.isNew; }).concat(DATA.products.slice(0, 2));
      noveltiesTrack.innerHTML = newItems.map(function (p) {
        return STORE.createProductCardHTML(p, false);
      }).join('');
      wireHorizontalSlider('novelties-track', '.novelties-prev', '.novelties-next');
    }

    /* Category Tiles */
    var catGrid = document.getElementById('category-tiles-grid');
    if (catGrid && DATA) {
      catGrid.innerHTML = DATA.categories.map(function (c) {
        return (
          '<li class="category-tiles__item">' +
          '<a class="category-tiles__card" href="pages/catalog.html?category=' + c.slug + '">' +
          '<img class="category-tiles__card__img" src="' + c.image + '" alt="' + c.title + '" loading="lazy">' +
          '<div class="category-tiles__card-title">' + c.title + '</div>' +
          '<div class="category-tiles__card-sub">' + c.subtitle + '</div>' +
          '</a>' +
          '</li>'
        );
      }).join('');
    }

    /* Popular Products Tabbed Grid */
    var popularGrid = document.getElementById('popular-grid');
    var popularTabs = document.getElementById('popular-tabs');
    function renderPopularTab(tabKey) {
      if (!popularGrid || !DATA) return;
      var items = DATA.products.filter(function (p) {
        return p.tabs.indexOf(tabKey) !== -1;
      });
      popularGrid.innerHTML = items.map(function (p) {
        return '<div class="popular__col">' + STORE.createProductCardHTML(p, true) + '</div>';
      }).join('');
      STORE.syncUI();
    }

    if (popularGrid && popularTabs) {
      renderPopularTab('best-offers');
      popularTabs.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-tab]');
        if (!btn) return;
        popularTabs.querySelectorAll('[data-tab]').forEach(function (b) {
          b.classList.remove('_active');
        });
        btn.classList.add('_active');
        renderPopularTab(btn.getAttribute('data-tab'));
      });
    }

    /* Articles Track */
    var articlesTrack = document.getElementById('articles-track');
    if (articlesTrack && DATA) {
      articlesTrack.innerHTML = DATA.articles.map(function (a) {
        return (
          '<article class="article-card">' +
          '<a class="article-card__img" href="pages/blog.html#' + a.id + '">' +
          '<img src="' + a.image + '" alt="' + a.title + '" loading="lazy">' +
          '</a>' +
          '<a class="article-card__title" href="pages/blog.html#' + a.id + '">' + a.title + '</a>' +
          '<div class="article-card__date">' + a.date + '</div>' +
          '<p class="article-card__text">' + a.excerpt + '</p>' +
          '</article>'
        );
      }).join('');
      wireHorizontalSlider('articles-track', '.articles-prev', '.articles-next');
    }

    /* Feedback Track */
    var feedbackTrack = document.getElementById('feedback-track');
    if (feedbackTrack && DATA) {
      feedbackTrack.innerHTML = DATA.reviews.map(function (r) {
        return (
          '<div class="feedback-card _simplify">' +
          '<div class="feedback-card__content">' +
          '<div class="feedback-card__titling">' +
          '<p class="feedback-card__title">' + r.name + '</p>' +
          '<p class="feedback-card__role">' + r.role + '</p>' +
          '</div>' +
          '<div class="feedback-card__text">' + r.text + '</div>' +
          '</div>' +
          '</div>'
        );
      }).join('');
      wireHorizontalSlider('feedback-track', '.feedback-prev', '.feedback-next');
    }

    /* Instagram Track */
    var instaTrack = document.getElementById('instagram-track');
    if (instaTrack && DATA) {
      instaTrack.innerHTML = DATA.instagram.map(function (post) {
        return (
          '<a class="instagram__slide-link" href="' + post.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + post.caption + '">' +
          '<span class="instagram__slide-link-badge">@brijttatva.store</span>' +
          '<img src="' + post.image + '" alt="' + post.caption + '" loading="lazy">' +
          '</a>'
        );
      }).join('');
      wireHorizontalSlider('instagram-track', '.instagram-prev', '.instagram-next');
    }
  }

  /* 6. Catalog Page Controller */
  function initCatalogPage() {
    var grid = document.getElementById('catalog-grid');
    if (!grid || !DATA) return;

    var countEl = document.getElementById('catalog-count');
    var sortEl = document.getElementById('catalog-sort');
    var clearBtn = document.getElementById('clear-filters');
    var checkboxes = document.querySelectorAll('input[name="cat-filter"]');

    var params = new URLSearchParams(window.location.search);
    var initialCat = params.get('category');
    if (initialCat) {
      checkboxes.forEach(function (cb) {
        cb.checked = cb.value === initialCat;
      });
    }

    function applyFilters() {
      var selectedCats = [];
      checkboxes.forEach(function (cb) {
        if (cb.checked) selectedCats.push(cb.value);
      });

      var items = DATA.products.filter(function (p) {
        return selectedCats.length === 0 || selectedCats.indexOf(p.category) !== -1;
      });

      var sortVal = sortEl ? sortEl.value : 'featured';
      if (sortVal === 'price-asc') {
        items.sort(function (a, b) { return a.price - b.price; });
      } else if (sortVal === 'price-desc') {
        items.sort(function (a, b) { return b.price - a.price; });
      }

      if (countEl) {
        countEl.textContent = items.length + ' sacred blend' + (items.length === 1 ? '' : 's') + ' available';
      }

      if (items.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1;padding:32px 0;color:var(--ink-muted);">No products match your selected filters.</p>';
      } else {
        grid.innerHTML = items.map(function (p) {
          return STORE.createProductCardHTML(p, true);
        }).join('');
      }
      STORE.syncUI();
    }

    checkboxes.forEach(function (cb) { cb.addEventListener('change', applyFilters); });
    if (sortEl) sortEl.addEventListener('change', applyFilters);
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        checkboxes.forEach(function (cb) { cb.checked = false; });
        applyFilters();
      });
    }

    applyFilters();
  }

  /* 7. Product Detail Page Controller */
  function initProductPage() {
    var container = document.getElementById('pdp-root');
    if (!container || !DATA) return;

    var params = new URLSearchParams(window.location.search);
    var prod = STORE.findProduct(params.get('id')) || DATA.products[0];

    var crumbEl = document.getElementById('pdp-crumb');
    if (crumbEl) crumbEl.textContent = prod.title;

    var variantsHTML = prod.variants.map(function (v, idx) {
      return '<button type="button" class="product-card__size-btn' + (idx === 0 ? ' active' : '') + '" data-select-variant="' + v + '" style="padding:10px 16px;font-size:13px;">' + v + '</button>';
    }).join('');

    var saved = STORE.isSaved(prod.id);

    container.innerHTML =
      '<div class="pdp__gallery">' +
      '<div class="pdp__main-img-wrap"><img class="pdp__main-img" src="' + STORE.resolveUrl(prod.image) + '" alt="' + prod.title + '"></div>' +
      '</div>' +
      '<div class="pdp__info">' +
      '<span class="pdp__kicker">' + prod.categoryLabel + ' · ' + prod.origin + '</span>' +
      '<h1 class="pdp__title">' + prod.title + '</h1>' +
      '<div class="pdp__price-row">' +
      '<span class="pdp__price">' + STORE.formatINR(prod.price) + '</span>' +
      (prod.oldPrice ? '<span class="product-card__price _old">' + STORE.formatINR(prod.oldPrice) + '</span>' : '') +
      '</div>' +
      '<p class="pdp__desc">' + prod.description + '</p>' +
      '<div class="pdp__specs">' +
      '<div><div class="pdp__spec-label">Aromatic Profile</div><div class="pdp__spec-val">' + prod.aroma + '</div></div>' +
      '<div><div class="pdp__spec-label">Burn Time</div><div class="pdp__spec-val">' + prod.burnTime + '</div></div>' +
      '<div><div class="pdp__spec-label">Base Composition</div><div class="pdp__spec-val">Pure Desi Cow Dung & Herbs</div></div>' +
      '<div><div class="pdp__spec-label">Charcoal / Chemicals</div><div class="pdp__spec-val">0% Charcoal · Hand-Rolled</div></div>' +
      '</div>' +
      '<div>' +
      '<div class="form-label" style="margin-bottom:10px;">Select Pack Size</div>' +
      '<div id="pdp-variants" class="product-card__sizes-list" style="gap:8px;">' + variantsHTML + '</div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:14px;">' +
      '<label class="form-label" for="pdp-qty" style="margin:0;">Quantity</label>' +
      '<input id="pdp-qty" class="form-input" type="number" min="1" max="50" value="1" style="width:90px;">' +
      '</div>' +
      '<div class="pdp__cta-row">' +
      '<button type="button" class="btn btn-primary" data-add-cart="' + prod.id + '" data-pdp-variant-source="true">Add to Cart</button>' +
      '<button type="button" class="btn btn-ghost' + (saved ? ' active' : '') + '" data-save-id="' + prod.id + '">' + (saved ? 'Saved ✓' : 'Save Item') + '</button>' +
      '</div>' +
      '</div>';

    var relatedEl = document.getElementById('pdp-related');
    if (relatedEl) {
      var related = DATA.products.filter(function (p) { return p.id !== prod.id; }).slice(0, 4);
      relatedEl.innerHTML = related.map(function (p) {
        return '<div class="popular__col">' + STORE.createProductCardHTML(p, true) + '</div>';
      }).join('');
    }
  }

  /* 8. Cart Page Controller */
  function initCartPage() {
    var listEl = document.getElementById('cart-page-list');
    if (!listEl) return;

    function renderCartPage() {
      var totals = STORE.getCartTotals();
      document.getElementById('summary-subtotal').textContent = STORE.formatINR(totals.subtotal);
      document.getElementById('summary-shipping').textContent = totals.shipping === 0 ? 'Complimentary' : STORE.formatINR(totals.shipping);
      document.getElementById('summary-total').textContent = STORE.formatINR(totals.grandTotal);

      if (totals.items.length === 0) {
        listEl.innerHTML = '<div style="padding:36px 0;text-align:center;color:var(--ink-muted);">Your basket is empty. <a href="catalog.html" style="color:var(--accent-primary);text-decoration:underline;">Browse Brijttatva collection</a></div>';
        return;
      }

      listEl.innerHTML = totals.items.map(function (row) {
        var p = row.product;
        return (
          '<div class="cart-drawer__item">' +
          '<img class="cart-drawer__item-img" src="' + STORE.resolveUrl(p.image) + '" alt="' + p.title + '">' +
          '<div class="cart-drawer__item-info">' +
          '<div>' +
          '<a class="cart-drawer__item-title" href="product.html?id=' + p.id + '">' + p.title + '</a>' +
          '<div class="cart-drawer__item-variant">Pack: ' + row.variant + ' · Unit: ' + STORE.formatINR(p.price) + '</div>' +
          '</div>' +
          '<div class="cart-drawer__item-controls">' +
          '<div class="qty-stepper">' +
          '<button class="qty-stepper__btn" type="button" data-cart-dec="' + p.id + '" data-variant="' + row.variant + '">−</button>' +
          '<span class="qty-stepper__val">' + row.qty + '</span>' +
          '<button class="qty-stepper__btn" type="button" data-cart-inc="' + p.id + '" data-variant="' + row.variant + '">+</button>' +
          '</div>' +
          '<strong class="tabular-nums">' + STORE.formatINR(row.lineTotal) + '</strong>' +
          '<button class="cart-drawer__remove" type="button" data-cart-remove="' + p.id + '" data-variant="' + row.variant + '">Remove</button>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      }).join('');
    }

    window.BRIJ_ON_STORE_CHANGE = renderCartPage;
    renderCartPage();

    var form = document.getElementById('checkout-form');
    var confirmBox = document.getElementById('order-confirmation');
    if (form && confirmBox) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var totals = STORE.getCartTotals();
        if (totals.items.length === 0) {
          STORE.showToast('Please add at least one item before placing an order.');
          return;
        }
        var orderId = 'BT-' + Math.floor(100000 + Math.random() * 900000);
        var custName = document.getElementById('cust-name').value;
        confirmBox.innerHTML =
          '<h3 style="font-family:var(--font-serif);font-size:24px;margin-bottom:8px;">Order ' + orderId + ' Confirmed</h3>' +
          '<p style="line-height:160%;">Namaste ' + custName + ', your peaceful dispatch from Dampier Nagar, Mathura (' + STORE.formatINR(totals.grandTotal) + ') is being prepared. Thank you for choosing Brijttatva.</p>';
        confirmBox.hidden = false;
        STORE.clearCart();
        form.reset();
      });
    }
  }

  /* 9. Saved Items Page Controller */
  function initSavedPage() {
    var grid = document.getElementById('saved-grid');
    if (!grid) return;

    function renderSaved() {
      var savedIds = STORE.getSaved();
      if (savedIds.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1;padding:48px 0;text-align:center;color:var(--ink-muted);">You have not saved any incense or dhoop blends yet. Tap the heart icon on any item to save it here.</div>';
        return;
      }
      var items = savedIds.map(function (id) { return STORE.findProduct(id); }).filter(Boolean);
      grid.innerHTML = items.map(function (p) {
        return '<div class="popular__col">' + STORE.createProductCardHTML(p, true) + '</div>';
      }).join('');
    }

    window.BRIJ_ON_STORE_CHANGE = renderSaved;
    renderSaved();
  }

  /* 10. Blog & Contact Form Controllers */
  function initBlogPage() {
    var root = document.getElementById('blog-list');
    if (!root || !DATA) return;
    root.innerHTML = DATA.articles.map(function (a) {
      return (
        '<article id="' + a.id + '" class="article-card" style="background:var(--bg-white);border:1px solid var(--border-hairline);padding:20px;">' +
        '<div class="article-card__img"><img src="../' + a.image + '" alt="' + a.title + '"></div>' +
        '<div class="article-card__date">' + a.date + '</div>' +
        '<h2 class="article-card__title" style="-webkit-line-clamp:unset;">' + a.title + '</h2>' +
        '<p class="article-card__text">' + a.excerpt + ' Prepared with devotion in Dampier Nagar, Mathura using pure cow dung, sandalwood dust, rose petals, and natural tree resins.</p>' +
        '</article>'
      );
    }).join('');
  }

  function initContactPage() {
    var form = document.getElementById('contact-form');
    var note = document.getElementById('contact-success');
    if (form && note) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        note.hidden = false;
        form.reset();
        STORE.showToast('Inquiry received — our Mathura team will reply shortly.');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderScroll();
    initOverlays();
    initScrollReveal();
    initHomePage();
    initCatalogPage();
    initProductPage();
    initCartPage();
    initSavedPage();
    initBlogPage();
    initContactPage();
  });
})(window);
