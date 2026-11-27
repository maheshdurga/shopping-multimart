/**
 * PRODEX - Wishlist System
 * Persists user favorites in localStorage, updates header badges,
 * and handles animated heart toggles.
 */

const Wishlist = {
  items: [], // Array of product IDs

  init() {
    this.loadFromStorage();
    this.updateBadges();
    this.syncHeartButtons();
    this.setupListeners();
  },

  loadFromStorage() {
    try {
      const stored = localStorage.getItem("prodex_wishlist");
      this.items = stored ? JSON.parse(stored) : [];
    } catch (e) {
      this.items = [];
    }
  },

  saveToStorage() {
    try {
      localStorage.setItem("prodex_wishlist", JSON.stringify(this.items));
    } catch (e) {
      console.warn("Wishlist save error", e);
    }
    this.updateBadges();
    this.syncHeartButtons();
  },

  toggle(productId, buttonElement = null) {
    const index = this.items.indexOf(productId);
    let added = false;

    if (index > -1) {
      this.items.splice(index, 1);
      added = false;
    } else {
      this.items.push(productId);
      added = true;
    }

    this.saveToStorage();

    // Trigger visual feedback
    if (buttonElement) {
      buttonElement.classList.toggle("active", added);
      buttonElement.classList.add("heart-pulse");
      setTimeout(() => buttonElement.classList.remove("heart-pulse"), 400);
    }

    const prod = typeof PRODUCTS !== "undefined" ? PRODUCTS.find(p => p.id === productId) : null;
    const name = prod ? prod.name : "Product";

    if (typeof showToast === "function") {
      showToast(added ? `Added "${name}" to Wishlist!` : `Removed "${name}" from Wishlist.`);
    }

    if (typeof renderWishlistPage === "function") {
      renderWishlistPage();
    }

    return added;
  },

  has(productId) {
    return this.items.includes(productId);
  },

  updateBadges() {
    const count = this.items.length;
    const badges = document.querySelectorAll(".wishlist-badge");
    badges.forEach(badge => {
      badge.textContent = count;
      if (count > 0) {
        badge.classList.add("has-items");
      } else {
        badge.classList.remove("has-items");
      }
    });
  },

  syncHeartButtons() {
    document.querySelectorAll("[data-wishlist-id]").forEach(btn => {
      const id = btn.getAttribute("data-wishlist-id");
      if (this.has(id)) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  },

  setupListeners() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-wishlist-id]");
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute("data-wishlist-id");
        this.toggle(id, btn);
      }
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  Wishlist.init();
});
