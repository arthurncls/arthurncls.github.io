(() => {
  "use strict";
  const block = document.getElementById("reel-instagram");
  if (!block) return;
  const button = block.querySelector("[data-load-reel]");
  const placeholder = block.querySelector("[data-reel-placeholder]");
  const player = block.querySelector("[data-reel-player]");
  if (!button || !placeholder || !player) return;
  button.hidden = false;
  button.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = "https://www.instagram.com/reel/DPUHx1DDc3j/embed/";
    frame.title = "Publication vidéo Instagram";
    frame.setAttribute("allow", "autoplay; fullscreen; encrypted-media; picture-in-picture");
    frame.setAttribute("allowfullscreen", "");
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.tabIndex = 0;
    player.appendChild(frame);
    player.hidden = false;
    placeholder.hidden = true;
    frame.focus();
  }, { once: true });
})();
