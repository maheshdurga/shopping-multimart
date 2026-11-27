/**
 * PRODEX - Premium Search Interface & Real-Time Filter (Section 4)
 * Features instant debounced search across titles, categories & descriptions,
 * recent search history, suggestion pills, keyboard navigation,
 * and creative empty state.
 */

const SearchEngine = {
  overlay: null,
  input: null,
  resultsContainer: null,
  clearBtn: null,
  recentSearches: [],
  debounceTimer: null,
  selectedIndex: -1,

  // Suggestion tags
  suggestedTerms: [
    "Headphones",
    "Ceramic",
    "Glow Lamp",
    "Split Keyboard",
    "Desk Pad",
    "Watch",
    "Matcha"
  ],

  init() {
    this.overlay = document.getElementById("search-overlay");
    this.input = document.getElementById("search-main-input");
    this.resultsContainer = document.getElementById("search-live-results");
    this.clearBtn = document.getElementById("search-input-clear");

    this.loadRecentSearches();
    this.setupListeners();
    this.renderSuggestionsAndRecent();
  },

  loadRecentSearches() {
    try {
      const stored = localStorage.getItem("prodex_recent_searches");
      this.recentSearches = stored ? JSON.parse(stored) : ["Wireless Headphones", "Ceramic Pour-Over", "Desk Lamp"];
    } catch (e) {
      this.recentSearches = ["Wireless Headphones", "Ceramic Pour-Over", "Desk Lamp"];
    }
  },

  saveRecentSearch(term) {
    if (!term || term.trim().length < 2) return;
    const clean = term.trim();
    this.recentSearches = [clean, ...this.recentSearches.filter(s => s.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    try {
      localStorage.setItem("prodex_recent_searches", JSON.stringify(this.recentSearches));
    } catch (e) {}
    this.renderSuggestionsAndRecent();
  },

  clearRecentSearches() {
    this.recentSearches = [];
    localStorage.removeItem("prodex_recent_searches");
    this.renderSuggestionsAndRecent();
  },

  renderSuggestionsAndRecent() {
    const recentBox = document.getElementById("search-recent-box");
    const suggestionsBox = document.getElementById("search-suggestions-box");

    if (recentBox) {
      if (this.recentSearches.length === 0) {
        recentBox.innerHTML = `<span class="empty-recent-hint">No recent searches yet</span>`;
      } else {
        recentBox.innerHTML = `
          <div class="search-section-header">
            <span>Recent Searches</span>
            <button class="clear-history-btn" onclick="SearchEngine.clearRecentSearches()">Clear All</button>
          </div>
          <div class="search-tag-cloud">
            ${this.recentSearches.map(term => `
              <button class="search-pill-tag" onclick="SearchEngine.applyQuery('${term.replace(/'/g, "\\'")}')">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                ${term}
              </button>
            `).join("")}
          </div>
        `;
      }
    }

    if (suggestionsBox) {
      suggestionsBox.innerHTML = `
        <div class="search-section-header">
          <span>Trending Discoveries</span>
        </div>
        <div class="search-tag-cloud">
          ${this.suggestedTerms.map(tag => `
            <button class="search-pill-tag trend" onclick="SearchEngine.applyQuery('${tag}')">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
              ${tag}
            </button>
          `).join("")}
        </div>
      `;
    }
  },

  applyQuery(text) {
    if (!this.input) return;
    this.input.value = text;
    this.handleInput(text);
    if (this.clearBtn) this.clearBtn.style.display = "flex";
  },

  handleInput(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    const suggestionsArea = document.getElementById("search-pre-query-area");

    if (this.clearBtn) {
      this.clearBtn.style.display = query.length > 0 ? "flex" : "none";
    }

    if (query.length === 0) {
      if (suggestionsArea) suggestionsArea.style.display = "block";
      if (this.resultsContainer) this.resultsContainer.innerHTML = "";
      return;
    }

    if (suggestionsArea) suggestionsArea.style.display = "none";

    // Debounced search for smooth performance
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.performSearch(query);
    }, 120);
  },

  performSearch(query) {
    if (typeof PRODUCTS === "undefined" || !this.resultsContainer) return;

    const matches = PRODUCTS.filter(p => {
      return p.name.toLowerCase().includes(query) ||
             p.category.toLowerCase().includes(query) ||
             p.shortDesc.toLowerCase().includes(query) ||
             (p.badge && p.badge.toLowerCase().includes(query));
    });

    this.selectedIndex = -1;

    if (matches.length === 0) {
      this.resultsContainer.innerHTML = `
        <div class="search-empty-state">
          <div class="empty-icon-wrap">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9FA0FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
          </div>
          <h3>No matching artifacts found</h3>
          <p>We couldn't find anything matching "<strong>${this.escapeHTML(query)}</strong>". Try checking for typos or searching for general categories like "Acoustics" or "Ceramics".</p>
          <div class="empty-quick-links">
            <button class="search-pill-tag" onclick="SearchEngine.applyQuery('Acoustics')">Explore Acoustics</button>
            <button class="search-pill-tag" onclick="SearchEngine.applyQuery('Living')">Explore Living</button>
            <button class="search-pill-tag" onclick="SearchEngine.applyQuery('Ceramics')">Explore Ceramics</button>
          </div>
        </div>
      `;
      return;
    }

    this.resultsContainer.innerHTML = `
      <div class="search-results-summary">
        Found <strong>${matches.length}</strong> crafted ${matches.length === 1 ? "piece" : "pieces"}
      </div>
      <div class="search-results-grid">
        ${matches.map((p, idx) => `
          <div class="search-result-card" data-result-index="${idx}" onclick="window.location.href='product.html?id=${p.id}'">
            <div class="search-result-img">
              <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
            </div>
            <div class="search-result-meta">
              <span class="search-result-cat">${p.category}</span>
              <h4 class="search-result-title">${this.highlightMatch(p.name, query)}</h4>
              <div class="search-result-price-row">
                <span class="search-result-price">$${p.price}</span>
                ${p.originalPrice ? `<span class="search-result-orig">$${p.originalPrice}</span>` : ""}
                ${p.discount ? `<span class="search-result-badge">-${p.discount}%</span>` : ""}
              </div>
            </div>
            <button class="search-result-view-btn" onclick="event.stopPropagation(); window.location.href='product.html?id=${p.id}'">
              View
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        `).join("")}
      </div>
    `;
  },

  highlightMatch(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.replace(regex, `<mark class="search-highlight">$1</mark>`);
  },

  escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  },

  openSearch() {
    if (!this.overlay) return;
    this.overlay.classList.add("active");
    document.body.classList.add("search-open");
    setTimeout(() => {
      if (this.input) {
        this.input.focus();
        this.input.select();
      }
    }, 150);
  },

  closeSearch() {
    if (!this.overlay) return;
    this.overlay.classList.remove("active");
    document.body.classList.remove("search-open");
  },

  setupListeners() {
    // Header search triggers
    document.querySelectorAll(".search-trigger-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        this.openSearch();
      });
    });

    // Close buttons
    const closeBtn = document.getElementById("search-overlay-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeSearch());
    }

    if (this.overlay) {
      this.overlay.addEventListener("click", (e) => {
        if (e.target === this.overlay) {
          this.closeSearch();
        }
      });
    }

    // Input typing listener
    if (this.input) {
      this.input.addEventListener("input", (e) => {
        this.handleInput(e.target.value);
      });

      // Keyboard navigation
      this.input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          this.closeSearch();
        } else if (e.key === "Enter") {
          const val = this.input.value.trim();
          if (val) {
            this.saveRecentSearch(val);
            // If items found and one is highlighted, go there
            const items = this.resultsContainer ? this.resultsContainer.querySelectorAll(".search-result-card") : [];
            if (items.length > 0) {
              const target = this.selectedIndex >= 0 && this.selectedIndex < items.length ? items[this.selectedIndex] : items[0];
              target.click();
            }
          }
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          this.navigateResults(1);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          this.navigateResults(-1);
        }
      });
    }

    // Clear button
    if (this.clearBtn) {
      this.clearBtn.addEventListener("click", () => {
        if (this.input) {
          this.input.value = "";
          this.handleInput("");
          this.input.focus();
        }
      });
    }

    // Global shortcut Ctrl+K / Cmd+K to open search
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        this.openSearch();
      }
    });
  },

  navigateResults(dir) {
    if (!this.resultsContainer) return;
    const cards = this.resultsContainer.querySelectorAll(".search-result-card");
    if (cards.length === 0) return;

    cards.forEach(c => c.classList.remove("keyboard-selected"));
    this.selectedIndex += dir;

    if (this.selectedIndex >= cards.length) this.selectedIndex = 0;
    if (this.selectedIndex < 0) this.selectedIndex = cards.length - 1;

    const current = cards[this.selectedIndex];
    if (current) {
      current.classList.add("keyboard-selected");
      current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }
};

