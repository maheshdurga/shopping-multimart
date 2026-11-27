/**
 * PRODEX - Cart Management & Checkout System
 * Handles localStorage persistence, quantity updates, coupon calculation,
 * slide-out drawer rendering, and checkout celebration.
 */

const Cart = {
  items: [],
  appliedCoupon: null,

  // Available promotional discount coupons
  availableCoupons: {
    "MINT10": { code: "MINT10", discountPercent: 10, label: "10% Off Cart" },
    "VIBE15": { code: "VIBE15", discountPercent: 15, label: "15% Off Cart" },
    "LUCKY20": { code: "LUCKY20", discountPercent: 20, label: "20% Off Cart" },
    "PRODEX25": { code: "PRODEX25", discountPercent: 25, label: "25% Off VIP" },
    "WELCOME5": { code: "WELCOME5", discountPercent: 5, label: "5% Welcome Discount" },
    "FREESHIP": { code: "FREESHIP", freeShipping: true, label: "Free Express Shipping" }
  },

  init() {
    this.loadFromStorage();
    this.updateBadges();
    this.renderDrawer();
    this.setupListeners();
  },

  loadFromStorage() {
    try {
      const stored = localStorage.getItem("prodex_cart");
      this.items = stored ? JSON.parse(stored) : [];
      const coupon = localStorage.getItem("prodex_coupon");
      if (coupon && this.availableCoupons[coupon]) {
        this.appliedCoupon = this.availableCoupons[coupon];
      }
    } catch (e) {
      this.items = [];
    }
  },

  saveToStorage() {
    try {
      localStorage.setItem("prodex_cart", JSON.stringify(this.items));
      if (this.appliedCoupon) {
        localStorage.setItem("prodex_coupon", this.appliedCoupon.code);
      } else {
        localStorage.removeItem("prodex_coupon");
      }
    } catch (e) {
      console.warn("Storage save error", e);
    }
    this.updateBadges();
  },

  addItem(productId, quantity = 1, selectedColor = null) {
    const product = typeof PRODUCTS !== "undefined" ? PRODUCTS.find(p => p.id === productId) : null;
    if (!product) return;

    const existingIndex = this.items.findIndex(
      item => item.id === productId && (!selectedColor || item.color === selectedColor)
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0],
        category: product.category,
        quantity: quantity,
        color: selectedColor || (product.colors && product.colors[0]) || null
      });
    }

    this.saveToStorage();
    this.renderDrawer();
  },

  updateQuantity(index, newQty) {
    if (index >= 0 && index < this.items.length) {
      if (newQty <= 0) {
        this.removeItem(index);
      } else {
        this.items[index].quantity = newQty;
        this.saveToStorage();
        this.renderDrawer();
        if (typeof renderCartPage === "function") renderCartPage();
      }
    }
  },

  removeItem(index) {
    if (index >= 0 && index < this.items.length) {
      const removed = this.items.splice(index, 1)[0];
      this.saveToStorage();
      this.renderDrawer();
      if (typeof renderCartPage === "function") renderCartPage();
      if (typeof showToast === "function") {
        showToast(`Removed "${removed.name}" from your cart.`);
      }
    }
  },

  clearCart() {
    this.items = [];
    this.saveToStorage();
    this.renderDrawer();
    if (typeof renderCartPage === "function") renderCartPage();
  },

  applyCoupon(code) {
    const clean = code.trim().toUpperCase();
    if (this.availableCoupons[clean]) {
      this.appliedCoupon = this.availableCoupons[clean];
      this.saveToStorage();
      this.renderDrawer();
      if (typeof renderCartPage === "function") renderCartPage();
      return { success: true, message: `Coupon "${clean}" applied! (${this.appliedCoupon.label})` };
    } else {
      return { success: false, message: "Invalid or expired coupon code." };
    }
  },

  removeCoupon() {
    this.appliedCoupon = null;
    this.saveToStorage();
    this.renderDrawer();
    if (typeof renderCartPage === "function") renderCartPage();
  },

  getTotals() {
    const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let discount = 0;
    let shipping = subtotal > 100 || subtotal === 0 ? 0 : 15;

    if (this.appliedCoupon) {
      if (this.appliedCoupon.discountPercent) {
        discount = Math.round((subtotal * this.appliedCoupon.discountPercent) / 100);
      }
      if (this.appliedCoupon.freeShipping) {
        shipping = 0;
      }
    }

    const estimatedTax = subtotal > 0 ? Math.round((subtotal - discount) * 0.08) : 0;
    const total = Math.max(0, subtotal - discount + shipping + estimatedTax);

    return {
      subtotal,
      discount,
      shipping,
      estimatedTax,
      total,
      itemCount: this.items.reduce((cnt, item) => cnt + item.quantity, 0)
    };
  },

  updateBadges() {
    const totals = this.getTotals();
    const badges = document.querySelectorAll(".cart-badge");
    badges.forEach(badge => {
      badge.textContent = totals.itemCount;
      if (totals.itemCount > 0) {
        badge.classList.add("has-items");
      } else {
        badge.classList.remove("has-items");
      }
    });
  },

  renderDrawer() {
    const drawerContainer = document.getElementById("cart-drawer-items");
    const subtotalEl = document.getElementById("drawer-subtotal");
    const totalEl = document.getElementById("drawer-total");
    const discountEl = document.getElementById("drawer-discount");
    const discountRow = document.getElementById("drawer-discount-row");
    const emptyState = document.getElementById("cart-drawer-empty");
    const drawerFooter = document.getElementById("cart-drawer-footer");

    if (!drawerContainer) return;

    const totals = this.getTotals();

    if (this.items.length === 0) {
      drawerContainer.innerHTML = "";
      if (emptyState) emptyState.style.display = "flex";
      if (drawerFooter) drawerFooter.style.display = "none";
      return;
    }

    if (emptyState) emptyState.style.display = "none";
    if (drawerFooter) drawerFooter.style.display = "block";

    drawerContainer.innerHTML = this.items.map((item, idx) => `
      <div class="cart-item-card" data-index="${idx}">
        <div class="cart-item-img-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <h4 class="cart-item-title">${item.name}</h4>
            <button class="cart-item-remove-btn" onclick="Cart.removeItem(${idx})" aria-label="Remove item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div class="cart-item-meta">
            <span class="cart-item-price">$${item.price}</span>
            ${item.originalPrice ? `<span class="cart-item-orig">$${item.originalPrice}</span>` : ""}
          </div>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button class="qty-btn minus" onclick="Cart.updateQuantity(${idx}, ${item.quantity - 1})" aria-label="Decrease quantity">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn plus" onclick="Cart.updateQuantity(${idx}, ${item.quantity + 1})" aria-label="Increase quantity">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
            <span class="cart-item-line-total">$${item.price * item.quantity}</span>
          </div>
        </div>
      </div>
    `).join("");

    if (subtotalEl) subtotalEl.textContent = `$${totals.subtotal}`;
    if (totalEl) totalEl.textContent = `$${totals.total}`;

    if (discountRow && discountEl) {
      if (totals.discount > 0) {
        discountRow.style.display = "flex";
        discountEl.textContent = `-$${totals.discount} (${this.appliedCoupon.label})`;
      } else {
        discountRow.style.display = "none";
      }
    }
  },

  openDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (drawer && backdrop) {
      this.renderDrawer();
      drawer.classList.add("active");
      backdrop.classList.add("active");
      document.body.classList.add("drawer-open");
    }
  },

  closeDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (drawer && backdrop) {
      drawer.classList.remove("active");
      backdrop.classList.remove("active");
      document.body.classList.remove("drawer-open");
    }
  },

  setupListeners() {
    // Open drawer triggers
    document.querySelectorAll(".cart-drawer-trigger").forEach(el => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        this.openDrawer();
      });
    });

    // Close buttons
    const closeBtn = document.getElementById("cart-drawer-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeDrawer());
    }

    const backdrop = document.getElementById("cart-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", () => this.closeDrawer());
    }

    // ESC to close
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeDrawer();
      }
    });

    // Drawer coupon apply button
    const couponInput = document.getElementById("drawer-coupon-input");
    const couponApplyBtn = document.getElementById("drawer-coupon-btn");
    if (couponInput && couponApplyBtn) {
      couponApplyBtn.addEventListener("click", () => {
        const res = this.applyCoupon(couponInput.value);
        if (typeof showToast === "function") {
          showToast(res.message);
        }
      });
    }
  }
};

// Initialize Cart on DOM load
document.addEventListener("DOMContentLoaded", () => {
  Cart.init();
});
