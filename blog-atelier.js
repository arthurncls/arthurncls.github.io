/* Animation de base du blog : activée sans demande de consentement.
   Respecte les préférences d'accessibilité, garde le contenu visible sans JS. */
(() => {
 "use strict";
 const body = document.querySelector("body.editorial-body");
 if (!body) return;

 const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
 const reducedData = window.matchMedia("(prefers-reduced-data: reduce)");
 const progress = document.querySelector(".story-progress");

 if (progress) {
   let pending = false;
   const measure = () => {
     pending = false;
     const height = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
     const ratio = Math.max(0, Math.min(1, window.scrollY / height));
     progress.style.width = (ratio * 100).toFixed(2) + "%";
   };
   const schedule = () => {
     if (pending) return;
     pending = true;
     window.requestAnimationFrame(measure);
   };
   window.addEventListener("scroll", schedule, { passive: true });
   window.addEventListener("resize", schedule, { passive: true });
   schedule();
 }

 if (reducedMotion.matches || reducedData.matches || !("IntersectionObserver" in window)) return;

 const elements = [...document.querySelectorAll(
   ".blog-feature, .blog-article-card, .story-method, .story-takeaways, .story-section"
 )];
 if (!elements.length) return;
 const observer = new IntersectionObserver((entries, tracker) => {
   for (const entry of entries) {
     if (entry.isIntersecting) {
       entry.target.classList.add("is-visible");
       tracker.unobserve(entry.target);
     }
   }
 }, { threshold: 0.025, rootMargin: "0px 0px -4% 0px" });
 elements.forEach(element => observer.observe(element));
 body.classList.add("js-editorial-motion");

 const stop = () => {
   body.classList.remove("js-editorial-motion");
   observer.disconnect();
 };
 reducedMotion.addEventListener?.("change", event => { if (event.matches) stop(); });
 reducedData.addEventListener?.("change", event => { if (event.matches) stop(); });
})();
