/**
 * PRODEX - Master Application Controller
 * Handles Header Sticky Behavior, Mobile Drawer,
 * Advantage / Promotional Banner Slider (Reference Image 3),
 * Quick View Product Modal, and Toast Notification System.
 */

// Global Toast Notification Helper
function showToast(message, duration = 3200) {
  let toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.className = "toast-container";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  toast.className = "toast-item";
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-indicator"></span>
      <span class="toast-text">${message}</span>
    </div>
    <button class="toast-close-btn" aria-label="Close notification">&times;</button>
  `;

  toastContainer.appendChild(toast);

  // Trigger entrance
  requestAnimationFrame(() => toast.classList.add("visible"));

  const closeToast = () => {
    toast.classList.remove("visible");
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 350);
  };

  toast.querySelector(".toast-close-btn").addEventListener("click", closeToast);

  setTimeout(closeToast, duration);
}

// Global Buy Now Direct Handler
window.buyNowDirectly = function(productId) {
  if (typeof Cart !== "undefined" && typeof Cart.addItem === "function") {
    Cart.addItem(productId, 1);
  }
  window.location.href = "cart.html";
};

// Generate HTML for standard Product Card (Matching User Reference Image)
function createProductCardHTML(p) {
  const isWishlisted = typeof Wishlist !== "undefined" && Wishlist.has(p.id);
  const numPart = parseInt((p.id || "1").replace(/\D/g, '') || "1", 10);
  const originalPrice = p.originalPrice || (p.discount ? Math.round(p.price / (1 - p.discount / 100)) : Math.round(p.price * 1.15));
  const discountPercent = p.discount || Math.max(3, Math.round(((originalPrice - p.price) / originalPrice) * 100));
  const badgeText = p.badge || (discountPercent ? `Extra ${discountPercent}% Off` : "Special Deal");
  const ordersCount = 82000 + (numPart * 86);

  return `
    <div class="product-card tilt-card" data-product-id="${p.id}" data-category="${p.categorySlug}">
      <!-- Top Bar: Pill Badge (Left) & Sleek Heart Wishlist (Right) -->
      <div class="product-card-top-bar">
        <span class="product-card-pill-badge">${badgeText}</span>
        <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" data-wishlist-id="${p.id}" type="button" aria-label="Save ${p.name} to Wishlist" title="Save to Wishlist">
          <svg class="heart-icon" width="22" height="22" viewBox="0 0 24 24" fill="${isWishlisted ? '#EF4444' : 'none'}" stroke="${isWishlisted ? '#EF4444' : '#191C38'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <!-- Product Visual Showcase with Circular Brand Badge -->
      <div class="product-card-visual">
        <a href="product.html?id=${p.id}" class="product-img-link" aria-label="${p.name}">
          <img class="product-primary-img" src="${p.images[0]}" alt="${p.name}" loading="lazy">
          ${p.images[1] ? `<img class="product-secondary-img" src="${p.images[1]}" alt="${p.name} alternate angle" loading="lazy">` : ""}
        </a>
        <div class="product-brand-bubble" title="MultiMart Verified">
          <span>MultiMart</span>
        </div>
      </div>

      <!-- Card Details Section -->
      <div class="product-card-details">
        <h3 class="product-card-name">
          <a href="product.html?id=${p.id}" title="${p.name}">${p.name}</a>
        </h3>

        <!-- Pricing Row: Bold Orange Price, Original Strikethrough, Discount Pill -->
        <div class="product-card-pricing-row">
          <span class="price-current">$${p.price}</span>
          ${originalPrice ? `<span class="price-original">$${originalPrice}</span>` : ""}
          ${discountPercent ? `<span class="price-discount-pill">- ${discountPercent}%</span>` : ""}
        </div>

        <!-- Metadata Row: Domain, Ticket Orders Count, Date -->
        <div class="product-card-meta-row">
          <div class="meta-item meta-domain">
            <svg class="meta-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <span>www.multimart.com</span>
          </div>
          <div class="meta-item meta-orders">
            <svg class="meta-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
              <path d="M13 5v2"></path>
              <path d="M13 17v2"></path>
              <path d="M13 11v2"></path>
            </svg>
            <span>${ordersCount}</span>
          </div>
          <div class="meta-item meta-date">
            <svg class="meta-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>30 Sep, 2025</span>
          </div>
        </div>

        <!-- Dual Action Pill Buttons matching Reference Image -->
        <div class="product-card-actions-row">
          <!-- Left: ADD TO CARD (Dark Navy) -->
          <button class="btn-add-cart btn-card-navy" data-product-id="${p.id}" type="button" aria-label="Add ${p.name} to card">
            <span class="btn-cart-text">ADD TO CARD</span>
            <svg class="btn-card-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="2"></rect>
              <line x1="2" y1="10" x2="22" y2="10"></line>
            </svg>
          </button>

          <!-- Right: BUY NOW (Vivid Radiant Orange) -->
          <button class="btn-buy-now btn-card-orange" data-product-id="${p.id}" type="button" onclick="window.buyNowDirectly('${p.id}')" aria-label="Buy ${p.name} now">
            <span>BUY NOW</span>
            <svg class="btn-arrow-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Generate HTML for Trending Essentials Card (Matching User's Reference Image)
// Features: Slanted two-tone header, circle price bubble, center overlapping circular image showcase,
// 4 variant color dots, and dark navy pill ADD TO CART button.
function createTrendingCardHTML(p, index = 0) {
  const themes = ["amber", "teal", "rose", "indigo"];
  const theme = themes[index % themes.length];
  const shortDesc = p.shortDesc || "Designed for daily balance and purposeful performance.";

  return `
    <div class="trending-card card-theme-${theme} tilt-card" data-product-id="${p.id}" data-category="${p.categorySlug}">
      <!-- Slanted Two-Tone Header -->
      <div class="trending-card-top">
        <div class="trending-card-info">
          <h3 class="trending-card-title">
            <a href="product.html?id=${p.id}" title="${p.name}">${p.name}</a>
          </h3>
          <p class="trending-card-desc">${shortDesc}</p>
        </div>
        <div class="trending-price-bubble" title="Price: $${p.price}">
          <span class="trending-price-val">$${p.price}</span>
        </div>
      </div>

      <!-- Center Overlapping Circular Product Showcase -->
      <div class="trending-card-center">
        <a href="product.html?id=${p.id}" class="trending-circle-showcase" aria-label="${p.name}">
          <img src="${p.images[0]}" alt="${p.name}" class="trending-circle-img" loading="lazy">
        </a>
      </div>

      <!-- Bottom White Bar: 4 Palette Variant Dots & Dark Pill ADD TO CART Button -->
      <div class="trending-card-bottom">
        <div class="trending-card-dots" aria-hidden="true" title="Color Variants">
          <span class="trending-dot dot-active"></span>
          <span class="trending-dot"></span>
          <span class="trending-dot"></span>
          <span class="trending-dot"></span>
        </div>

        <button class="btn-trending-cart btn-add-cart" data-product-id="${p.id}" type="button" aria-label="Add ${p.name} to cart">
          <span>ADD TO CART</span>
        </button>
      </div>
    </div>
  `;
}
window.createTrendingCardHTML = createTrendingCardHTML;

/**
 * Generates clean minimalist white-framed product card HTML
 * matching the user reference image for "New Studio Additions".
 */
function createStudioAdditionCardHTML(p) {
  const isWishlisted = typeof Wishlist !== "undefined" && Wishlist.has(p.id);
  const formattedPrice = Number(p.price || 0).toLocaleString();
  const descText = p.shortDesc || p.description || "";

  return `
    <div class="studio-card tilt-card" data-product-id="${p.id}" data-category="${p.categorySlug}">
      <div class="studio-card-media">
        <a href="product.html?id=${p.id}" class="studio-card-img-link" aria-label="${p.name}">
          <img class="studio-card-img" src="${p.images[0]}" alt="${p.name}" loading="lazy">
        </a>
        <button class="studio-wishlist-btn ${isWishlisted ? 'active' : ''}" data-wishlist-id="${p.id}" type="button" aria-label="Save ${p.name} to Wishlist" title="Save to Wishlist">
          <svg class="heart-icon" width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? '#EF4444' : 'none'}" stroke="${isWishlisted ? '#EF4444' : '#ffffff'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div class="studio-card-body">
        <h3 class="studio-card-title">
          <a href="product.html?id=${p.id}" title="${p.name}">${p.name}</a>
        </h3>
        <p class="studio-card-desc">${descText}</p>
        <div class="studio-card-footer">
          <span class="studio-card-price">$ ${formattedPrice}</span>
          <button class="studio-add-btn btn-add-cart" data-product-id="${p.id}" type="button" aria-label="Add ${p.name} to cart">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span>ADD TO CART</span>
          </button>
        </div>
      </div>
    </div>
  `;
}
window.createStudioAdditionCardHTML = createStudioAdditionCardHTML;

/* ==========================================================================
   ADVANTAGES BANNER SLIDER (Section 7 - Reference Image 3)
   ========================================================================== */
const AdvantagesSlider = {
  container: null,
  track: null,
  slides: [],
  dots: [],
  currentIndex: 0,
  autoPlayInterval: null,
  intervalTime: 4500,
  isPaused: false,
  touchStartX: 0,
  touchEndX: 0,

  init() {
    this.container = document.querySelector(".advantages-slider-wrapper");
    if (!this.container) return;

    this.track = this.container.querySelector(".advantages-slider-track");
    this.slides = Array.from(this.container.querySelectorAll(".advantage-slide"));
    this.dots = Array.from(this.container.querySelectorAll(".slider-dot"));

    if (this.slides.length <= 1) return;

    this.setupControls();
    this.setupTouch();
    this.startAutoPlay();
    this.goToSlide(0);
  },

  goToSlide(index) {
    if (index < 0) index = this.slides.length - 1;
    if (index >= this.slides.length) index = 0;

    this.currentIndex = index;

    if (this.track) {
      this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    }

    this.slides.forEach((s, i) => s.classList.toggle("active", i === this.currentIndex));
    this.dots.forEach((d, i) => d.classList.toggle("active", i === this.currentIndex));
  },

  nextSlide() {
    this.goToSlide(this.currentIndex + 1);
  },

  prevSlide() {
    this.goToSlide(this.currentIndex - 1);
  },

  startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayInterval = setInterval(() => {
      if (!this.isPaused) {
        this.nextSlide();
      }
    }, this.intervalTime);
  },

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  },

  setupControls() {
    const prevBtn = this.container.querySelector(".slider-arrow.prev");
    const nextBtn = this.container.querySelector(".slider-arrow.next");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        this.prevSlide();
        this.startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        this.nextSlide();
        this.startAutoPlay();
      });
    }

    this.dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        this.goToSlide(idx);
        this.startAutoPlay();
      });
    });

    // Pause on hover
    this.container.addEventListener("mouseenter", () => { this.isPaused = true; });
    this.container.addEventListener("mouseleave", () => { this.isPaused = false; });
  },

  setupTouch() {
    this.container.addEventListener("touchstart", (e) => {
      this.touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.container.addEventListener("touchend", (e) => {
      this.touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    }, { passive: true });
  },

  handleSwipe() {
    const deltaX = this.touchEndX - this.touchStartX;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
      this.startAutoPlay();
    }
  }
};

