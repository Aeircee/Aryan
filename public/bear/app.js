/**
 * Editorial Studio Hero Controller:
 * - Live HH:MM AM/PM clock (tabular-nums, updates every 10s)
 * - Accessible frosted-glass About & Contact modals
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

  // 3. Initialize Interactive Bear WebGL Rig
  const rig = new window.BearCharacterRig({
    stageEl: document.getElementById("character-stage"),
    breathEl: document.getElementById("rig-breath-group"),
    canvasEl: document.getElementById("rig-webgl"),
    domFallbackEl: document.getElementById("rig-dom-fallback"),
    errorFallbackEl: document.getElementById("rig-error-fallback"),
    bodyImgEl: document.getElementById("rig-body"),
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
      rig.destroy();
    },
    { once: true }
  );
})();