/**
 * Banner Search Pill & Coupon Finder (Reference Image 2)
 */
const BannerSearch = {
  catSelect: null,
  input: null,
  clearBtn: null,
  submitBtn: null,
  dropdown: null,
  couponsGroup: null,
  couponsList: null,
  productsGroup: null,
  productsList: null,
  emptyState: null,
  debounceTimer: null,

  availableCoupons: [
    { code: "MINT10", desc: "10% OFF Storewide on all orders", discount: 10, type: "percent" },
    { code: "FREESHIP", desc: "Free Express Carbon-Neutral Shipping", discount: 15, type: "shipping" },
    { code: "PRODEX25", desc: "$25 OFF On orders above $150", discount: 25, type: "fixed" }
  ],

  init() {
    this.catSelect = document.getElementById("banner-cat-select");
    this.input = document.getElementById("banner-search-input");
    this.clearBtn = document.getElementById("banner-search-clear-btn");
    this.submitBtn = document.getElementById("banner-search-submit-btn");
    this.dropdown = document.getElementById("banner-search-dropdown");
    this.couponsGroup = document.getElementById("banner-search-coupons-group");
    this.couponsList = document.getElementById("banner-dropdown-coupons-list");
    this.productsGroup = document.getElementById("banner-search-products-group");
    this.productsList = document.getElementById("banner-dropdown-products-list");
    this.emptyState = document.getElementById("banner-search-empty-state");

    if (!this.input || !this.submitBtn) return;

    this.bindEvents();
  },

  bindEvents() {
    // Input typing listener
    this.input.addEventListener("input", () => {
      const q = this.input.value.trim();
      if (this.clearBtn) this.clearBtn.style.display = q ? "flex" : "none";

      clearTimeout(this.debounceTimer);
      if (!q && (!this.catSelect || !this.catSelect.value)) {
        this.closeDropdown();
        return;
      }

      this.debounceTimer = setTimeout(() => {
        this.performLiveSearch(q, this.catSelect ? this.catSelect.value : "");
      }, 150);
    });

    // Category change listener
    if (this.catSelect) {
      this.catSelect.addEventListener("change", () => {
        const q = this.input.value.trim();
        if (q || this.catSelect.value) {
          this.performLiveSearch(q, this.catSelect.value);
        } else {
          this.closeDropdown();
        }
      });
    }

    // Clear button
    if (this.clearBtn) {
      this.clearBtn.addEventListener("click", () => {
        this.input.value = "";
        this.clearBtn.style.display = "none";
        this.input.focus();
        this.closeDropdown();
      });
    }

    // Submit button
    this.submitBtn.addEventListener("click", (e) => {
      e.preventDefault();
      this.executeSearch();
    });

    // Enter key handling inside input
    this.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        this.executeSearch();
      } else if (e.key === "Escape") {
        this.closeDropdown();
      }
    });

    // Quick coupon chips click
    document.querySelectorAll(".banner-coupon-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const code = chip.dataset.code;
        if (!code) return;
        this.input.value = code;
        if (this.clearBtn) this.clearBtn.style.display = "flex";
        this.applyCouponDirectly(code);
      });
    });

    // Close on click outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#banner-search-capsule-box") && !e.target.closest("#banner-search-dropdown")) {
        this.closeDropdown();
      }
    });
  },

  performLiveSearch(query, category) {
    if (!this.dropdown) return;
    const qLower = (query || "").toLowerCase();

    // Match coupons
    let matchedCoupons = [];
    if (qLower.length > 0) {
      matchedCoupons = this.availableCoupons.filter(c =>
        c.code.toLowerCase().includes(qLower) ||
        c.desc.toLowerCase().includes(qLower) ||
        "coupon discount promo deal offer voucher".includes(qLower)
      );
    }

    // Match products
    let matchedProducts = [];
    if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
      matchedProducts = PRODUCTS.filter(p => {
        const catMatch = !category || p.categorySlug === category;
        const qMatch = !qLower ||
          p.title.toLowerCase().includes(qLower) ||
          p.description.toLowerCase().includes(qLower) ||
          p.category.toLowerCase().includes(qLower);
        return catMatch && qMatch;
      }).slice(0, 5);
    }

    const hasCoupons = matchedCoupons.length > 0;
    const hasProducts = matchedProducts.length > 0;

    if (!hasCoupons && !hasProducts) {
      if (this.couponsGroup) this.couponsGroup.style.display = "none";
      if (this.productsGroup) this.productsGroup.style.display = "none";
      if (this.emptyState) this.emptyState.style.display = "block";
      this.dropdown.style.display = "block";
      return;
    }

    if (this.emptyState) this.emptyState.style.display = "none";

    // Render coupons
    if (this.couponsGroup && this.couponsList) {
      if (hasCoupons) {
        this.couponsGroup.style.display = "block";
        this.couponsList.innerHTML = matchedCoupons.map(c => `
          <div class="banner-dropdown-coupon-item">
            <div class="coupon-item-info">
              <span class="coupon-item-code">${c.code}</span>
              <span class="coupon-item-desc">${c.desc}</span>
            </div>
            <button type="button" class="coupon-item-apply-btn" onclick="BannerSearch.applyCouponDirectly('${c.code}')">Apply &amp; Copy</button>
          </div>
        `).join("");
      } else {
        this.couponsGroup.style.display = "none";
      }
    }

    // Render products
    if (this.productsGroup && this.productsList) {
      if (hasProducts) {
        this.productsGroup.style.display = "block";
        this.productsList.innerHTML = matchedProducts.map(p => `
          <a href="product.html?id=${p.id}" class="banner-dropdown-product-item">
            <img src="${p.images[0]}" alt="${p.title}" class="banner-dropdown-product-img">
            <div class="banner-dropdown-product-meta">
              <div class="banner-dropdown-product-title">${p.title}</div>
              <div class="banner-dropdown-product-cat">${p.category}</div>
            </div>
            <div class="banner-dropdown-product-price">$${p.price.toFixed(2)}</div>
          </a>
        `).join("");
      } else {
        this.productsGroup.style.display = "none";
      }
    }

    this.dropdown.style.display = "block";
  },

  applyCouponDirectly(code) {
    if (!code) return;
    try {
      navigator.clipboard.writeText(code);
    } catch (e) {}

    if (window.CartState && typeof window.CartState.applyCoupon === "function") {
      window.CartState.applyCoupon(code);
    } else {
      localStorage.setItem("prodex_applied_coupon", code);
    }

    if (typeof showToast === "function") {
      showToast(`🎉 Coupon ${code} copied to clipboard & applied to your cart!`, "success");
    }

    this.closeDropdown();
  },

  executeSearch() {
    const q = (this.input.value || "").trim();
    const cat = this.catSelect ? this.catSelect.value : "";

    // Check if q directly matches an available coupon
    const couponMatch = this.availableCoupons.find(c => c.code.toLowerCase() === q.toLowerCase());
    if (couponMatch) {
      this.applyCouponDirectly(couponMatch.code);
      return;
    }

    // Navigate to shop.html with query parameters
    const params = new URLSearchParams();
    if (cat) params.set("category", cat);
    if (q) params.set("q", q);

    const queryString = params.toString();
    const targetUrl = queryString ? `shop.html?${queryString}` : "shop.html";
    window.location.href = targetUrl;
  },

  closeDropdown() {
    if (this.dropdown) this.dropdown.style.display = "none";
  }
};

