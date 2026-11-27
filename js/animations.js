/**
 * PRODEX / MultiMart - Creative Motion & Micro-Interactions Engine
 * Features:
 * 1. Clean Navigation & Button Interaction
 * 2. 3D Product Packaging & Flying Box Add-to-Cart animation (Section 9)
 * 3. 3D Card Tilt on Mouse Move
 * 4. Hero Mouse Parallax
 * 5. Scroll-triggered IntersectionObserver reveals
 */

const MotionEngine = {
  init() {
    this.cleanUpResidualTransitionState();
    this.initRocketButtons();
    this.initAddToCartRocketLaunch();
    this.initCardTilt();
    this.initHeroParallax();
    this.initScrollReveal();
    this.initFooterCounters();
  },

  cleanUpResidualTransitionState() {
    try {
      sessionStorage.removeItem("prodex_page_transition");
      const existingStage = document.getElementById("cinematic-transition-stage");
      if (existingStage) existingStage.remove();
    } catch (e) {}
  },

  /* ==========================================================================
     CLEAN NAVIGATION & BUTTON INTERACTION
     ========================================================================== */
  initRocketButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-rocket");
      if (!btn) return;

      const href = btn.getAttribute("href") || btn.getAttribute("data-target");
      const isFormSubmit = btn.getAttribute("type") === "submit";

      if (isFormSubmit && !href) return;

      if (href && href.startsWith("#")) {
        e.preventDefault();
        const targetEl = document.querySelector(href);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      } else if (href && !href.startsWith("javascript:")) {
        // Normal direct navigation without delays or overlays
        window.location.href = href;
      }
    });
  },

  /* ==========================================================================
     ADD TO CART - PAPER ROCKET & ROTATING ITEM CART LAUNCH ANIMATION
     ========================================================================== */
  initAddToCartRocketLaunch() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-add-cart");
      if (!btn || btn.classList.contains("rocket-launching")) return;

      e.preventDefault();
      e.stopPropagation();

      const productId = btn.getAttribute("data-product-id");
      if (!productId) return;

      const heroSection = btn.closest("#studio-hero");
      let sourceImg = null;
      if (heroSection) {
        sourceImg = heroSection.querySelector(".product-slide.active img") || heroSection.querySelector("#hero-product-img");
      } else {
        const card = btn.closest(".product-card") || btn.closest(".quick-view-modal") || document;
        sourceImg = card.querySelector(".product-primary-img") || card.querySelector(".gallery-main-img") || card.querySelector("img");
      }

      this.executeRocketLaunchSequence(btn, sourceImg, productId);
    });
  },

  executeRocketLaunchSequence(button, sourceImg, productId) {
    button.classList.add("rocket-launching");
    const originalText = button.innerHTML;

    // Inside button: Paper rocket appears inside the button
    button.innerHTML = `
      <span class="btn-inside-rocket">
        <svg class="btn-micro-rocket-svg" viewBox="0 0 64 64" fill="none">
          <path d="M32 6 L44 38 L32 30 L20 38 Z" fill="#FFFFFF" stroke="#9FA0FF" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M20 38 L10 46 L20 44 Z" fill="#E5EEE4" stroke="#9FA0FF" stroke-width="2"/>
          <path d="M44 38 L54 46 L44 44 Z" fill="#C0E1D2" stroke="#9FA0FF" stroke-width="2"/>
          <path d="M32 6 L32 30" stroke="#DC9B9B" stroke-width="2"/>
          <path class="carrier-thruster-flame" d="M29 34 Q32 48 32 48 Q32 48 35 34 Z" fill="#FF8C3B"/>
        </svg>
      </span>
      <span>Adding...</span>
    `;

    // Coordinates of origin and destination
    const btnRect = button.getBoundingClientRect();
    const imgRect = sourceImg ? sourceImg.getBoundingClientRect() : btnRect;
    const startX = imgRect.width > 0 && imgRect.height > 0 ? (imgRect.left + imgRect.width / 2) : (btnRect.left + btnRect.width / 2);
    const startY = imgRect.width > 0 && imgRect.height > 0 ? (imgRect.top + imgRect.height / 2) : (btnRect.top + btnRect.height / 2);

    const cartIcon = document.querySelector(".header-cart-btn") || document.querySelector(".cart-badge");
    const cartRect = cartIcon ? cartIcon.getBoundingClientRect() : { left: window.innerWidth - 60, top: 20, width: 32, height: 32 };
    const targetX = cartRect.left + (cartRect.width / 2);
    const targetY = cartRect.top + (cartRect.height / 2);

    // Get product title & image source
    const prod = typeof PRODUCTS !== "undefined" ? PRODUCTS.find(p => p.id === productId) : null;
    const prodTitle = prod ? (prod.title || prod.name) : "Selected Piece";
    const prodImgSrc = sourceImg && sourceImg.src ? sourceImg.src : (prod && prod.images ? prod.images[0] : "assets/images/products/p1_1.jpg");

    // Create fixed animation stage overlay
    const stage = document.createElement("div");
    stage.className = "rocket-cart-stage";
    document.body.appendChild(stage);

    // Carrier unit containing the rotating item and the origami paper rocket
    const carrier = document.createElement("div");
    carrier.className = "rocket-carrier-unit";
    carrier.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(1)`;

    carrier.innerHTML = `
      <div class="rotating-item-badge">
        <img src="${prodImgSrc}" class="rotating-item-img" alt="${prodTitle}">
        <div class="item-halo-glow"></div>
      </div>
      <div class="flying-paper-rocket-body">
        <svg class="carrier-rocket-svg" viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="50" rx="8" ry="4" fill="rgba(255, 140, 59, 0.4)"/>
          <path class="carrier-thruster-flame" d="M28 36 Q32 56 32 56 Q32 56 36 36 Z" fill="#FF8C3B"/>
          <path d="M29.5 36 Q32 48 32 48 Q32 48 34.5 36 Z" fill="#FFDE7D"/>
          <polygon points="12,44 24,36 24,20" fill="#E5EEE4" stroke="#9FA0FF" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="52,44 40,36 40,20" fill="#C0E1D2" stroke="#9FA0FF" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="32,6 42,36 32,28 22,36" fill="#FFFFFF" stroke="#9FA0FF" stroke-width="2.4" stroke-linejoin="round"/>
          <polygon points="32,6 42,36 32,28" fill="rgba(159, 160, 255, 0.22)"/>
          <line x1="32" y1="6" x2="32" y2="28" stroke="#DC9B9B" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
    `;
    stage.appendChild(carrier);

    // Flight physics - Quadratic Bézier curve (Smooth & cinematic pace)
    const flightDuration = 1450; // ms (relaxed, clearly visible trajectory)
    const startTime = performance.now();
    const deltaX = targetX - startX;
    const deltaY = targetY - startY;
    const arcHeight = Math.max(130, Math.abs(deltaX) * 0.35);
    const cpX = (startX + targetX) / 2 + (deltaX > 0 ? -30 : 30);
    const cpY = Math.min(startY, targetY) - arcHeight;

    let lastParticleTime = 0;

    // Smooth cubic easing: gentle launch -> soaring mid-flight -> graceful landing
    const easeCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const bezier = (p0, p1, p2, t) => (1 - t) * (1 - t) * p0 + 2 * (1 - t) * t * p1 + t * t * p2;

    const animateStep = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / flightDuration);
      const eased = easeCubic(progress);

      const curX = bezier(startX, cpX, targetX, eased);
      const curY = bezier(startY, cpY, targetY, eased);

      // Tangent angle so rocket points in flight direction
      const dX = 2 * (1 - eased) * (cpX - startX) + 2 * eased * (targetX - cpX);
      const dY = 2 * (1 - eased) * (cpY - startY) + 2 * eased * (targetY - cpY);
      const tangentAngle = Math.atan2(dY, dX) * (180 / Math.PI) + 90;

      // Scale down gradually as it enters the cart bag
      const currentScale = 1 - (progress * 0.72);

      // Rotate the item continuously throughout flight (3 graceful 360° spins)
      const itemRotation = progress * 1080;

      carrier.style.transform = `translate3d(${curX}px, ${curY}px, 0) scale(${currentScale})`;

      const rocketEl = carrier.querySelector(".flying-paper-rocket-body");
      if (rocketEl) rocketEl.style.transform = `rotate(${tangentAngle}deg)`;

      const rotatingBadge = carrier.querySelector(".rotating-item-badge");
      if (rotatingBadge) rotatingBadge.style.transform = `rotate(${itemRotation}deg)`;

      // Drop sparkling trail particles behind rocket
      if (now - lastParticleTime > 42 && progress < 0.94) {
        lastParticleTime = now;
        this.createRocketTrailParticle(stage, curX, curY);
      }

      if (progress < 1) {
        requestAnimationFrame(animateStep);
      } else {
        // Destination arrived! Item enters ADD cart wallet
        if (stage.parentNode) stage.remove();

        // Cart icon / wallet bounces
        if (cartIcon) {
          cartIcon.classList.add("cart-wallet-bounce");
          setTimeout(() => cartIcon.classList.remove("cart-wallet-bounce"), 650);
        }

        // Particle sparkle burst around cart wallet
        this.createCartWalletBurst(targetX, targetY);

        // Update cart data & counter
        if (typeof Cart !== "undefined") {
          let qtyToAdd = 1;
          if (typeof quickViewQty !== "undefined" && button.closest("#quick-view-modal")) {
            qtyToAdd = quickViewQty;
          } else if (button.id === "pdp-add-cart-btn") {
            const pdpQtyEl = document.getElementById("pdp-qty-val");
            if (pdpQtyEl) qtyToAdd = parseInt(pdpQtyEl.textContent, 10) || 1;
          }
          Cart.addItem(productId, qtyToAdd);
        }

        // Button success state
        button.classList.remove("rocket-launching");
        button.classList.add("rocket-added-success");
        button.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Added!</span>
        `;

        if (typeof showToast === "function") {
          showToast(`🚀 "${prodTitle}" flew into your bag!`, "success");
        }

        setTimeout(() => {
          button.classList.remove("rocket-added-success");
          button.innerHTML = originalText;
        }, 1600);
      }
    };

    requestAnimationFrame(animateStep);
  },

  createRocketTrailParticle(stage, x, y) {
    const p = document.createElement("span");
    const colors = ["#C0E1D2", "#9FA0FF", "#DC9B9B", "#F6F4E8", "#FFA834"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 5 + 4;
    p.style.cssText = `
      position: fixed;
      left: ${x + (Math.random() * 12 - 6)}px;
      top: ${y + (Math.random() * 12 - 6)}px;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: ${color};
      box-shadow: 0 0 6px ${color};
      pointer-events: none;
      z-index: 10005;
      animation: fadeTrailSpark 0.65s ease-out forwards;
    `;
    stage.appendChild(p);
    setTimeout(() => { if (p.parentNode) p.remove(); }, 650);
  },

  createCartWalletBurst(x, y) {
    const burstStage = document.createElement("div");
    burstStage.style.cssText = `position: fixed; left: ${x}px; top: ${y}px; width: 0; height: 0; pointer-events: none; z-index: 10006;`;
    document.body.appendChild(burstStage);

    const colors = ["#C0E1D2", "#9FA0FF", "#FFA834", "#DC9B9B", "#FFFFFF"];
    for (let i = 0; i < 10; i++) {
      const spark = document.createElement("span");
      const angle = (i / 10) * Math.PI * 2 + (Math.random() * 0.3);
      const dist = Math.random() * 28 + 16;
      const endX = Math.cos(angle) * dist;
      const endY = Math.sin(angle) * dist;
      const c = colors[i % colors.length];

      spark.style.cssText = `
        position: absolute;
        left: 0;
        top: 0;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: ${c};
        box-shadow: 0 0 8px ${c};
        transform: translate(0, 0) scale(1);
        transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease;
        opacity: 1;
      `;
      burstStage.appendChild(spark);

      requestAnimationFrame(() => {
        spark.style.transform = `translate(${endX}px, ${endY}px) scale(0)`;
        spark.style.opacity = "0";
      });
    }

    setTimeout(() => { if (burstStage.parentNode) burstStage.remove(); }, 600);
  },

  /* ==========================================================================
     3D CARD TILT ON MOUSE HOVER
     ========================================================================== */
  initCardTilt() {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cards = document.querySelectorAll(".product-card, .tilt-card");
    cards.forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  },

  /* ==========================================================================
     HERO MOUSE PARALLAX
     ========================================================================== */
  initHeroParallax() {
    const heroSection = document.querySelector(".hero-section");
    const floatingElements = document.querySelectorAll(".parallax-float");
    if (!heroSection || floatingElements.length === 0) return;

    let ticking = false;

    heroSection.addEventListener("mousemove", (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const rect = heroSection.getBoundingClientRect();
          const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
          const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

          floatingElements.forEach(el => {
            const speed = parseFloat(el.getAttribute("data-speed") || "15");
            const moveX = mouseX * speed * 2;
            const moveY = mouseY * speed * 2;
            el.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    });

    heroSection.addEventListener("mouseleave", () => {
      floatingElements.forEach(el => {
        el.style.transform = "";
      });
    });
  },

  /* ==========================================================================
     INTERSECTION OBSERVER SCROLL REVEALS
     ========================================================================== */
  initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal-on-scroll, .reveal-fade, .reveal-up");
    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
  },

  /* ==========================================================================
     FOOTER STATS COUNT-UP ANIMATION
     Animates statistics (12,450+, 8,320+, 98,000+) using requestAnimationFrame
     with smooth cubic-bezier easing when scrolled into view.
     ========================================================================== */
  initFooterCounters() {
    const statElements = document.querySelectorAll(".count-up-stat, .stat-number");
    if (!statElements.length) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animateCounter = (el) => {
      const rawTarget = el.getAttribute("data-target");
      const target = rawTarget ? parseInt(rawTarget, 10) : parseInt(el.textContent.replace(/\D/g, ""), 10);
      if (isNaN(target) || target <= 0) return;

      const suffix = el.getAttribute("data-suffix") || "+";
      const duration = 2000; // 2 seconds smooth duration
      const startTime = performance.now();

      if (prefersReduced) {
        el.textContent = target.toLocaleString("en-US") + suffix;
        return;
      }

      el.textContent = "0" + suffix;

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease-out cubic: smooth deceleration towards final value
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(easeProgress * target);

        el.textContent = currentVal.toLocaleString("en-US") + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = target.toLocaleString("en-US") + suffix;
        }
      };

      requestAnimationFrame(updateCount);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.2,
        rootMargin: "0px 0px -20px 0px"
      });

      statElements.forEach(el => observer.observe(el));
    } else {
      statElements.forEach(el => animateCounter(el));
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  MotionEngine.init();
});
