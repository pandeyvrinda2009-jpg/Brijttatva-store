/* ==========================================================================
   Brijttatva Store State (Cart & Saved Wishlist persisted in localStorage)
   Pure Vanilla JavaScript
   ========================================================================== */

(function (window) {
  'use strict';

  var CART_KEY = 'brijttatva_cart_v1';
  var SAVED_KEY = 'brijttatva_saved_v1';

  function getBasePath() {
    return window.BRIJ_BASE || '';
  }

  function resolveUrl(relPath) {
    return getBasePath() + relPath;
  }

  function readStorage(key) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function writeStorage(key, data) {
    try {
      window.localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      /* ignore storage quota errors */
    }
  }

  function formatINR(num) {
    return '₹' + Number(num).toLocaleString('en-IN');
  }

  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById('brij-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'brij-toast';
      toast.className = 'brij-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.innerHTML = '<span class="brij-toast__accent"></span><span class="brij-toast__text"></span>';
      document.body.appendChild(toast);
    }
    toast.querySelector('.brij-toast__text').textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function getCart() {
    return readStorage(CART_KEY);
  }

  function getSaved() {
    return readStorage(SAVED_KEY);
  }

  function findProduct(id) {
    var list = (window.BRIJ_DATA && window.BRIJ_DATA.products) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function addToCart(productId, variant, qty) {
    var product = findProduct(productId);
    if (!product) return;
    var chosenVariant = variant || product.variants[0];
    var addQty = Math.max(1, parseInt(qty || 1, 10));
    var cart = getCart();
    var found = false;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === productId && cart[i].variant === chosenVariant) {
        cart[i].qty += addQty;
        found = true;
        break;
      }
    }
    if (!found) {
      cart.push({
        id: productId,
        variant: chosenVariant,
        qty: addQty
      });
    }
    writeStorage(CART_KEY, cart);
    syncUI();
    showToast('Added "' + product.title + '" (' + chosenVariant + ') to cart');
    openCartDrawer();
  }

  function updateCartQty(productId, variant, delta) {
    var cart = getCart();
    var next = [];
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === productId && cart[i].variant === variant) {
        var updated = cart[i].qty + delta;
        if (updated > 0) {
          next.push({ id: cart[i].id, variant: cart[i].variant, qty: updated });
        }
      } else {
        next.push(cart[i]);
      }
    }
    writeStorage(CART_KEY, next);
    syncUI();
  }

  function removeFromCart(productId, variant) {
    var cart = getCart().filter(function (item) {
      return !(item.id === productId && item.variant === variant);
    });
    writeStorage(CART_KEY, cart);
    syncUI();
  }

  function clearCart() {
    writeStorage(CART_KEY, []);
    syncUI();
  }

  function toggleSaved(productId) {
    var product = findProduct(productId);
    var saved = getSaved();
    var idx = saved.indexOf(productId);
    if (idx === -1) {
      saved.push(productId);
      if (product) showToast('Saved "' + product.title + '" to your list');
    } else {
      saved.splice(idx, 1);
      if (product) showToast('Removed "' + product.title + '" from saved');
    }
    writeStorage(SAVED_KEY, saved);
    syncUI();
  }

  function isSaved(productId) {
    return getSaved().indexOf(productId) !== -1;
  }

  function getCartTotals() {
    var cart = getCart();
    var totalItems = 0;
    var subtotal = 0;
    var detailed = [];
    for (var i = 0; i < cart.length; i++) {
      var prod = findProduct(cart[i].id);
      if (!prod) continue;
      totalItems += cart[i].qty;
      var lineTotal = prod.price * cart[i].qty;
      subtotal += lineTotal;
      detailed.push({
        product: prod,
        variant: cart[i].variant,
        qty: cart[i].qty,
        lineTotal: lineTotal
      });
    }
    var shipping = subtotal === 0 ? 0 : (subtotal >= 999 ? 0 : 60);
    return {
      items: detailed,
      totalItems: totalItems,
      subtotal: subtotal,
      shipping: shipping,
      grandTotal: subtotal + shipping
    };
  }

  function openCartDrawer() {
    var backdrop = document.getElementById('cart-backdrop');
    var drawer = document.getElementById('cart-drawer');
    if (backdrop && drawer) {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      document.body.classList.add('scroll-lock');
    }
  }

  function closeCartDrawer() {
    var backdrop = document.getElementById('cart-backdrop');
    var drawer = document.getElementById('cart-drawer');
    if (backdrop && drawer) {
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      document.body.classList.remove('scroll-lock');
    }
  }

  function renderCartDrawer() {
    var body = document.getElementById('cart-drawer-body');
    var totalEl = document.getElementById('cart-drawer-subtotal');
    if (!body || !totalEl) return;

    var totals = getCartTotals();
    totalEl.textContent = formatINR(totals.subtotal);

    if (totals.items.length === 0) {
      body.innerHTML =
        '<div class="cart-drawer__empty">' +
        '<p>Your sanctuary basket is currently empty.</p>' +
        '<p style="margin-top:10px;font-size:14px;">Explore hand-rolled Chandan Agarbatti, Cow-Dung Dhoop, or Yoga Shala packs from Mathura.</p>' +
        '</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < totals.items.length; i++) {
      var row = totals.items[i];
      var p = row.product;
      html +=
        '<div class="cart-drawer__item">' +
        '<img class="cart-drawer__item-img" src="' + resolveUrl(p.image) + '" alt="' + p.title + '">' +
        '<div class="cart-drawer__item-info">' +
        '<div>' +
        '<a class="cart-drawer__item-title" href="' + resolveUrl('pages/product.html?id=' + p.id) + '">' + p.title + '</a>' +
        '<div class="cart-drawer__item-variant">Pack: ' + row.variant + ' · ' + formatINR(p.price) + '</div>' +
        '</div>' +
        '<div class="cart-drawer__item-controls">' +
        '<div class="qty-stepper">' +
        '<button class="qty-stepper__btn" type="button" data-cart-dec="' + p.id + '" data-variant="' + row.variant + '" aria-label="Decrease quantity">−</button>' +
        '<span class="qty-stepper__val">' + row.qty + '</span>' +
        '<button class="qty-stepper__btn" type="button" data-cart-inc="' + p.id + '" data-variant="' + row.variant + '" aria-label="Increase quantity">+</button>' +
        '</div>' +
        '<button class="cart-drawer__remove" type="button" data-cart-remove="' + p.id + '" data-variant="' + row.variant + '">Remove</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    }
    body.innerHTML = html;
  }

  function syncBadgesAndHearts() {
    var totals = getCartTotals();
    var saved = getSaved();

    var cartBadges = document.querySelectorAll('[data-cart-count]');
    cartBadges.forEach(function (el) {
      el.textContent = String(totals.totalItems);
      el.classList.toggle('is-empty', totals.totalItems === 0);
    });

    var savedBadges = document.querySelectorAll('[data-saved-count]');
    savedBadges.forEach(function (el) {
      el.textContent = String(saved.length);
      el.classList.toggle('is-empty', saved.length === 0);
    });

    var favButtons = document.querySelectorAll('[data-save-id]');
    favButtons.forEach(function (btn) {
      var id = btn.getAttribute('data-save-id');
      var active = isSaved(id);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function syncUI() {
    syncBadgesAndHearts();
    renderCartDrawer();
    if (typeof window.BRIJ_ON_STORE_CHANGE === 'function') {
      window.BRIJ_ON_STORE_CHANGE();
    }
  }

  /* Product Card HTML Factory (matches bilyzna-shop.com.ua product-card anatomy) */
  function createProductCardHTML(product, isLarge) {
    var saved = isSaved(product.id);
    var productHref = resolveUrl('pages/product.html?id=' + product.id);
    var priceHTML = product.oldPrice
      ? '<span class="product-card__price _discount">' + formatINR(product.price) + '</span>' +
        '<span class="product-card__price _old">' + formatINR(product.oldPrice) + '</span>'
      : '<span class="product-card__price">' + formatINR(product.price) + '</span>';

    var variantsHTML = '';
    for (var i = 0; i < product.variants.length; i++) {
      var v = product.variants[i];
      variantsHTML +=
        '<button type="button" class="product-card__size-btn' + (i === 0 ? ' active' : '') + '" data-select-variant="' + v + '">' + v + '</button>';
    }

    var tagClass = product.oldPrice ? 'product-card__tags _sale' : 'product-card__tags';

    return (
      '<article class="product-card' + (isLarge ? ' _large' : '') + '" data-product-card="' + product.id + '">' +
      '<div class="product-card__picture">' +
      '<span class="' + tagClass + '">' + product.tag + '</span>' +
      '<button class="product-card__add-to-favorite-btn' + (saved ? ' active' : '') + '" type="button" data-save-id="' + product.id + '" aria-label="Save ' + product.title + '" aria-pressed="' + (saved ? 'true' : 'false') + '">' +
      '<svg class="icon-like" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>' +
      '</button>' +
      '<a class="product-card__picture__link" href="' + productHref + '">' +
      '<img class="product-card__picture__img" src="' + resolveUrl(product.image) + '" alt="' + product.title + '" loading="lazy">' +
      '</a>' +
      '</div>' +
      '<div class="product-card__body">' +
      '<div class="product-card__meta">' + product.categoryLabel + ' · ' + product.burnTime + '</div>' +
      '<a class="product-card__title" href="' + productHref + '">' + product.title + '</a>' +
      '<div class="product-card__sizes">' +
      '<span class="product-card__sizes-title">Pack:</span>' +
      '<div class="product-card__sizes-list">' + variantsHTML + '</div>' +
      '</div>' +
      '<div class="product-card__row">' +
      '<div class="product-card__prices">' + priceHTML + '</div>' +
      '<span class="product-card__aroma-dot" style="background-color:' + product.aromaHex + '" title="' + product.aroma + '"></span>' +
      '</div>' +
      '</div>' +
      '<div class="product-card__bottom">' +
      '<div class="product-card__actions-row">' +
      '<button type="button" class="btn btn-primary btn-primary--sm" data-add-cart="' + product.id + '">Add to Cart</button>' +
      '<button type="button" class="product-card__save-inline' + (saved ? ' active' : '') + '" data-save-id="' + product.id + '" aria-label="Save item">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  /* Global Delegated Event Listeners for Cart, Save, Variant Select */
  document.addEventListener('click', function (e) {
    var target = e.target;

    var variantBtn = target.closest('[data-select-variant]');
    if (variantBtn) {
      var list = variantBtn.parentElement;
      if (list) {
        list.querySelectorAll('[data-select-variant]').forEach(function (b) {
          b.classList.remove('active');
        });
      }
      variantBtn.classList.add('active');
      return;
    }

    var addBtn = target.closest('[data-add-cart]');
    if (addBtn) {
      var prodId = addBtn.getAttribute('data-add-cart');
      var card = addBtn.closest('[data-product-card]');
      var chosen = null;
      if (card) {
        var activeVar = card.querySelector('[data-select-variant].active');
        if (activeVar) chosen = activeVar.getAttribute('data-select-variant');
      }
      var qtyInput = document.getElementById('pdp-qty');
      var qty = qtyInput ? parseInt(qtyInput.value || '1', 10) : 1;
      if (addBtn.hasAttribute('data-pdp-variant-source')) {
        var pdpActive = document.querySelector('#pdp-variants [data-select-variant].active');
        if (pdpActive) chosen = pdpActive.getAttribute('data-select-variant');
      }
      addToCart(prodId, chosen, qty);
      return;
    }

    var saveBtn = target.closest('[data-save-id]');
    if (saveBtn) {
      toggleSaved(saveBtn.getAttribute('data-save-id'));
      return;
    }

    var incBtn = target.closest('[data-cart-inc]');
    if (incBtn) {
      updateCartQty(incBtn.getAttribute('data-cart-inc'), incBtn.getAttribute('data-variant'), 1);
      return;
    }

    var decBtn = target.closest('[data-cart-dec]');
    if (decBtn) {
      updateCartQty(decBtn.getAttribute('data-cart-dec'), decBtn.getAttribute('data-variant'), -1);
      return;
    }

    var remBtn = target.closest('[data-cart-remove]');
    if (remBtn) {
      removeFromCart(remBtn.getAttribute('data-cart-remove'), remBtn.getAttribute('data-variant'));
      return;
    }

    if (target.closest('#cart-trigger')) {
      openCartDrawer();
      return;
    }

    if (target.closest('#cart-close') || target.id === 'cart-backdrop') {
      closeCartDrawer();
    }
  });

  window.BRIJ_STORE = {
    formatINR: formatINR,
    resolveUrl: resolveUrl,
    findProduct: findProduct,
    getCart: getCart,
    getSaved: getSaved,
    getCartTotals: getCartTotals,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    toggleSaved: toggleSaved,
    isSaved: isSaved,
    createProductCardHTML: createProductCardHTML,
    openCartDrawer: openCartDrawer,
    closeCartDrawer: closeCartDrawer,
    showToast: showToast,
    syncUI: syncUI
  };

  document.addEventListener('DOMContentLoaded', syncUI);
})(window);
