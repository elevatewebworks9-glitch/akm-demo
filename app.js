(function () {
  "use strict";

  const products = [
    {
      id: "tee-tu-io",
      name: 'TU & IO embroidered tee',
      category: "Tees",
      priceEgp: 720,
      image:
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80",
      description:
        "White jersey, silver-grey serif + red subline — La vendetta dei serpenti. Boxy fit."
    },
    {
      id: "tee-scarlatto",
      name: "Scarlatto crew tee",
      category: "Tees",
      priceEgp: 480,
      image:
        "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=800&q=80",
      description: "Vivid red crewneck, retail tag detail — same energy as the rack shots on the feed."
    },
    {
      id: "denim-arco",
      name: "Arco relaxed jean",
      category: "Denim",
      priceEgp: 1380,
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
      description: "Medium wash, baggy leg, worn with low sneakers — your fit-pic silhouette."
    },
    {
      id: "polo-showroom",
      name: "Showroom polo",
      category: "Polos",
      priceEgp: 890,
      image:
        "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80",
      description: "Short-sleeve pique in sand and charcoal moods — rails of polos like on @akm_uu."
    },
    {
      id: "shirt-lavanda",
      name: "Lavanda linen shirt",
      category: "Shirts",
      priceEgp: 1120,
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      description: "Lightweight button-down, lilac-to-sky palette — summer stack next to citrus tones."
    },
    {
      id: "knit-solstice",
      name: "Solstice waffle knit",
      category: "Knitwear",
      priceEgp: 1540,
      image:
        "https://images.unsplash.com/photo-1617127365659-47b4a2503948?auto=format&fit=crop&w=800&q=80",
      description: "Textured waffle / rib pullover — mustard and black stories from the knit rack."
    }
  ];

  const cart = new Map();

  const fmt = new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 0
  });

  function formatPrice(egp) {
    return `${fmt.format(egp)} EGP`;
  }

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const panel = document.getElementById("mobile-panel");
  const productGrid = document.getElementById("product-grid");
  const cartCount = document.getElementById("cart-count");
  const cartCountMobile = document.getElementById("cart-count-mobile");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartItemsEl = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("cart-subtotal");
  const searchInput = document.getElementById("search-input");
  const categoryFilter = document.getElementById("category-filter");
  const closeCartBtn = document.getElementById("close-cart");
  const checkoutDemoBtn = document.getElementById("checkout-demo");

  function setMenuOpen(open) {
    if (!toggle || !panel || !header) return;
    toggle.setAttribute("aria-expanded", String(open));
    header.classList.toggle("is-menu-open", open);
    panel.classList.toggle("is-open", open);
    if (open) {
      panel.removeAttribute("hidden");
    } else {
      panel.setAttribute("hidden", "");
    }
  }

  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setMenuOpen(open);
    });

    panel.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    });
  }

  function setCartOpen(open) {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.toggle("is-open", open);
    cartBackdrop.hidden = !open;
    cartBackdrop.classList.toggle("is-visible", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  function bindCartToggles() {
    const toggles = [
      document.getElementById("cart-toggle"),
      document.getElementById("cart-toggle-mobile")
    ].filter(Boolean);

    toggles.forEach((btn) => {
      btn.addEventListener("click", () => {
        const open = !cartDrawer.classList.contains("is-open");
        setCartOpen(open);
      });
    });

    if (closeCartBtn) {
      closeCartBtn.addEventListener("click", () => setCartOpen(false));
    }
    cartBackdrop.addEventListener("click", () => setCartOpen(false));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && cartDrawer.classList.contains("is-open")) {
        setCartOpen(false);
      }
    });
  }

  function setCategoryOptions() {
    const categories = [...new Set(products.map((p) => p.category))].sort();
    for (const cat of categories) {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      categoryFilter.appendChild(option);
    }
  }

  function getFilteredProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const selected = categoryFilter.value;

    return products.filter((p) => {
      const matchQ =
        p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
      const matchC = selected === "all" || p.category === selected;
      return matchQ && matchC;
    });
  }

  function renderProducts() {
    const list = getFilteredProducts();
    productGrid.innerHTML = "";

    if (!list.length) {
      productGrid.innerHTML = "<p class=\"product-empty\">No pieces match — try another search.</p>";
      return;
    }

    for (const p of list) {
      const card = document.createElement("article");
      card.className = "product-card reveal is-visible";
      card.innerHTML = `
        <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy" width="800" height="1000" />
        <div class="product-body">
          <p class="product-meta">${p.category}</p>
          <h3>${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="product-row">
            <span class="product-price">${formatPrice(p.priceEgp)}</span>
            <button type="button" class="btn btn-primary product-add" data-add-id="${p.id}">Add to bag</button>
          </div>
        </div>
      `;
      productGrid.appendChild(card);
    }
  }

  function addToCart(id) {
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    setCartOpen(true);
  }

  function updateQty(id, next) {
    if (next <= 0) cart.delete(id);
    else cart.set(id, next);
    renderCart();
  }

  function getCartLines() {
    return [...cart.entries()].map(([id, qty]) => {
      const product = products.find((x) => x.id === id);
      return { ...product, quantity: qty };
    });
  }

  function renderCart() {
    const lines = getCartLines();
    const totalQty = lines.reduce((s, x) => s + x.quantity, 0);
    const subtotal = lines.reduce((s, x) => s + x.priceEgp * x.quantity, 0);

    cartCount.textContent = String(totalQty);
    if (cartCountMobile) cartCountMobile.textContent = String(totalQty);
    subtotalEl.textContent = formatPrice(subtotal);
    cartItemsEl.innerHTML = "";

    if (!lines.length) {
      cartItemsEl.innerHTML = "<p>Your bag is empty.</p>";
      return;
    }

    for (const item of lines) {
      const row = document.createElement("div");
      row.className = "cart-line";
      row.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <small>${formatPrice(item.priceEgp)} each</small>
        </div>
        <div class="qty-controls">
          <button type="button" data-dec-id="${item.id}" aria-label="Decrease">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-inc-id="${item.id}" aria-label="Increase">+</button>
        </div>
      `;
      cartItemsEl.appendChild(row);
    }
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length && "IntersectionObserver" in window) {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        },
        { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  } else if (revealEls.length) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = form.querySelector(".form-note");
      const prev = note ? note.textContent : "";
      if (note) {
        note.textContent = "Thanks — you’re on the list once this form is connected to email.";
        note.style.color = "var(--teal, #5b8f8a)";
      }
      form.reset();
      window.setTimeout(() => {
        if (note) {
          note.textContent = prev;
          note.style.color = "";
        }
      }, 4500);
    });
  }

  setCategoryOptions();
  renderProducts();
  renderCart();
  bindCartToggles();

  productGrid.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    const id = t.dataset.addId;
    if (id) addToCart(id);
  });

  cartItemsEl.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.dataset.incId) {
      updateQty(t.dataset.incId, (cart.get(t.dataset.incId) || 0) + 1);
    }
    if (t.dataset.decId) {
      updateQty(t.dataset.decId, (cart.get(t.dataset.decId) || 0) - 1);
    }
  });

  [searchInput, categoryFilter].forEach((el) => {
    el.addEventListener("input", renderProducts);
    el.addEventListener("change", renderProducts);
  });

  if (checkoutDemoBtn) {
    checkoutDemoBtn.addEventListener("click", () => {
      if (!cart.size) {
        window.alert("Your bag is empty — add a piece first.");
        return;
      }
      window.alert("Demo only: connect Stripe, Paymob, or your checkout flow to go live.");
    });
  }
})();
