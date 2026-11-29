/* Univers de lecture : expérience opt-in, sans lecture audio ni animations forcées. */
(() => {
  "use strict";
  const body = document.querySelector("body.book-body");
  if (!body) return;

  const toggle = document.querySelector("[data-immersive-toggle]");
  if (toggle) {
    const label = toggle.querySelector("[data-immersive-label]");
    const novel = body.classList.contains("theme-interpolis") ? "Interpolis" : "Requiem";
    toggle.addEventListener("click", () => {
      const active = body.classList.toggle("is-immersive");
      toggle.setAttribute("aria-pressed", String(active));
      toggle.setAttribute("aria-label", active
        ? "Quitter le mode immersif de " + novel
        : "Activer le mode immersif de " + novel);
      if (label) label.textContent = active ? "Quitter l’immersion" : "Activer l’immersion";
    });
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reducedData = window.matchMedia("(prefers-reduced-data: reduce)");
  if (reducedMotion.matches || reducedData.matches || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(
    ".book-cover-display, .book-world-strap, .book-editorial, .book-character, .book-motif, .book-next"
  );
  const watcher = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -7% 0px", threshold: 0.03 });
  targets.forEach(el => watcher.observe(el));
  body.classList.add("js-book-motion");

  const revealAll = () => {
    body.classList.remove("js-book-motion");
    watcher.disconnect();
  };
  reducedMotion.addEventListener?.("change", e => { if (e.matches) revealAll(); });
  reducedData.addEventListener?.("change", e => { if (e.matches) revealAll(); });
})();
