/**
 * Website Intro Animation Controller (js/intro.js)
 * Sequence:
 * 1. Full-screen black overlay + scroll lock + hidden header logo
 * 2. Play assets/logo-intro.mp4.mp4 (muted, playsinline, autoplay)
 * 3. Crossfade to assets/logo.png.png at exact same size & position
 * 4. Animate logo.png to header logo getBoundingClientRect() + fade black backdrop
 * 5. Remove overlay, reveal header logo, unlock scroll, fade in header & hero
 */
(function () {
  const SESSION_KEY = "prodex_intro_played";
  const FAILSAFE_MS = 8000;
  const CROSSFADE_MS = 350;
  const FLY_MS = 1000;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function cleanupAndRevealImmediately() {
    const overlay = document.getElementById("intro-overlay");
    if (overlay) {
      overlay.classList.add("is-hidden");
      overlay.remove();
    }
    document.documentElement.classList.remove("intro-active");
    document.documentElement.classList.add("intro-reveal");
  }

  // Skip completely if reduced motion or already played this session
  if (prefersReducedMotion || sessionStorage.getItem(SESSION_KEY) === "1") {
    document.addEventListener("DOMContentLoaded", cleanupAndRevealImmediately);
    return;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("intro-overlay");
    const video = document.getElementById("intro-video");
    const logoImg = document.getElementById("intro-logo-img");
    const skipBtn = document.getElementById("intro-skip-btn");
    const headerLogo = document.querySelector(".brand-logo-img");

    if (!overlay || !video || !logoImg || !headerLogo) {
      cleanupAndRevealImmediately();
      return;
    }

    let step3Started = false;
    let finished = false;
    let failsafeTimer = null;

    // Mark session as played once intro begins
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }

    function finishIntro() {
      if (finished) return;
      finished = true;
      clearTimeout(failsafeTimer);

      document.documentElement.classList.remove("intro-active");
      document.documentElement.classList.add("intro-reveal");

      overlay.classList.add("is-hidden");
      setTimeout(() => {
        if (overlay.parentNode) overlay.remove();
      }, 50);
    }

    function runStep4FlyToHeader() {
      if (finished) return;

      const startRect = logoImg.getBoundingClientRect();
      const targetRect = headerLogo.getBoundingClientRect();

      if (!startRect.width || !targetRect.width) {
        finishIntro();
        return;
      }

      const startCenterX = startRect.left + startRect.width / 2;
      const startCenterY = startRect.top + startRect.height / 2;
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const targetCenterY = targetRect.top + targetRect.height / 2;

      const dx = targetCenterX - startCenterX;
      const dy = targetCenterY - startCenterY;
      const scale = Math.min(
        targetRect.width / startRect.width,
        targetRect.height / startRect.height
      );

      overlay.classList.add("is-finishing", "is-fading-bg");
      logoImg.classList.add("is-flying");

      // Trigger transform on next frame so transition applies cleanly
      requestAnimationFrame(() => {
        logoImg.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
      });

      setTimeout(finishIntro, FLY_MS);
    }

    function triggerStep3Crossfade() {
      if (step3Started || finished) return;
      step3Started = true;
      clearTimeout(failsafeTimer);

      try {
        video.pause();
      } catch (_) {}

      // Step 3: Crossfade from video to static logo.png at exact same size/position
      logoImg.classList.add("is-visible");
      video.classList.add("is-faded");

      setTimeout(runStep4FlyToHeader, CROSSFADE_MS);
    }

    // Skip button handler
    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        clearTimeout(failsafeTimer);
        if (!step3Started) {
          step3Started = true;
          try {
            video.pause();
          } catch (_) {}
          logoImg.classList.add("is-visible");
          video.classList.add("is-faded");
          runStep4FlyToHeader();
        } else {
          finishIntro();
        }
      });
    }

    // Video events
    video.addEventListener("ended", triggerStep3Crossfade, { once: true });
    video.addEventListener("error", triggerStep3Crossfade, { once: true });

    // Failsafe: skip straight to step 3 if video hasn't finished after 8s
    failsafeTimer = setTimeout(triggerStep3Crossfade, FAILSAFE_MS);

    // Attempt autoplay (muted + playsinline)
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Browser blocked autoplay or media failed -> skip to step 3
        triggerStep3Crossfade();
      });
    }
  });
})();
