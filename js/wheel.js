/**
 * PRODEX - Interactive Physics Spin & Win Discount Wheel (Section 6)
 * Real-time canvas rendering using the 5 brand colors,
 * physics-based deceleration easing, celebratory confetti burst,
 * and one-click coupon clipboard copy + auto cart application.
 */

const SpinWheel = {
  canvas: null,
  ctx: null,
  isSpinning: false,
  currentAngle: 0,
  speed: 0,
  friction: 0.985,
  hasSpun: false,

  // 6 Sectors alternating between the strictly allowed 5 colors
  segments: [
    { label: "10% OFF", code: "MINT10", color: "#C0E1D2", text: "#1E2235", prob: 25 },
    { label: "FREE SHIP", code: "FREESHIP", color: "#9FA0FF", text: "#FFFFFF", prob: 20 },
    { label: "15% OFF", code: "VIBE15", color: "#DC9B9B", text: "#FFFFFF", prob: 20 },
    { label: "5% OFF", code: "WELCOME5", color: "#E5EEE4", text: "#1E2235", prob: 15 },
    { label: "25% VIP", code: "PRODEX25", color: "#F6F4E8", text: "#1E2235", prob: 10 },
    { label: "20% OFF", code: "LUCKY20", color: "#9FA0FF", text: "#FFFFFF", prob: 10 }
  ],

  init() {
    this.canvas = document.getElementById("wheel-canvas");
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext("2d");
    this.drawWheel();
    this.setupListeners();
    this.checkPreviousSpin();
  },

  checkPreviousSpin() {
    const saved = localStorage.getItem("prodex_wheel_coupon");
    if (saved) {
      this.hasSpun = true;
      const spinBtn = document.getElementById("wheel-spin-action");
      if (spinBtn) {
        spinBtn.textContent = "Unwrap Won Coupon";
      }
    }
  },

  drawWheel(angleOffset = 0) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const width = this.canvas.width;
    const height = this.canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = width / 2 - 12;

    ctx.clearRect(0, 0, width, height);

    const numSegments = this.segments.length;
    const arcSize = (2 * Math.PI) / numSegments;

    // Draw outer decorative ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 8, 0, 2 * Math.PI);
    ctx.fillStyle = "#E5EEE4";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#C0E1D2";
    ctx.stroke();

    // Draw Wheel Segments
    for (let i = 0; i < numSegments; i++) {
      const seg = this.segments[i];
      const startAngle = angleOffset + (i * arcSize);
      const endAngle = startAngle + arcSize;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(246, 244, 232, 0.7)";
      ctx.stroke();

      // Draw Sector Label
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + arcSize / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = seg.text;
      ctx.font = "bold 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
      ctx.fillText(seg.label, radius - 20, 5);
      ctx.restore();
    }

    // Outer perimeter metallic dots
    for (let i = 0; i < numSegments * 2; i++) {
      const dotAngle = angleOffset + (i * (Math.PI / numSegments));
      const dotX = centerX + Math.cos(dotAngle) * (radius + 4);
      const dotY = centerY + Math.sin(dotAngle) * (radius + 4);
      ctx.beginPath();
      ctx.arc(dotX, dotY, 3, 0, 2 * Math.PI);
      ctx.fillStyle = "#9FA0FF";
      ctx.fill();
    }

    // Center Hub
    ctx.beginPath();
    ctx.arc(centerX, centerY, 32, 0, 2 * Math.PI);
    ctx.fillStyle = "#F6F4E8";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#9FA0FF";
    ctx.stroke();

    // Center Text
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1E2235";
    ctx.font = "800 10px sans-serif";
    ctx.fillText("MultiMart", centerX, centerY);
  },

  spin() {
    if (this.isSpinning) return;

    // Pick target segment (biased or randomized)
    const winningIndex = Math.floor(Math.random() * this.segments.length);
    const targetSegment = this.segments[winningIndex];

    const numSegments = this.segments.length;
    const arcSize = (2 * Math.PI) / numSegments;

    // The pointer sits at top: 3*PI/2 (270 degrees)
    // To land on winningIndex, the segment center must align with 270 deg
    const segmentCenterAngle = (winningIndex * arcSize) + (arcSize / 2);
    const pointerAngle = (3 * Math.PI) / 2;

    // Target rotation: 5 full spins (10*PI) + alignment delta
    const extraSpins = (6 + Math.floor(Math.random() * 3)) * (2 * Math.PI);
    const targetAngle = this.currentAngle + extraSpins + (pointerAngle - (this.currentAngle % (2 * Math.PI)) - segmentCenterAngle);

    this.isSpinning = true;
    const spinBtn = document.getElementById("wheel-spin-action");
    if (spinBtn) {
      spinBtn.disabled = true;
      spinBtn.textContent = "Spinning...";
    }

    const startTime = performance.now();
    const duration = 4800; // 4.8 seconds realistic physics spin
    const startAngle = this.currentAngle;

    // Physics Ease-out quintic deceleration
    const easeOut = (t) => 1 - Math.pow(1 - t, 4.5);

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOut(progress);

      this.currentAngle = startAngle + (targetAngle - startAngle) * easedProgress;
      this.drawWheel(this.currentAngle);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        this.isSpinning = false;
        this.hasSpun = true;
        if (spinBtn) {
          spinBtn.disabled = false;
          spinBtn.textContent = "Unwrap Won Coupon";
        }
        this.onSpinComplete(targetSegment);
      }
    };

    requestAnimationFrame(animate);
  },

  onSpinComplete(wonSegment) {
    localStorage.setItem("prodex_wheel_coupon", wonSegment.code);

    // Show celebration modal
    const modal = document.getElementById("wheel-win-modal");
    const codeEl = document.getElementById("win-coupon-code");
    const descEl = document.getElementById("win-coupon-desc");

    if (codeEl) codeEl.textContent = wonSegment.code;
    if (descEl) descEl.textContent = `You've unlocked: ${wonSegment.label}!`;

    if (modal) {
      modal.classList.add("active");
    }

    // Launch celebratory confetti burst
    this.launchConfetti();

    // Auto-apply to Cart
    if (typeof Cart !== "undefined") {
      Cart.applyCoupon(wonSegment.code);
    }
  },

  launchConfetti() {
    const confettiContainer = document.getElementById("wheel-confetti-canvas");
    if (!confettiContainer) return;

    const ctx = confettiContainer.getContext("2d");
    confettiContainer.width = window.innerWidth;
    confettiContainer.height = window.innerHeight;

    const particles = [];
    const colors = ["#C0E1D2", "#E5EEE4", "#F6F4E8", "#DC9B9B", "#9FA0FF", "#FF6A3D"];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.7) * 18,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.35,
        opacity: 1
      });
    }

    let frame = 0;
    const renderConfetti = () => {
      ctx.clearRect(0, 0, confettiContainer.width, confettiContainer.height);
      let alive = false;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rSpeed;
        p.opacity -= 0.012;

        if (p.opacity > 0) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      });

      frame++;
      if (alive && frame < 180) {
        requestAnimationFrame(renderConfetti);
      } else {
        ctx.clearRect(0, 0, confettiContainer.width, confettiContainer.height);
      }
    };

    requestAnimationFrame(renderConfetti);
  },

  openWidget() {
    const drawer = document.getElementById("spin-wheel-drawer");
    const backdrop = document.getElementById("wheel-backdrop");
    if (drawer && backdrop) {
      drawer.classList.add("active");
      backdrop.classList.add("active");
      this.drawWheel(this.currentAngle);
    }
  },

  closeWidget() {
    const drawer = document.getElementById("spin-wheel-drawer");
    const backdrop = document.getElementById("wheel-backdrop");
    if (drawer && backdrop) {
      drawer.classList.remove("active");
      backdrop.classList.remove("active");
    }
  },

  setupListeners() {
    // Floating trigger toggle
    const trigger = document.getElementById("spin-wheel-trigger");
    if (trigger) {
      trigger.addEventListener("click", () => this.openWidget());
    }

    // Drawer close buttons
    const closeBtn = document.getElementById("spin-wheel-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeWidget());
    }

    const backdrop = document.getElementById("wheel-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", () => this.closeWidget());
    }

    // Spin action button
    const spinBtn = document.getElementById("wheel-spin-action");
    if (spinBtn) {
      spinBtn.addEventListener("click", () => {
        if (this.hasSpun) {
          const savedCode = localStorage.getItem("prodex_wheel_coupon") || "MINT10";
          const seg = this.segments.find(s => s.code === savedCode) || this.segments[0];
          this.onSpinComplete(seg);
        } else {
          this.spin();
        }
      });
    }

    // Copy coupon button
    const copyBtn = document.getElementById("win-coupon-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const codeEl = document.getElementById("win-coupon-code");
        if (codeEl && navigator.clipboard) {
          navigator.clipboard.writeText(codeEl.textContent.trim()).then(() => {
            copyBtn.textContent = "Copied to Clipboard!";
            copyBtn.classList.add("copied");
            if (typeof showToast === "function") {
              showToast(`Coupon ${codeEl.textContent.trim()} copied and applied!`);
            }
            setTimeout(() => {
              copyBtn.textContent = "Copy Coupon Code";
              copyBtn.classList.remove("copied");
            }, 2500);
          });
        }
      });
    }

    // Close win modal button
    const closeWinBtn = document.getElementById("win-modal-close");
    if (closeWinBtn) {
      closeWinBtn.addEventListener("click", () => {
        const modal = document.getElementById("wheel-win-modal");
        if (modal) modal.classList.remove("active");
      });
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  SpinWheel.init();
});