/* ==========================================================================
   TWO-COLUMN HERO SLIDERS (Left 70% Horizontal + Right 30% Vertical)
   Specifications:
   - Left Slider: Horizontal right-to-left transition, autoplay 5s,
     pause on hover, touch swipe support, 3 bottom-left clickable dots,
     keyboard arrow navigation (Left/Right), prefers-reduced-motion check.
   - Right Slider: Vertical top-to-bottom transition, autoplay 4s (offset),
     pause on hover, prefers-reduced-motion check.
   ========================================================================== */
const TwoColumnHeroSliders = {
  // LEFT BANNER SLIDER (Horizontal Right-to-Left)
  left: {
    container: null,
    slides: [],
    dots: [],
    currentIndex: 0,
    autoPlayTimer: null,
    intervalTime: 5000,
    isPaused: false,
    touchStartX: 0,
    touchStartY: 0,

    init() {
      this.container = document.getElementById("hero-left-slider");
      if (!this.container) return;

      this.slides = Array.from(this.container.querySelectorAll(".hero-left-slide"));
      this.dots = Array.from(this.container.querySelectorAll(".hero-dot"));

      if (!this.slides.length) return;

      this.setupDots();
      this.setupTouch();
      this.setupHover();
      this.setupKeyboard();

      const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced) {
        this.startAutoPlay();
      }
    },

    goToSlide(targetIndex) {
      if (targetIndex === this.currentIndex || targetIndex < 0 || targetIndex >= this.slides.length) return;
      
      const prevIndex = this.currentIndex;
      const prevSlide = this.slides[prevIndex];
      const nextSlide = this.slides[targetIndex];

      // Reset any leftover transition classes
      this.slides.forEach(s => s.classList.remove("prev-slide"));

      // Mark current slide as prev (exits to left)
      prevSlide.classList.remove("active");
      prevSlide.classList.add("prev-slide");

      // Mark target slide as active (enters from right)
      nextSlide.classList.add("active");

      // Update dots
      this.dots.forEach((dot, idx) => {
        const isActive = idx === targetIndex;
        dot.classList.toggle("active", isActive);
        dot.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      this.currentIndex = targetIndex;

      // Clean up prev-slide class after transition finishes (900ms)
      setTimeout(() => {
        prevSlide.classList.remove("prev-slide");
      }, 950);
    },

    nextSlide() {
      const nextIdx = (this.currentIndex + 1) % this.slides.length;
      this.goToSlide(nextIdx);
    },

    prevSlide() {
      const prevIdx = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
      this.goToSlide(prevIdx);
    },

    setupDots() {
      this.dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
          this.goToSlide(idx);
          this.restartAutoPlay();
        });
      });
    },

    setupHover() {
      this.container.addEventListener("mouseenter", () => {
        this.isPaused = true;
        clearInterval(this.autoPlayTimer);
      });

      this.container.addEventListener("mouseleave", () => {
        this.isPaused = false;
        this.startAutoPlay();
      });
    },

    setupTouch() {
      this.container.addEventListener("touchstart", (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        this.touchStartX = e.changedTouches[0].screenX;
        this.touchStartY = e.changedTouches[0].screenY;
        this.isPaused = true;
        clearInterval(this.autoPlayTimer);
      }, { passive: true });

      this.container.addEventListener("touchend", (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const endX = e.changedTouches[0].screenX;
        const endY = e.changedTouches[0].screenY;
        const diffX = this.touchStartX - endX;
        const diffY = this.touchStartY - endY;

        // Horizontal swipe detected (more horizontal than vertical and threshold > 35px)
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 35) {
          if (diffX > 0) {
            // Swiped left -> show next slide
            this.nextSlide();
          } else {
            // Swiped right -> show previous slide
            this.prevSlide();
          }
        }

        this.isPaused = false;
        this.restartAutoPlay();
      }, { passive: true });
    },

    setupKeyboard() {
      this.container.setAttribute("tabindex", "0");
      this.container.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          this.nextSlide();
          this.restartAutoPlay();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          this.prevSlide();
          this.restartAutoPlay();
        }
      });
    },

    startAutoPlay() {
      const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || this.isPaused) return;

      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = setInterval(() => {
        this.nextSlide();
      }, this.intervalTime);
    },

    restartAutoPlay() {
      clearInterval(this.autoPlayTimer);
      this.startAutoPlay();
    }
  },

  // RIGHT BANNER SLIDER (Vertical Top-to-Bottom)
  right: {
    container: null,
    slides: [],
    currentIndex: 0,
    autoPlayTimer: null,
    intervalTime: 4000,
    isPaused: false,

    init() {
      this.container = document.getElementById("hero-right-slider");
      if (!this.container) return;

      this.slides = Array.from(this.container.querySelectorAll(".hero-right-slide"));
      if (!this.slides.length) return;

      this.setupHover();

      const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced) {
        // Offset starting time by 1800ms so left and right sliders don't transition simultaneously
        setTimeout(() => {
          this.startAutoPlay();
        }, 1800);
      }
    },

    goToSlide(targetIndex) {
      if (targetIndex === this.currentIndex || targetIndex < 0 || targetIndex >= this.slides.length) return;

      const prevIndex = this.currentIndex;
      const prevSlide = this.slides[prevIndex];
      const nextSlide = this.slides[targetIndex];

      this.slides.forEach(s => s.classList.remove("prev-slide"));

      // Current slide exits downward
      prevSlide.classList.remove("active");
      prevSlide.classList.add("prev-slide");

      // Next slide enters from top
      nextSlide.classList.add("active");

      this.currentIndex = targetIndex;

      setTimeout(() => {
        prevSlide.classList.remove("prev-slide");
      }, 850);
    },

    nextSlide() {
      const nextIdx = (this.currentIndex + 1) % this.slides.length;
      this.goToSlide(nextIdx);
    },

    setupHover() {
      this.container.addEventListener("mouseenter", () => {
        this.isPaused = true;
        clearInterval(this.autoPlayTimer);
      });

      this.container.addEventListener("mouseleave", () => {
        this.isPaused = false;
        this.startAutoPlay();
      });
    },

    startAutoPlay() {
      const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || this.isPaused) return;

      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = setInterval(() => {
        this.nextSlide();
      }, this.intervalTime);
    }
  },

  init() {
    this.left.init();
    this.right.init();
  }
};

