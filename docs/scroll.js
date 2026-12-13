/* Scroll-linked ("cinematic") motion.
   Every effect is scrubbed by scroll position, not triggered once: each element
   gets a --p custom property from 0 to 1 and the CSS turns that into motion.
   With reduced motion or no JS nothing is set and the page shows its final state. */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const MODES = {
  // 0 while the element sits at the top of the page, 1 once most of it has scrolled away
  exit: (r, vh) => clamp(-r.top / (r.height * 0.8)),
  // 0 when its top reaches the bottom of the viewport, 1 when it reaches the upper third
  enter: (r, vh) => clamp((vh - r.top) / (vh * 0.7)),
  // 0..1 across the scroll distance a pinned (sticky) block stays on screen
  pin: (r, vh) => clamp(-r.top / Math.max(1, r.height - vh)),
};

function splitWords(el) {
  const text = el.textContent.trim();
  el.textContent = "";
  text.split(/\s+/).forEach((w, i) => {
    if (i) el.append(" ");
    const s = document.createElement("span");
    s.className = "w";
    s.textContent = w;
    el.append(s);
  });
  return [...el.querySelectorAll(".w")];
}

export function initScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("motion");

  const items = [...document.querySelectorAll("[data-scroll]")].map(el => ({
    el, mode: MODES[el.dataset.scroll], last: -1,
  }));

  // word-by-word reveal inside pinned blocks
  const reveals = [...document.querySelectorAll("[data-words]")].map(el => ({ el, words: splitWords(el), on: -1 }));
  document.addEventListener("langchange", () => {
    reveals.forEach(r => { r.words = splitWords(r.el); r.on = -1; });
    queue();
  });

  let ticking = false;
  function frame() {
    ticking = false;
    const vh = window.innerHeight;
    for (const it of items) {
      const r = it.el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue; // far off screen
      const p = Math.round(it.mode(r, vh) * 1000) / 1000;
      if (p !== it.last) { it.el.style.setProperty("--p", p); it.last = p; }
      if (it.el.dataset.scroll === "pin") {
        for (const rv of reveals) {
          if (!it.el.contains(rv.el)) continue;
          // words finish lighting at 75% so the full sentence holds on screen before release
          const on = Math.round(clamp(p / 0.75) * rv.words.length);
          if (on !== rv.on) { rv.words.forEach((w, i) => w.classList.toggle("on", i < on)); rv.on = on; }
        }
      }
    }
  }
  function queue() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  queue();
}
