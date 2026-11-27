/**
 * New Product Popup Modal (js/popup.js)
 * Edit POPUP_CONFIG below to update the featured product without touching HTML.
 */
(function () {
  const POPUP_CONFIG = {
    image: "assets/new-product.jpg",
    fallbackImage: "assets/images/products/p2_1.jpg",
    name: "Orbital Sphere Ambient Lamp",
    description: "Hand-blown frosted glass glow lamp on a sculptural stone base.",
    price: "$115",
    oldPrice: "$145",
    link: "/products/new-product"
  };

  const SESSION_KEY = "multimart_new_product_popup_shown";
  const DELAY_AFTER_INTRO_MS = 1500;
  const DELAY_NO_INTRO_MS = 2000;

  // Do not show again if already shown in this browser session
  try {
    if (sessionStorage.getItem(SESSION_KEY) === "1") return;
  } catch (_) {}

  // Preload product image early so the popup never opens blank
  const preloader = new Image();
  preloader.src = POPUP_CONFIG.image;

  function buildPopupDOM() {
    const backdrop = document.createElement("div");
    backdrop.id = "np-popup-backdrop";
    backdrop.className = "np-popup-backdrop";

    const oldPriceHTML = POPUP_CONFIG.oldPrice
      ? `<span class="np-popup-old-price">${POPUP_CONFIG.oldPrice}</span>`
      : "";

    backdrop.innerHTML = `
      <div class="np-popup-card" role="dialog" aria-modal="true" aria-labelledby="np-popup-title" tabindex="-1">
        <button type="button" class="np-popup-close" id="np-popup-close" aria-label="Close popup">&times;</button>
        <div class="np-popup-media">
          <span class="np-popup-badge">NEW</span>
          <img class="np-popup-img" src="${POPUP_CONFIG.image}" alt="${POPUP_CONFIG.name}">
        </div>
        <div class="np-popup-body">
          <h2 class="np-popup-title" id="np-popup-title">${POPUP_CONFIG.name}</h2>
          <p class="np-popup-desc">${POPUP_CONFIG.description}</p>
          <div class="np-popup-pricing">
            <span class="np-popup-price">${POPUP_CONFIG.price}</span>
            ${oldPriceHTML}
          </div>
          <a href="${POPUP_CONFIG.link}" class="np-popup-cta" id="np-popup-cta">Shop Now</a>
          <button type="button" class="np-popup-later" id="np-popup-later">Maybe later</button>
        </div>
      </div>
    `;

    const imgEl = backdrop.querySelector(".np-popup-img");
    if (imgEl && POPUP_CONFIG.fallbackImage) {
      imgEl.addEventListener("error", function onErr() {
        imgEl.removeEventListener("error", onErr);
        imgEl.src = POPUP_CONFIG.fallbackImage;
      });
    }

    document.body.appendChild(backdrop);
    return backdrop;
  }

  function initPopupController() {
    let isOpen = false;
    let previousFocus = null;
    let backdrop = null;

    function getFocusableElements(container) {
      return Array.from(
        container.querySelectorAll(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
    }

    function onKeyDown(e) {
      if (!isOpen || !backdrop) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closePopup();
        return;
      }

      if (e.key === "Tab") {
        const card = backdrop.querySelector(".np-popup-card");
        const focusables = getFocusableElements(card);
        if (!focusables.length) {
          e.preventDefault();
          card.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || document.activeElement === card) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    function openPopup() {
      if (isOpen) return;
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") return;
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch (_) {}

      previousFocus = document.activeElement;
      backdrop = buildPopupDOM();
      const card = backdrop.querySelector(".np-popup-card");
      const closeBtn = backdrop.querySelector("#np-popup-close");
      const laterBtn = backdrop.querySelector("#np-popup-later");

      isOpen = true;
      document.documentElement.classList.add("popup-open");

      // Trigger open state on next frame so CSS transitions run
      requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
        if (closeBtn) closeBtn.focus();
        else card.focus();
      });

      if (closeBtn) closeBtn.addEventListener("click", closePopup);
      if (laterBtn) laterBtn.addEventListener("click", closePopup);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closePopup();
      });
      document.addEventListener("keydown", onKeyDown);
    }

    function closePopup() {
      if (!isOpen || !backdrop) return;
      isOpen = false;
      document.documentElement.classList.remove("popup-open");
      document.removeEventListener("keydown", onKeyDown);

      backdrop.classList.remove("is-open");
      const toRemove = backdrop;
      backdrop = null;

      const reduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      setTimeout(
        () => {
          if (toRemove.parentNode) toRemove.remove();
          if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
          }
        },
        reduced ? 0 : 350
      );
    }

    // Timing logic:
    // - If intro is currently active, wait for intro-active removal then +1.5s
    // - If intro is skipped or already seen, wait +2s after page load
    const introActive = document.documentElement.classList.contains("intro-active");

    if (introActive) {
      const observer = new MutationObserver(() => {
        if (!document.documentElement.classList.contains("intro-active")) {
          observer.disconnect();
          setTimeout(openPopup, DELAY_AFTER_INTRO_MS);
        }
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"]
      });
    } else {
      const scheduleAfterLoad = () => setTimeout(openPopup, DELAY_NO_INTRO_MS);
      if (document.readyState === "complete") {
        scheduleAfterLoad();
      } else {
        window.addEventListener("load", scheduleAfterLoad, { once: true });
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPopupController);
  } else {
    initPopupController();
  }
})();
