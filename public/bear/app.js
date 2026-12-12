/**
 * Editorial Studio Hero Controller:
 * - Black curtain preloader (0% -> 100% until all 4K images & WebGL textures are decoded)
 * - Smooth drawer exit animation once 100% is reached
 * - Live HH:MM AM/PM clock (tabular-nums, updates every 10s)
 * - Accessible frosted-glass About modal
 * - Initializes and coordinates BearCharacterRig
 */
(function () {
  "use strict";

  // 1. Live Clock (HH:MM AM/PM, 10s interval)
  const clockEl = document.getElementById("live-clock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    let hours = now.getHours();
    const mins = String(now.getMinutes()).padStart(2, "0");
    const period = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    clockEl.textContent = `${String(hours).padStart(2, "0")}:${mins} ${period}`;
  }
  updateClock();
  const clockTimer = window.setInterval(updateClock, 10000);

  // 2. Frosted-Glass Modals
  let activeModal = null;
  let lastTrigger = null;

  function openModal(id, triggerEl) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (activeModal && activeModal !== modal) closeModal();
    lastTrigger = triggerEl || document.activeElement;
    modal.hidden = false;
    activeModal = modal;
    const closeBtn = modal.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.hidden = true;
    activeModal = null;
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-modal-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-modal-open"), btn);
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModal) {
      closeModal();
    }
  });

  // 3. Preloader & Image Decode Tracking (0% -> 100% -> Smooth Drawer Lift)
  const loaderEl = document.getElementById("loader-overlay");
  const percentEl = document.getElementById("loader-percent");
  const barEl = document.getElementById("loader-bar");
  const heroEl = document.getElementById("hero");
  const backdropImg = document.querySelector(".hero-backdrop-img");
  const bodyImg = document.getElementById("rig-body");

  function waitForImageReady(imgEl) {
    if (!imgEl) return Promise.resolve();
    const waitLoad =
      imgEl.complete && imgEl.naturalWidth > 0
        ? Promise.resolve()
        : new Promise((resolve) => {
            imgEl.addEventListener("load", resolve, { once: true });
            imgEl.addEventListener("error", resolve, { once: true });
          });
    return waitLoad.then(() =>
      typeof imgEl.decode === "function" ? imgEl.decode().catch(() => {}) : undefined
    );
  }

  let rigProgress = 0;
  let imgReadyCount = 0;
  let allDone = false;
  let displayPct = 0;
  let loaderRaf = 0;
  let revealStarted = false;
  const startTime = performance.now();
  const minLoaderMs = 480;

  function computeTargetPct() {
    const imgPart = (imgReadyCount / 2) * 20; // 20% for 4K backdrop + body decode
    const rigPart = rigProgress * 80; // 80% for manifest + 10 WebGL layers + GPU upload
    const raw = Math.min(100, imgPart + rigPart);
    return allDone ? 100 : Math.min(99, raw);
  }

  function revealHero() {
    if (revealStarted) return;
    revealStarted = true;
    if (heroEl) heroEl.classList.remove("is-loading");
    if (!loaderEl) return;
    loaderEl.classList.add("is-leaving");
    const onDone = () => {
      loaderEl.classList.add("is-done");
      loaderEl.removeEventListener("transitionend", onEnd);
    };
    const onEnd = (e) => {
      if (e.target === loaderEl && e.propertyName === "transform") {
        onDone();
      }
    };
    loaderEl.addEventListener("transitionend", onEnd);
    window.setTimeout(onDone, 1050);
  }

  let lastTick = performance.now();
  function tickLoader(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTick) * 0.001));
    lastTick = now;

    const target = computeTargetPct();
    const elapsed = now - startTime;
    // Smoothly cap visual ramp during first ~480ms so 0->100% never snaps abruptly on cache hits
    const timeCap = allDone ? Math.min(100, (elapsed / minLoaderMs) * 100) : 99;
    const effectiveTarget = allDone ? Math.min(target, Math.max(displayPct, timeCap)) : target;

    const rate = allDone ? 12.0 : 8.0;
    displayPct += (effectiveTarget - displayPct) * (1 - Math.exp(-rate * dt));
    if (allDone && elapsed >= minLoaderMs && 100 - displayPct < 0.45) {
      displayPct = 100;
    }

    const shown = Math.min(100, Math.max(0, Math.round(displayPct)));
    if (percentEl) percentEl.textContent = String(shown);
    if (barEl) barEl.style.transform = `scaleX(${(displayPct / 100).toFixed(4)})`;

    if (allDone && shown >= 100 && elapsed >= minLoaderMs) {
      window.setTimeout(revealHero, 140);
      return;
    }
    loaderRaf = window.requestAnimationFrame(tickLoader);
  }

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (loaderEl && !prefersReduced) {
    loaderRaf = window.requestAnimationFrame(tickLoader);
  }

  // 4. Initialize Interactive Bear WebGL Rig
  let rigReady = false;
  let imgsReady = false;
  function checkAllDone() {
    if (rigReady && imgsReady) {
      allDone = true;
      if (prefersReduced) {
        if (percentEl) percentEl.textContent = "100";
        if (barEl) barEl.style.transform = "scaleX(1)";
        if (heroEl) heroEl.classList.remove("is-loading");
        if (loaderEl) loaderEl.classList.add("is-done");
      }
    }
  }

  Promise.all([
    waitForImageReady(backdropImg).then(() => {
      imgReadyCount += 1;
    }),
    waitForImageReady(bodyImg).then(() => {
      imgReadyCount += 1;
    }),
  ]).then(() => {
    imgsReady = true;
    checkAllDone();
  });

  const rig = new window.BearCharacterRig({
    stageEl: document.getElementById("character-stage"),
    breathEl: document.getElementById("rig-breath-group"),
    canvasEl: document.getElementById("rig-webgl"),
    domFallbackEl: document.getElementById("rig-dom-fallback"),
    errorFallbackEl: document.getElementById("rig-error-fallback"),
    bodyImgEl: bodyImg,
    onProgress: (ratio) => {
      rigProgress = ratio;
    },
    onReady: () => {
      rigProgress = 1;
      rigReady = true;
      checkAllDone();
    },
  });

  rig.init();

  // "MEET YOUR BEAR" CTA triggers a deliberate blink while opening Instagram directly
  const meetBtn = document.getElementById("meet-bear-cta");
  if (meetBtn) {
    meetBtn.addEventListener("click", () => {
      rig.greet();
    });
  }

  window.addEventListener(
    "pagehide",
    () => {
      window.clearInterval(clockTimer);
      if (loaderRaf) window.cancelAnimationFrame(loaderRaf);
      rig.destroy();
    },
    { once: true }
  );
})();
