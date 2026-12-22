/* Magnetic buttons (PCs and laptops only). Buttons and links lean slightly toward the mouse
   when it comes near, then spring back. Used by every page, including the landing page.
   STRENGTH: how far a button follows the mouse (0.2 = 20% of the distance). MAX: the most it moves, in pixels. */
(function(){
  const STRENGTH = 0.08, MAX = 3, REACH = 12;   // kept subtle: a gentle nudge, not a pull
  const TARGETS = ".glow-btn,.btn,.filters button,.x,.xclose,nav a,.ul-link,.social a";
  if(!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(window.__fxMagnetic) return; window.__fxMagnetic = true;

  const css = document.createElement("style");
  css.textContent = ".fx-mag{transition:translate .45s cubic-bezier(.2,.7,.3,1)}.fx-mag.fx-on{transition:translate .2s ease-out}";
  document.head.appendChild(css);

  let cur = null;
  const release = el => { el.classList.remove("fx-on"); el.style.translate = ""; };
  const near = (e, el) => {
    const r = el.getBoundingClientRect();
    if(r.width > 360 || r.height > 120) return null;          // big things (cards, the email link) stay still
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const inX = Math.abs(e.clientX - cx) <= r.width / 2 + REACH, inY = Math.abs(e.clientY - cy) <= r.height / 2 + REACH;
    return inX && inY ? [e.clientX - cx, e.clientY - cy] : null;
  };
  addEventListener("pointermove", e => {
    if(e.pointerType && e.pointerType !== "mouse") return;
    let el = e.target.closest && e.target.closest(TARGETS);
    if(!el && cur && near(e, cur)) el = cur;                   // keep pulling while the mouse is just outside
    if(cur && cur !== el){ release(cur); cur = null; }
    if(!el) return;
    const d = near(e, el);
    if(!d){ release(el); cur = null; return; }
    if(!el.classList.contains("fx-mag")) el.classList.add("fx-mag");
    cur = el; el.classList.add("fx-on");
    const cap = v => Math.max(-MAX, Math.min(MAX, v * STRENGTH));
    el.style.translate = `${cap(d[0]).toFixed(2)}px ${cap(d[1]).toFixed(2)}px`;
  }, {passive: true});
  document.addEventListener("mouseleave", () => { if(cur){ release(cur); cur = null; } });
  addEventListener("scroll", () => { if(cur){ release(cur); cur = null; } }, {passive: true});
})();
