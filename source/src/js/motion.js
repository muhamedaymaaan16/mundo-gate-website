/* ===== 7. MOTION: transform, opacity and clip-path only. The page is complete without this block. ===== */
{
  const $ = id => document.getElementById(id), $$ = q => [...document.querySelectorAll(q)];
  const still = matchMedia("(prefers-reduced-motion: reduce)"), mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const ease = "cubic-bezier(0.22, 1, 0.36, 1)", rtl = () => document.documentElement.dir === "rtl";

  /* Scroll reveals. Only elements below the screen are hidden, and only once the observer exists. */
  const seen = "IntersectionObserver" in window && new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { rootMargin: "100000px 0px -8% 0px" } /* the tall top margin also reveals anything jumped past */);
  let first = true;
  function reveal() {
    if (!seen || still.matches) return;
    $$("[data-r]:not(.pre)").forEach(e => {
      const fresh = first || !e.closest(".places"); // cards redrawn by a language switch stay visible
      if (fresh && e.getBoundingClientRect().top > innerHeight) { e.classList.add("pre"); seen.observe(e); }
    });
    first = false;
  }
  still.addEventListener("change", () => still.matches && $$(".pre").forEach(e => e.classList.add("in")));

  /* Key figures: count up each time they come on screen, and again when pointed at. The HTML holds the final number. */
  const runs = new WeakMap();
  function count(e, ms) {
    const end = +e.dataset.count, t0 = performance.now(), run = {};
    runs.set(e, run);
    const step = now => {
      if (runs.get(e) !== run) return; // a newer count took over
      const p = Math.min(1, Math.max(0, now - t0) / ms);
      e.textContent = Math.round(end * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(step);
    };
    e.textContent = 0; requestAnimationFrame(step);
    e.animate?.([{ transform: "translateY(.35em)", opacity: .2 }, { transform: "none", opacity: 1 }], { duration: ms * .6, easing: ease });
  }
  if (seen && !still.matches) {
    const figures = new IntersectionObserver(list => list.forEach(e => e.isIntersecting && count(e.target, 1800)), { threshold: .6 });
    $$("[data-count]").forEach(e => {
      figures.observe(e);
      e.parentElement.addEventListener("pointerenter", () => count(e, 900));
    });
  }

  /* Progress line, compact header, hero parallax */
  let queued = false;
  const onScroll = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    $("top").classList.toggle("compact", scrollY > 40);
    if (!still.matches && innerWidth > 680 && scrollY < innerHeight) $("gate").style.transform = `translateY(${scrollY * .1}px)`;
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);

  /* Active section marker in the navbar */
  const links = $$("#nav a"), ind = $("ind");
  let active = null;
  function place() {
    links.forEach(a => a === active ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    if (!active) return void (ind.style.opacity = 0);
    ind.style.opacity = 1;
    ind.style.transform = `translateX(${active.offsetLeft + 11}px) scaleX(${(active.offsetWidth - 22) / 100})`;
  }
  if (seen) {
    const spy = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { active = links.find(a => a.hash === "#" + e.target.id) || null; place(); }
    }), { rootMargin: "-45% 0px -54% 0px" });
    $$("main > section").forEach(s => spy.observe(s));
    // The floating WhatsApp button steps aside while the form is on screen
    const float = new IntersectionObserver(([e]) => document.querySelector(".float").classList.toggle("off", e.isIntersecting));
    float.observe($("start"));
  }
  addEventListener("resize", place);

  /* Buttons lean slightly toward the pointer */
  if (mouse && !still.matches) $$(".btn:not(.line)").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--x", ((e.clientX - r.left) / r.width - .5) * 10 + "px");
      b.style.setProperty("--y", ((e.clientY - r.top) / r.height - .5) * 8 + "px");
    });
    b.addEventListener("pointerleave", () => { b.style.removeProperty("--x"); b.style.removeProperty("--y"); });
  });

  /* FAQ: opens at once, then the cards below glide from their old place (no height animation) */
  $$(".faq summary").forEach(s => s.addEventListener("click", e => {
    if (still.matches || !s.animate) return;
    e.preventDefault();
    const d = s.parentElement, below = [...d.parentElement.children].slice([...d.parentElement.children].indexOf(d) + 1);
    const old = below.map(x => x.getBoundingClientRect().top);
    d.open = !d.open;
    below.forEach((x, i) => {
      const dy = old[i] - x.getBoundingClientRect().top;
      if (dy) x.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 420, easing: ease });
    });
    if (d.open) d.querySelector(".ans").animate([{ opacity: 0, clipPath: "inset(0 0 100% 0)", transform: "translateY(-8px)" }, { opacity: 1, clipPath: "inset(0)", transform: "none" }], { duration: 420, easing: ease });
  }));

  MG.motion = {
    pop(...els) {
      if (still.matches || !els[0].animate) return;
      els.forEach((e, i) => e.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: i * 60, easing: ease, fill: "backwards" }));
    }
  };
  addEventListener("mg:lang", () => { reveal(); place(); ask(); });
  document.fonts?.ready.then(place);
  reveal(); onScroll();
}