// Backwards compatibility alias
const HeroBannerSlider = TwoColumnHeroSliders;

/* ==========================================================================
   QUICK VIEW PRODUCT MODAL (Section 12)
   ========================================================================== */
function openQuickView(productId) {
  if (typeof PRODUCTS === "undefined") return;
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;

  const modal = document.getElementById("quick-view-modal");
  const modalBody = document.getElementById("quick-view-body");
  if (!modal || !modalBody) return;

  const isWishlisted = typeof Wishlist !== "undefined" && Wishlist.has(p.id);

  modalBody.innerHTML = `
    <div class="qv-container">
      <div class="qv-gallery">
        <div class="qv-main-display">
          <img id="qv-main-img" src="${p.images[0]}" alt="${p.name}">
          ${p.badge ? `<span class="product-badge badge-${p.badgeType || 'default'}">${p.badge}</span>` : ""}
        </div>
        <div class="qv-thumbnails">
          ${p.images.map((img, i) => `
            <button class="qv-thumb-btn ${i === 0 ? 'active' : ''}" onclick="switchQuickViewImg('${img}', this)">
              <img src="${img}" alt="${p.name} preview ${i+1}">
            </button>
          `).join("")}
        </div>
      </div>
      <div class="qv-details">
        <span class="qv-category">${p.category}</span>
        <h2 class="qv-title">${p.name}</h2>
        <div class="qv-rating">
          <span class="rating-stars">★★★★★</span>
          <span class="rating-score">${p.rating}</span>
          <span class="rating-count">(${p.reviewsCount} verified reviews)</span>
        </div>
        <div class="qv-pricing">
          <span class="price-current">$${p.price}</span>
          ${p.originalPrice ? `<span class="price-original">$${p.originalPrice}</span>` : ""}
          ${p.discount ? `<span class="qv-discount-tag">Save ${p.discount}%</span>` : ""}
        </div>
        <p class="qv-desc">${p.description}</p>
        <div class="qv-features">
          <h4>Key Highlights</h4>
          <ul>
            ${p.features.slice(0, 3).map(f => `<li>${f}</li>`).join("")}
          </ul>
        </div>
        <div class="qv-actions-row">
          <div class="qv-qty-selector">
            <button class="qty-btn" onclick="updateQuickViewQty(-1)" aria-label="Decrease">&minus;</button>
            <span id="qv-qty-display">1</span>
            <button class="qty-btn" onclick="updateQuickViewQty(1)" aria-label="Increase">&plus;</button>
          </div>
          <button class="btn-rocket btn-qv-add btn-add-cart" data-product-id="${p.id}">
            <span>Add to Cart</span>
            <svg class="btn-arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <button class="qv-wishlist-toggle ${isWishlisted ? 'active' : ''}" data-wishlist-id="${p.id}" aria-label="Wishlist">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div class="qv-link-wrap">
          <a href="product.html?id=${p.id}" class="qv-full-details-link">
            View full specifications & details
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

let quickViewQty = 1;
function updateQuickViewQty(delta) {
  quickViewQty = Math.max(1, Math.min(10, quickViewQty + delta));
  const el = document.getElementById("qv-qty-display");
  if (el) el.textContent = quickViewQty;
}

function switchQuickViewImg(src, button) {
  const mainImg = document.getElementById("qv-main-img");
  if (mainImg) mainImg.src = src;
  document.querySelectorAll(".qv-thumb-btn").forEach(btn => btn.classList.remove("active"));
  if (button) button.classList.add("active");
}

function closeQuickView() {
  const modal = document.getElementById("quick-view-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.classList.remove("modal-open");
    quickViewQty = 1;
  }
}

/* ==========================================================================
   HEADER SCROLL & MOBILE NAVIGATION
   ========================================================================== */
function initHeaderBehavior() {
  const header = document.querySelector(".site-header");
  const scrollProgressBar = document.getElementById("scroll-progress-bar");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Header sticky styling
    if (header) {
      if (scrollY > 30) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    // Scroll progress indicator
    if (scrollProgressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgressBar.style.width = `${progress}%`;
    }
  }, { passive: true });

  // Mobile menu drawer
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-menu-drawer");
  const mobileClose = document.getElementById("mobile-menu-close");
  const mobileBackdrop = document.getElementById("mobile-menu-backdrop");

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () => {
      mobileDrawer.classList.add("active");
      if (mobileBackdrop) mobileBackdrop.classList.add("active");
      document.body.classList.add("mobile-menu-open");
    });

    const closeMobile = () => {
      mobileDrawer.classList.remove("active");
      if (mobileBackdrop) mobileBackdrop.classList.remove("active");
      document.body.classList.remove("mobile-menu-open");
    };

    if (mobileClose) mobileClose.addEventListener("click", closeMobile);
    if (mobileBackdrop) mobileBackdrop.addEventListener("click", closeMobile);
  }
}

/* ==========================================================================
   NEWSLETTER SUBSCRIPTION HANDLER
   ========================================================================== */
function initNewsletter() {
  const form = document.getElementById("newsletter-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input[type='email']");
    if (!input || !input.value || !input.checkValidity()) {
      showToast("Please enter a valid email address.");
      return;
    }

    const email = input.value;
    input.value = "";
    showToast(`✨ Welcome to the MultiMart Circle! Check ${email} for your 15% VIP invite.`);
  });
}

/* ==========================================================================
   HEADER TOP UTILITIES & WALLET MODAL
   ========================================================================== */
function initHeaderUtilities() {
  // 1. Language selector dropdown
  const langSelector = document.getElementById("lang-selector");
  if (langSelector) {
    const trigger = langSelector.querySelector(".lang-trigger-btn");
    const menu = document.getElementById("lang-menu");
    const label = trigger ? trigger.querySelector("span") : null;

    if (trigger && menu) {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = menu.classList.contains("show");
        menu.classList.toggle("show", !isOpen);
        trigger.setAttribute("aria-expanded", !isOpen);
      });

      menu.querySelectorAll(".lang-item").forEach(item => {
        item.addEventListener("click", (e) => {
          e.stopPropagation();
          const lang = item.dataset.lang || item.textContent.slice(0, 3).toUpperCase();
          if (label) label.textContent = lang;
          menu.querySelectorAll(".lang-item").forEach(i => i.classList.remove("active"));
          item.classList.add("active");
          menu.classList.remove("show");
          trigger.setAttribute("aria-expanded", "false");
          if (typeof showToast === "function") {
            showToast(`🌐 Language switched to ${item.textContent.trim()}`);
          }
        });
      });

      document.addEventListener("click", (e) => {
        if (!langSelector.contains(e.target)) {
          menu.classList.remove("show");
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  // 2. Notification Bell Button
  const bellBtn = document.getElementById("header-bell-btn");
  if (bellBtn) {
    bellBtn.addEventListener("click", () => {
      if (typeof showToast === "function") {
        showToast("🔔 2 Notifications: $50 Store Credit Active • 15% OFF VIP Coupon");
      }
    });
  }

  // 3. User Account Button
  const userBtn = document.getElementById("header-user-btn");
  if (userBtn) {
    userBtn.addEventListener("click", () => {
      if (typeof showToast === "function") {
        showToast("👤 Logged in as VIP Member • Tier: Emerald Explorer");
      }
    });
  }

  // 4. Settings Button
  const gearBtn = document.getElementById("header-gear-btn");
  if (gearBtn) {
    gearBtn.addEventListener("click", () => {
      if (typeof showToast === "function") {
        showToast("⚙️ Currency: USD ($) • Delivery: Carbon-Neutral Express");
      }
    });
  }

  // 5. Wallet Modal
  const walletBtn = document.getElementById("header-wallet-btn");
  const walletModal = document.getElementById("wallet-modal");
  const walletClose = document.getElementById("wallet-close-btn");
  const walletBackdrop = document.getElementById("wallet-modal-backdrop");

  const openWallet = () => {
    if (walletModal) {
      walletModal.classList.add("active");
      document.body.classList.add("wallet-modal-open");
    }
  };

  const closeWallet = () => {
    if (walletModal) {
      walletModal.classList.remove("active");
      document.body.classList.remove("wallet-modal-open");
    }
  };

  if (walletBtn) walletBtn.addEventListener("click", openWallet);
  if (walletClose) walletClose.addEventListener("click", closeWallet);
  if (walletBackdrop) walletBackdrop.addEventListener("click", closeWallet);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && walletModal && walletModal.classList.contains("active")) {
      closeWallet();
    }
  });

  // Wallet Coupon Apply buttons
  document.querySelectorAll(".btn-voucher-apply").forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.code;
      if (!code) return;
      try {
        navigator.clipboard.writeText(code);
      } catch (e) {}
      if (window.CartState && typeof window.CartState.applyCoupon === "function") {
        window.CartState.applyCoupon(code);
      } else {
        localStorage.setItem("prodex_applied_coupon", code);
      }
      btn.textContent = "Applied ✓";
      btn.style.background = "#22C55E";
      setTimeout(() => {
        btn.textContent = "Apply";
        btn.style.background = "";
      }, 2500);
      if (typeof showToast === "function") {
        showToast(`🎉 Coupon ${code} applied successfully!`, "success");
      }
    });
  });
}

/* ==========================================================================
   TOP CATEGORIES INTERACTIVE SHOWCASE MANAGER
   Handles clicking category items (Top Deals, Grocery, Fashion, Electronics, etc.),
   animating active states, and dynamically rendering matching products in the grid below.
   ========================================================================== */
const TopCategoriesManager = {
  categories: {
    top_deals: {
      title: "Top Deals Showcase",
      badge: "Exclusive Deals",
      productIds: ["p1", "p2", "p5", "p8", "p11", "p6", "p4", "p13"],
      description: "Handpicked premium artifacts with special seasonal discounts"
    },
    grocery: {
      title: "Gourmet & Kitchen Living",
      badge: "Artisanal Pantry",
      productIds: ["p3", "p9", "p7"],
      description: "Small-batch pour-over brewers, matcha sets, and organic dining vessels"
    },
    fashion: {
      title: "Fashion & Lifestyle Accessories",
      badge: "Curated Style",
      productIds: ["p5", "p8", "p12"],
      description: "Minimalist Swiss timepieces, modular commuter packs, and refined wearables"
    },
    electronics: {
      title: "Acoustics & Studio Tech",
      badge: "Hi-Fi & Desk",
      productIds: ["p1", "p4", "p6", "p10", "p11"],
      description: "Active noise-canceling headphones, split keyboards, and acoustic sound docks"
    },
    beauty: {
      title: "Self-Care & Daily Rituals",
      badge: "Wellness",
      productIds: ["p9", "p3", "p2", "p7"],
      description: "Mindful ceremonial matcha stoneware, calming glow lamps, and organic ceramic vessels"
    },
    home: {
      title: "Home & Interior Sanctuary",
      badge: "Living Spaces",
      productIds: ["p2", "p6", "p7", "p3"],
      description: "Atmospheric ambient lighting, natural walnut acoustics, and sculptural terracotta planters"
    },
    health: {
      title: "Ergonomics & Well-Being",
      badge: "Daily Vitality",
      productIds: ["p4", "p12", "p2"],
      description: "Ortholinear split keyboards, pure merino wool wrist rests, and gentle circadian lighting"
    },
    travel: {
      title: "Travel & Commute Essentials",
      badge: "On The Move",
      productIds: ["p8", "p11", "p5"],
      description: "Weatherproof ballistic rolltop packs, lightweight wireless earbuds, and scratchproof sapphire watches"
    },
    food: {
      title: "Artisanal Dining & Brew Rituals",
      badge: "Specialty",
      productIds: ["p3", "p9"],
      description: "Hand-thrown ceramic pour-over drippers and authentic golden bamboo ceremonial matcha bowls"
    },
    entertainment: {
      title: "Entertainment & Hi-Res Sound",
      badge: "Immersive Audio",
      productIds: ["p1", "p11", "p6", "p4"],
      description: "Flagship studio ANC headphones, spatial audio earbuds, and resonance sound docks"
    },
    sports: {
      title: "Sports & Active Performance",
      badge: "Active Gear",
      productIds: ["p17", "p8", "p11", "p5"],
      description: "Lightweight knit runners, weatherproof active packs, and sweat-resistant wireless audio"
    },
    shoe: {
      title: "Footwear & Studio Runners",
      badge: "Step In Style",
      productIds: ["p17", "p8", "p5"],
      description: "Breathable 3D-knit architectural sneakers and everyday studio footwear"
    },
    jewelry: {
      title: "Jewelry & Minimalist Timepieces",
      badge: "Fine Craft",
      productIds: ["p5", "p13", "p15"],
      description: "Precision Swiss Bauhaus watches, brushed brass accents, and sculptural studio pieces"
    },
    fitness: {
      title: "Fitness & Mindful Recovery",
      badge: "Wellness & Gear",
      productIds: ["p17", "p11", "p12", "p4"],
      description: "Performance knit trainers, IPX7 waterproof workout earbuds, and ergonomic essentials"
    }
  },

  activeCategory: "top_deals",

  init() {
    const section = document.getElementById("top-categories-section");
    if (!section) return;

    const pillButtons = section.querySelectorAll(".category-pill-card");
    const gridContainer = document.getElementById("top-category-products-grid");
    if (!gridContainer || !pillButtons.length) return;

    // Attach click listener to each category pill
    pillButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const catKey = btn.dataset.category;
        if (!catKey || catKey === this.activeCategory) return;
        this.selectCategory(catKey);
      });
    });

    // Render default active category ("top_deals")
    this.renderCategoryProducts(this.activeCategory, false);

    // Bind clicks on the infinite hero category strip items
    const stripItems = document.querySelectorAll(".category-strip-item");
    stripItems.forEach(item => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const catKey = item.getAttribute("data-strip-category");
        if (!catKey) return;

        // Highlight clicked strip items (both primary & duplicate)
        stripItems.forEach(s => s.classList.toggle("is-active", s.getAttribute("data-strip-category") === catKey));

        // Update Top Categories showcase & scroll smoothly to it
        this.selectCategory(catKey);
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  },

  selectCategory(catKey) {
    if (!this.categories[catKey]) return;
    this.activeCategory = catKey;

    // Update active pill button
    const pillButtons = document.querySelectorAll(".category-pill-card");
    pillButtons.forEach(btn => {
      const isActive = btn.dataset.category === catKey;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    // Animate and render products
    this.renderCategoryProducts(catKey, true);
  },

  renderCategoryProducts(catKey, animate = true) {
    const gridContainer = document.getElementById("top-category-products-grid");
    const headingElem = document.getElementById("category-active-title");
    const countElem = document.getElementById("category-item-count");
    if (!gridContainer) return;

    const catData = this.categories[catKey] || this.categories.top_deals;

    // Filter products from global PRODUCTS array
    let matchedProducts = [];
    if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
      matchedProducts = PRODUCTS.filter(p => catData.productIds.includes(p.id));
      if (!matchedProducts.length) {
        matchedProducts = PRODUCTS.slice(0, 4);
      }
    }

    // Update meta texts
    if (headingElem) {
      headingElem.textContent = catData.title;
    }
    if (countElem) {
      countElem.textContent = `${matchedProducts.length} Item${matchedProducts.length === 1 ? '' : 's'} Available`;
    }

    const renderHTML = () => {
      if (typeof createProductCardHTML === "function") {
        gridContainer.innerHTML = matchedProducts.map(p => createProductCardHTML(p)).join("");
      }

      // Re-initialize tilt motion & wishlist hearts
      if (typeof MotionEngine !== "undefined" && typeof MotionEngine.initCardTilt === "function") {
        MotionEngine.initCardTilt();
      }
      if (typeof Wishlist !== "undefined" && typeof Wishlist.syncHeartButtons === "function") {
        Wishlist.syncHeartButtons();
      }
    };

    if (animate) {
      gridContainer.classList.add("fading-out");
      gridContainer.classList.remove("fading-in");
      setTimeout(() => {
        renderHTML();
        gridContainer.classList.remove("fading-out");
        gridContainer.classList.add("fading-in");
      }, 180);
    } else {
      renderHTML();
    }
  }
};

/* ==========================================================================
   TRENDING 3D COVERFLOW CAROUSEL CONTROLLER
   Specifications:
   - 7 products in 3D fan/arc layout
   - Calculates --offset, --abs, --direction for every card
   - Updates active card with is-active, aria-hidden, tabindex
   - Caption cross-fade with upward slide (category + title)
   - Synchronized dot indicators
   - Circular prev/next arrow buttons
   - Clicking side card brings it to center
   - Drag / touch swipe with threshold
   - Keyboard ArrowLeft / ArrowRight
   - Mouse-wheel horizontal navigation
   - Autoplay every 4000ms, paused on hover/focus
   - Seamless endless looping
   ========================================================================== */
const Trending3DCarousel = {
  wrapper: null,
  stage: null,
  items: [],
  dots: [],
  captionEl: null,
  catEl: null,
  titleEl: null,
  prevBtn: null,
  nextBtn: null,
  activeIndex: 0,
  autoPlayTimer: null,
  isPaused: false,
  wheelCooldown: false,

  init() {
    this.wrapper = document.getElementById("trending-carousel");
    this.stage = document.getElementById("trending-carousel-stage");
    if (!this.wrapper || !this.stage) return;

    this.prevBtn = document.getElementById("trending-carousel-prev");
    this.nextBtn = document.getElementById("trending-carousel-next");
    this.captionEl = document.getElementById("trending-carousel-caption");
    this.catEl = document.getElementById("trending-caption-category");
    this.titleEl = document.getElementById("trending-caption-title");
    const dotsContainer = document.getElementById("trending-carousel-dots");

    // Populate the 7 cards if stage is empty
    if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS) && this.stage.children.length === 0) {
      const itemsToDisplay = PRODUCTS.slice(0, 7);
      this.stage.innerHTML = itemsToDisplay.map((p, idx) => {
        const cardHTML = typeof createTrendingCardHTML === "function" 
          ? createTrendingCardHTML(p, idx) 
          : (typeof createProductCardHTML === "function" ? createProductCardHTML(p) : "");
        return `
          <div class="carousel-item" data-index="${idx}" data-category="${p.category || 'Curated'}" data-name="${p.name}" role="group" aria-roledescription="slide" aria-label="${idx + 1} of ${itemsToDisplay.length}: ${p.name}">
            ${cardHTML}
          </div>
        `;
      }).join("");

      // Create dots
      if (dotsContainer) {
        dotsContainer.innerHTML = itemsToDisplay.map((_, idx) => `
          <button class="carousel-nav-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" aria-label="Go to slide ${idx + 1}"></button>
        `).join("");
      }

      // Re-bind motion tilt & wishlist on injected cards
      if (typeof MotionEngine !== "undefined" && typeof MotionEngine.initCardTilt === "function") {
        MotionEngine.initCardTilt();
      }
      if (typeof Wishlist !== "undefined" && typeof Wishlist.syncHeartButtons === "function") {
        Wishlist.syncHeartButtons();
      }
    }

    this.items = Array.from(this.stage.querySelectorAll(".carousel-item"));
    if (dotsContainer) {
      this.dots = Array.from(dotsContainer.querySelectorAll(".carousel-nav-dot"));
    }

    if (!this.items.length) return;

    this.setupControls();
    this.setupDrag();
    this.setupWheel();
    this.setupKeyboard();
    this.updateLayout(false);

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      this.startAutoPlay();
    }
  },

  updateLayout(animateCaption = true) {
    const total = this.items.length;
    if (!total) return;

    this.items.forEach((item, i) => {
      // Shortest circular offset
      let offset = i - this.activeIndex;
      if (offset > Math.floor(total / 2)) {
        offset -= total;
      } else if (offset < -Math.floor(total / 2)) {
        offset += total;
      }

      const abs = Math.abs(offset);
      const direction = offset === 0 ? 0 : (offset > 0 ? 1 : -1);

      item.style.setProperty("--offset", offset);
      item.style.setProperty("--abs", abs);
      item.style.setProperty("--direction", direction);
      item.setAttribute("data-abs", abs);

      const isActive = (i === this.activeIndex);
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-hidden", isActive ? "false" : "true");
      item.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    // Update Dots
    this.dots.forEach((dot, idx) => {
      const isActive = (idx === this.activeIndex);
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    // Update Caption with smooth cross-fade slide
    const activeItem = this.items[this.activeIndex];
    if (activeItem && this.catEl && this.titleEl) {
      const category = activeItem.getAttribute("data-category") || "FEATURED";
      const name = activeItem.getAttribute("data-name") || "";

      if (animateCaption && this.captionEl) {
        this.captionEl.classList.remove("caption-fade-in");
        this.captionEl.classList.add("caption-fade-out");

        setTimeout(() => {
          this.catEl.textContent = category.toUpperCase();
          this.titleEl.textContent = name;
          this.captionEl.classList.remove("caption-fade-out");
          this.captionEl.classList.add("caption-fade-in");
        }, 160);
      } else {
        this.catEl.textContent = category.toUpperCase();
        this.titleEl.textContent = name;
      }
    }
  },

  goToIndex(targetIdx) {
    const total = this.items.length;
    if (!total) return;
    this.activeIndex = (targetIdx % total + total) % total;
    this.updateLayout(true);
  },

  next() {
    this.goToIndex(this.activeIndex + 1);
  },

  prev() {
    this.goToIndex(this.activeIndex - 1);
  },

  setupControls() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener("click", () => {
        this.prev();
        this.restartAutoPlay();
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener("click", () => {
        this.next();
        this.restartAutoPlay();
      });
    }

    // Dots click
    this.dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        this.goToIndex(idx);
        this.restartAutoPlay();
      });
    });

    // Click side card to bring to center
    this.items.forEach((item, idx) => {
      item.addEventListener("click", (e) => {
        if (idx !== this.activeIndex) {
          e.preventDefault();
          e.stopPropagation();
          this.goToIndex(idx);
          this.restartAutoPlay();
        }
      });
    });

    // Pause on hover & focus
    this.wrapper.addEventListener("mouseenter", () => {
      this.isPaused = true;
      clearInterval(this.autoPlayTimer);
    });

    this.wrapper.addEventListener("mouseleave", () => {
      this.isPaused = false;
      this.startAutoPlay();
    });

    this.wrapper.addEventListener("focusin", () => {
      this.isPaused = true;
      clearInterval(this.autoPlayTimer);
    });

    this.wrapper.addEventListener("focusout", () => {
      this.isPaused = false;
      this.startAutoPlay();
    });
  },

  setupDrag() {
    let startX = 0;
    let startY = 0;
    let isPressed = false;

    const onStart = (clientX, clientY) => {
      startX = clientX;
      startY = clientY;
      isPressed = true;
      this.isPaused = true;
      clearInterval(this.autoPlayTimer);
    };

    const onEnd = (clientX, clientY) => {
      if (!isPressed) return;
      isPressed = false;
      const diffX = startX - clientX;
      const diffY = startY - clientY;

      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
        if (diffX > 0) {
          this.next();
        } else {
          this.prev();
        }
      }

      this.isPaused = false;
      this.restartAutoPlay();
    };

    if (window.PointerEvent) {
      this.stage.addEventListener("pointerdown", (e) => {
        onStart(e.clientX, e.clientY);
      });

      this.stage.addEventListener("pointerup", (e) => {
        onEnd(e.clientX, e.clientY);
      });

      this.stage.addEventListener("pointercancel", () => {
        isPressed = false;
      });
    } else {
      this.stage.addEventListener("touchstart", (e) => {
        if (e.changedTouches && e.changedTouches[0]) {
          onStart(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }
      }, { passive: true });

      this.stage.addEventListener("touchend", (e) => {
        if (e.changedTouches && e.changedTouches[0]) {
          onEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }
      }, { passive: true });
    }
  },

  setupWheel() {
    this.stage.addEventListener("wheel", (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
      if (Math.abs(delta) > 25 && !this.wheelCooldown) {
        this.wheelCooldown = true;
        if (delta > 0) {
          this.next();
        } else {
          this.prev();
        }
        this.restartAutoPlay();
        setTimeout(() => { this.wheelCooldown = false; }, 400);
      }
    }, { passive: true });
  },

  setupKeyboard() {
    this.wrapper.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        this.prev();
        this.restartAutoPlay();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        this.next();
        this.restartAutoPlay();
      }
    });
  },

  startAutoPlay() {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || this.isPaused) return;

    clearInterval(this.autoPlayTimer);
    this.autoPlayTimer = setInterval(() => {
      this.next();
    }, 4000);
  },

  restartAutoPlay() {
    clearInterval(this.autoPlayTimer);
    this.startAutoPlay();
  }
};

window.Trending3DCarousel = Trending3DCarousel;

// Master DOM Initialization
document.addEventListener("DOMContentLoaded", () => {
  initHeaderBehavior();
  initHeaderUtilities();
  HeroBannerSlider.init();
  AdvantagesSlider.init();
  initNewsletter();
  TopCategoriesManager.init();
  Trending3DCarousel.init();

  // Quick view modal backdrop close and ESC listener
  const qvModal = document.getElementById("quick-view-modal");
  const qvClose = document.getElementById("quick-view-close");

  if (qvModal) {
    qvModal.addEventListener("click", (e) => {
      if (e.target === qvModal) closeQuickView();
    });
  }
  if (qvClose) {
    qvClose.addEventListener("click", closeQuickView);
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeQuickView();
  });
});
