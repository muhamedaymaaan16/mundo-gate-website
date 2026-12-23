/* ===== 6. PAGE: language, dialogs, country cards, form ===== */
{
  const $ = id => document.getElementById(id), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const root = document.documentElement, L = MG.lead, form = $("lead"), still = matchMedia("(prefers-reduced-motion: reduce)");
  const store = { get(s, k) { try { return self[s].getItem(k); } catch { return null; } }, set(s, k, v) { try { v == null ? self[s].removeItem(k) : self[s].setItem(k, v); } catch { /* storage blocked */ } } };
  let lang = "ar", sent = false;

  /* ---------- Language ---------- */
  const texts = $$("[data-i18n]").map(e => [e, e.dataset.i18n, e.innerHTML]);
  const arias = $$("[data-i18n-aria]").map(e => [e, e.dataset.i18nAria, e.getAttribute("aria-label")]);
  const words = s => s.split(" ").map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(" ");

  function fillSelect(id, list) {
    const s = $(id), keep = s.value;
    s.replaceChildren(new Option(MG.msg[lang].choose, ""), ...list.map(([v, a]) => new Option(lang === "ar" ? a : v, v)));
    s.value = keep;
  }
  function setLang(next) {
    lang = next;
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    for (const [e, k, a] of texts) e.innerHTML = lang === "ar" ? a : e.hasAttribute("data-split") ? words(MG.en[k]) : MG.en[k] ?? a;
    for (const [e, k, a] of arias) e.setAttribute("aria-label", lang === "ar" ? a : MG.en[k] ?? a);
    $("lang").textContent = MG.msg[lang].lang; $("lang").lang = lang === "ar" ? "en" : "ar";
    fillSelect("country", MG.countries); fillSelect("governorate", MG.governorates); tie();
    drawCountries(); labelMap();
    $$("[data-wa]").forEach(a => a.href = L.waLink(MG.msg[lang][a.dataset.wa] || MG.msg[lang].hello));
    $$(".err", form).forEach(e => e.textContent = MG.msg[lang][e.dataset.k]);
    MG.tools.render();
    live();
    dispatchEvent(new Event("mg:lang"));
  }
  /* Keeps the section you are reading at the same place on screen */
  $("lang").onclick = () => {
    const probe = $$("main > section").find(s => s.getBoundingClientRect().bottom > 90), top = probe?.getBoundingClientRect().top;
    const swap = () => {
      root.classList.add("switched"); // the hero entrance plays once, not on every switch
      setLang(lang === "ar" ? "en" : "ar");
      if (probe && scrollY > 0) scrollTo({ top: scrollY + probe.getBoundingClientRect().top - Math.max(top, 90 - probe.offsetHeight), behavior: "instant" });
    };
    if (document.startViewTransition && !still.matches) document.startViewTransition(swap); else swap();
  };
  addEventListener("mg:lang", () => root.classList.contains("switched") && store.set("localStorage", "mg_lang", lang));

  /* ---------- Country cards ----------
     Choosing a card fills the form and fires "mg:country", a hook for the future catalogs. */
  let chose = false;
  function drawCountries() {
    const t = MG.msg[lang], svg = (box, cls, art) => `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${art}</svg>`;
    $("places").replaceChildren(...MG.countries.filter(c => MG.art[c[0]]).map(([v, a], i) => {
      const li = document.createElement("li"), art = MG.art[v];
      li.dataset.catalog = v.toLowerCase(); li.dataset.r = ""; li.style.setProperty("--i", i % 6);
      li.innerHTML = svg("0 0 30 20", "flag", art.f) + `<a href="#start" data-country="${v}">${lang === "ar" ? a : v}</a>`
        + (v === MG.featured ? `<span class="feat">${t.feat}</span>` : "") + svg("0 0 200 80", "skyline", MG.sky[art.s]) + svg("0 0 120 80", "sketch", art.a)
        + svg("0 0 28 28", "go", '<circle cx="14" cy="14" r="14"/><path d="M8 14h12M15 9l5 5-5 5"/>');
      if (MG.catalogs[v]) { const c = document.createElement("a"); c.className = "cat"; c.href = MG.catalogs[v]; c.textContent = t.catalog; li.append(c); }
      return li;
    }));
    markCountry();
  }
  /* The card of the country chosen on this visit keeps the blue "selected" look.
     A country restored from the saved draft stays in the form, but its card is not marked until someone chooses. */
  function markCountry() {
    const v = chose ? $("lead").elements.country.value : "";
    $$("#places [data-country]").forEach(a => {
      const on = a.dataset.country === v;
      a.parentNode.classList.toggle("on", on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  }
  /* Phones have no hover: the card under the finger gets the same look, and it follows the finger while scrolling */
  const touchable = ".places li,.types a,.other,.faq details,.btn";
  let held = null, letGo;
  function hold(card) {
    clearTimeout(letGo);
    if (card === held) return;
    held?.classList.remove("touch");
    held = card; held?.classList.add("touch");
  }
  const underFinger = e => { const t = e.touches[0]; hold(document.elementFromPoint(t.clientX, t.clientY)?.closest(touchable) || null); };
  const release = () => { clearTimeout(letGo); letGo = setTimeout(hold, 700, null); };
  addEventListener("touchstart", underFinger, { passive: true });
  addEventListener("touchmove", underFinger, { passive: true });
  addEventListener("touchend", release); addEventListener("touchcancel", release);
  /* Resting a finger on a card shows it as chosen instead of opening the browser's link menu */
  addEventListener("contextmenu", e => { if (held && e.target.closest(".places li,.types a,.other")) e.preventDefault(); });

  /* Specialisation map: hover or tap a core country, then start its file from the caption */
  let picked = "";
  const countryName = v => MG.countries.find(c => c[0] === v)[lang === "ar" ? 1 : 0];
  function labelMap() {
    $$(".smap .pin").forEach(g => g.querySelector("text").textContent = countryName(g.dataset.c));
    if (picked) $("map-pick").textContent = MG.msg[lang].mapPick(countryName(picked));
  }
  function pick(e) {
    const v = e.target.closest?.("[data-c]")?.dataset.c;
    if (!v || v === picked) return;
    picked = v;
    $$(".smap [data-c]").forEach(x => x.classList.toggle("on", x.dataset.c === v));
    $("map-pick").dataset.country = v; $("map-pick").hidden = false; labelMap();
  }
  $$(".smap svg").forEach(s => { s.addEventListener("pointerover", pick); s.addEventListener("click", pick); });

  /* Touch: the first tap on a country only selects it. A second tap, or a tap on its arrow, goes to the form.
     With a mouse the card is already highlighted on hover, so one click is enough. */
  let byTouch = false;
  addEventListener("pointerdown", e => { byTouch = e.pointerType !== "mouse"; }, true);
  addEventListener("keydown", () => { byTouch = false; }, true);
  document.addEventListener("click", e => {
    const card = e.target.closest("#places li");
    if (card && byTouch && !card.classList.contains("on") && !e.target.closest(".cat")) e.preventDefault();
    const c = e.target.closest("[data-country]")?.dataset.country, v = e.target.closest("[data-visa]")?.dataset.visa, s = e.target.closest("[data-service]")?.dataset.service;
    if (c && c !== "Spain" && form.elements.visa_type.value === "digital_nomad_spain") $("visa_nomad").checked = false; // another country was picked
    if (c || v) chose = true;
    if (c) { before = undefined; form.elements.country.value = c; dispatchEvent(new CustomEvent("mg:country", { detail: c })); }
    if (v) form.elements.visa_type.value = v;
    if (s) form.elements.service.value = s;
    if (c || v || s) { edit(); tie(); saveDraft(); live(); $$(".bad").forEach(b => { const n = b.querySelector("[name]").name; mark(n, check(n, read())); }); }
  });

  /* ---------- Menu and drawers ---------- */
  const menu = on => { $("nav").classList.toggle("open", on); $("menu").setAttribute("aria-expanded", on); };
  $("menu").onclick = () => menu(!$("nav").classList.contains("open"));
  $("nav").onclick = e => e.target.closest("a") && menu(false);
  addEventListener("keydown", e => e.key === "Escape" && menu(false));
  const openDialog = name => { const d = $("dlg-" + name); if (d && !d.open) { d.showModal(); d.scrollTop = 0; } };
  const closeDialog = d => {
    if (still.matches || !d.animate) return d.close();
    d.classList.add("closing");
    setTimeout(() => { d.classList.remove("closing"); d.close(); }, 240);
  };
  $$("[data-open]").forEach(b => b.onclick = () => openDialog(b.dataset.open));
  $$("dialog").forEach(d => {
    d.onclick = e => { if (e.target === d || e.target.closest(".close")) closeDialog(d); };
    d.oncancel = e => { e.preventDefault(); closeDialog(d); };
  });
  const fromHash = () => { if (/^#(terms|privacy)$/.test(location.hash)) openDialog(location.hash.slice(1)); };
  addEventListener("hashchange", fromHash);

  /* ---------- Form ---------- */
  const names = ["service", "full_name", "whatsapp", "country", "visa_type", "prev_schengen", "valid_passport", "travel_date", "travelers_count", "email", "governorate", "notes"];
  const optional = ["email", "governorate", "notes"];
  const read = () => Object.fromEntries(names.map(n => [n, (form.elements[n].value || "").trim()]));
  const field = n => { const e = form.elements[n]; return e instanceof RadioNodeList ? e[0] : e; };
  const saveDraft = () => store.set("sessionStorage", "mg_draft", JSON.stringify(read()));

  /* The digital nomad residency exists for Spain only: choosing it picks Spain and locks the other countries */
  let before; // the country chosen earlier, given back if the visa type changes
  function tie() {
    const c = form.elements.country, nomad = form.elements.visa_type.value === "digital_nomad_spain";
    if (nomad && c.value !== "Spain") { before = c.value; c.value = "Spain"; if (c.closest(".bad")) mark("country", ""); }
    if (!nomad && before !== undefined) { c.value = before; before = undefined; }
    for (const o of c.options) o.disabled = nomad && o.value !== "Spain";
    $("h-nomad").hidden = !nomad; $("h-country").hidden = nomad;
  }

  function check(n, f) { // returns the key of an error message, or ""
    if (n === "consent") return form.elements.consent.checked ? "" : "needConsent";
    const v = f[n];
    if (!v) return optional.includes(n) ? "" : "required";
    if (n === "whatsapp") return L.phone(v) ? "" : "badPhone";
    if (n === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "badEmail";
    if (n === "travel_date") return L.daysUntil(v) >= 0 ? "" : "badDate";
    if (n === "travelers_count") return /^\d+$/.test(v) && +v >= 1 && +v <= 30 ? "" : "badCount";
    return "";
  }
  function mark(n, key) {
    const input = field(n), box = input.closest(".f");
    box.querySelector(".err")?.remove();
    box.classList.toggle("bad", !!key);
    key ? input.setAttribute("aria-invalid", "true") : input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    if (key) {
      const p = document.createElement("p");
      p.className = "err"; p.id = "err-" + n; p.dataset.k = key; p.textContent = MG.msg[lang][key];
      box.append(p); input.setAttribute("aria-describedby", p.id);
    }
  }

  /* Live badge and WhatsApp preview: the same functions that build the real message */
  function live() {
    markCountry();
    const t = MG.msg[lang], f = read(), seg = L.qualify(f), started = names.some(n => f[n] && n !== "travelers_count");
    const [head, text] = seg ? t.seg[seg] : t.none, badge = $("badge");
    if ($("badge-t").textContent !== head) {
      $("badge-t").textContent = head; $("badge-d").textContent = text;
      if (badge.dataset.s !== (seg || "none")) MG.motion?.pop($("badge-t"), $("badge-d"));
      badge.dataset.s = seg || "none";
    }
    $("preview").textContent = started ? L.message({ ...f, whatsapp: L.phone(f.whatsapp) || f.whatsapp, lead_segment: seg }, lang) : t.empty;
  }
  function edit() { if (!sent) return; sent = false; $("done").hidden = true; form.hidden = false; }

  form.addEventListener("input", e => {
    if (/^(country|visa_type)$/.test(e.target.name)) chose = true;
    tie(); saveDraft(); live();
    // Re-check while typing, not on blur: a layout shift on blur can swallow the next click
    if (e.target.closest(".bad")) mark(e.target.name, check(e.target.name, read()));
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (form.elements.website.value) return; // bot
    const f = read(), bad = [...names, "consent"].filter(n => { const k = check(n, f); mark(n, k); return k; });
    if (bad.length) return field(bad[0]).focus();
    f.whatsapp = L.phone(f.whatsapp); f.travelers_count = Number(f.travelers_count);
    const lead = L.payload(f), url = L.waLink(L.message({ ...lead, service: f.service, notes: f.notes }, lang));
    L.toSheets(lead); // runs in the background
    const w = window.open(url, "_blank"); // blocked popups still have the button below
    if (w) w.opener = null;
    $("done-wa").href = url;
    sent = true; form.hidden = true; $("done").hidden = false; $("done").focus({ preventScroll: true });
    $("start").scrollIntoView();
    store.set("sessionStorage", "mg_draft", null);
  });
  $("again").onclick = () => { edit(); form.elements.full_name.focus(); };
  addEventListener("mg:lang", () => { if (sent) $("done-wa").href = L.waLink($("preview").textContent); });

  /* ---------- Start ---------- */
  form.elements.travel_date.min = L.isoDate(new Date());
  const asked = new URLSearchParams(location.search).get("lang") || store.get("localStorage", "mg_lang"); // ?lang=en for English links
  setLang(asked === "en" ? "en" : "ar");
  try {
    const d = JSON.parse(store.get("sessionStorage", "mg_draft") || "{}");
    for (const n of names) if (d[n]) form.elements[n].value = d[n];
  } catch { /* ignore a broken draft */ }
  tie();
  live();
  fromHash();
}