window.executeBannerSearch = function() {
  BannerSearch.executeSearch();
};
window.BannerSearch = BannerSearch;

/**
 * MultiMart Header Search Controller (Matching Reference Image)
 */
const HeaderSearch = {
  form: null,
  input: null,
  clearBtn: null,
  submitBtn: null,
  dropdown: null,
  debounceTimer: null,

  availableCoupons: [
    { code: "MINT10", desc: "10% OFF Storewide on all orders", discount: 10, type: "percent" },
    { code: "FREESHIP", desc: "Free Express Carbon-Neutral Shipping", discount: 15, type: "shipping" },
    { code: "PRODEX25", desc: "$25 OFF On orders above $150", discount: 25, type: "fixed" }
  ],

  init() {
    this.form = document.getElementById("header-search-form");
    this.input = document.getElementById("header-search-input");
    this.clearBtn = document.getElementById("header-search-clear");
    this.submitBtn = document.getElementById("header-search-submit");
    this.dropdown = document.getElementById("header-search-dropdown");

    if (!this.input) return;
    this.bindEvents();
  },

  bindEvents() {
    this.input.addEventListener("input", () => {
      const q = this.input.value.trim();
      if (this.clearBtn) this.clearBtn.style.display = q ? "flex" : "none";

      clearTimeout(this.debounceTimer);
      if (!q) {
        this.closeDropdown();
        return;
      }
      this.debounceTimer = setTimeout(() => {
        this.performLiveSearch(q);
      }, 120);
    });

    if (this.clearBtn) {
      this.clearBtn.addEventListener("click", () => {
        this.input.value = "";
        this.clearBtn.style.display = "none";
        this.input.focus();
        this.closeDropdown();
      });
    }

    if (this.submitBtn) {
      this.submitBtn.addEventListener("click", (e) => {
        e.preventDefault();
        this.executeSearch();
      });
    }

    this.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        this.executeSearch();
      } else if (e.key === "Escape") {
        this.closeDropdown();
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#header-search-form") && !e.target.closest("#header-search-dropdown")) {
        this.closeDropdown();
      }
    });
  },

  performLiveSearch(query) {
    if (!this.dropdown) return;
    const qLower = (query || "").toLowerCase();

    // Match coupons
    const matchedCoupons = this.availableCoupons.filter(c =>
      c.code.toLowerCase().includes(qLower) ||
      c.desc.toLowerCase().includes(qLower) ||
      "coupon discount promo deal voucher".includes(qLower)
    );

    // Match products
    let matchedProducts = [];
    if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
      matchedProducts = PRODUCTS.filter(p => {
        const name = (p.name || p.title || "").toLowerCase();
        const cat = (p.category || "").toLowerCase();
        const desc = (p.shortDesc || p.description || "").toLowerCase();
        return name.includes(qLower) || cat.includes(qLower) || desc.includes(qLower);
      }).slice(0, 4);
    }

    if (matchedCoupons.length === 0 && matchedProducts.length === 0) {
      this.dropdown.innerHTML = `
        <div style="padding: 12px 8px; text-align: center; color: #64748B; font-size: 0.88rem;">
          No direct matches found for "<strong>${this.escapeHTML(query)}</strong>"
          <div style="margin-top: 6px;">
            <a href="shop.html?q=${encodeURIComponent(query)}" style="color: #F86B0F; font-weight: 600; text-decoration: none;">Search all products in Shop &rarr;</a>
          </div>
        </div>
      `;
      this.dropdown.style.display = "block";
      return;
    }

    let html = "";
    if (matchedCoupons.length > 0) {
      html += `
        <div style="margin-bottom: 10px;">
          <div style="font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #78AC4D; margin-bottom: 6px;">Available Coupons</div>
          ${matchedCoupons.map(c => `
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 6px 10px; background: #F6F4E8; border-radius: 6px; margin-bottom: 6px;">
              <div>
                <span style="font-family: monospace; font-weight: 700; color: #1E293B; background: #E5EEE4; padding: 2px 6px; border-radius: 4px; font-size: 0.8rem;">${c.code}</span>
                <span style="font-size: 0.78rem; color: #64748B; margin-left: 8px;">${c.desc}</span>
              </div>
              <button type="button" onclick="HeaderSearch.applyCouponDirectly('${c.code}')" style="border: none; background: #78AC4D; color: #fff; font-size: 0.75rem; font-weight: 600; padding: 4px 10px; border-radius: 4px; cursor: pointer;">Apply</button>
            </div>
          `).join("")}
        </div>
      `;
    }

    if (matchedProducts.length > 0) {
      html += `
        <div>
          <div style="font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #64748B; margin-bottom: 6px;">Matching Products</div>
          ${matchedProducts.map(p => {
            const img = p.images && p.images[0] ? p.images[0] : "assets/images/placeholder.jpg";
            const title = p.name || p.title;
            return `
              <a href="product.html?id=${p.id}" style="display: flex; align-items: center; gap: 10px; padding: 6px 8px; border-radius: 6px; text-decoration: none; color: inherit; transition: background 0.15s ease;" onmouseover="this.style.background='#F8FAFC'" onmouseout="this.style.background='transparent'">
                <img src="${img}" alt="${title}" style="width: 38px; height: 38px; object-fit: cover; border-radius: 6px; background: #F1F5F9; flex-shrink: 0;">
                <div style="flex: 1; min-width: 0;">
                  <div style="font-size: 0.85rem; font-weight: 600; color: #1E293B; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${title}</div>
                  <div style="font-size: 0.75rem; color: #64748B;">${p.category}</div>
                </div>
                <div style="font-size: 0.85rem; font-weight: 700; color: #F86B0F;">$${p.price}</div>
              </a>
            `;
          }).join("")}
        </div>
      `;
    }

    this.dropdown.innerHTML = html;
    this.dropdown.style.display = "block";
  },

  applyCouponDirectly(code) {
    if (!code) return;
    try {
      navigator.clipboard.writeText(code);
    } catch (e) {}
    if (window.CartState && typeof window.CartState.applyCoupon === "function") {
      window.CartState.applyCoupon(code);
    } else {
      localStorage.setItem("prodex_applied_coupon", code);
    }
    if (typeof showToast === "function") {
      showToast(`🎉 Coupon ${code} copied & applied to your order!`, "success");
    }
    this.closeDropdown();
  },

  executeSearch() {
    const q = (this.input.value || "").trim();
    if (!q) {
      window.location.href = "shop.html";
      return;
    }
    const couponMatch = this.availableCoupons.find(c => c.code.toLowerCase() === q.toLowerCase());
    if (couponMatch) {
      this.applyCouponDirectly(couponMatch.code);
      return;
    }
    window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
  },

  closeDropdown() {
    if (this.dropdown) this.dropdown.style.display = "none";
  },

  escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }
};

window.HeaderSearch = HeaderSearch;
window.executeHeaderSearch = function() {
  HeaderSearch.executeSearch();
};

document.addEventListener("DOMContentLoaded", () => {
  SearchEngine.init();
  BannerSearch.init();
  HeaderSearch.init();
});
