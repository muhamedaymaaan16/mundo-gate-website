/* ===== 5. PHASE 2 TOOLS: working previews. Extend each render function with the full rules later. ===== */
MG.tools = (() => {
  const $ = id => document.getElementById(id), L = MG.lead;
  const el = (tag, text) => { const e = document.createElement(tag); e.textContent = text; return e; };
  const t = () => MG.msg[document.documentElement.lang];
  const ar = () => document.documentElement.lang === "ar";
  const ticked = new Set();

  function eligibility() {
    const m = t(), type = $("e-purpose").value;
    let head, lines;
    if (type === "digital_nomad_spain") [head, ...lines] = $("e-egypt").checked ? m.eRes : m.eEgypt;
    else if (type === "other" || !$("e-short").checked) [head, ...lines] = m.eOther;
    else if (!$("e-egypt").checked) [head, ...lines] = m.eEgypt;
    else { head = m.eFit[0]; lines = [m.eFit[1] + m.v[type], $("e-income").checked ? m.eOk : m.eWork]; }
    $("e-out").replaceChildren(el("h3", head), ...lines.map(x => el("p", x)));
  }

  function documents() {
    const list = [...MG.documents.common, ...MG.documents[$("d-type").value]];
    const count = () => {
      const n = list.filter(d => ticked.has(d[0])).length;
      $("d-count").textContent = t().dCount(n, list.length);
      $("d-bar").style.setProperty("--p", n / list.length);
    };
    $("d-list").replaceChildren(...list.map((d, i) => {
      const row = el("label", ""), box = document.createElement("input");
      row.className = "check"; box.type = "checkbox"; box.id = "doc-" + i; box.checked = ticked.has(d[0]);
      box.onchange = () => { box.checked ? ticked.add(d[0]) : ticked.delete(d[0]); count(); };
      row.append(box, el("span", d[ar() ? 1 : 0]));
      return row;
    }));
    count();
  }

  function readiness() {
    const date = $("r-date").value;
    if (!(L.daysUntil(date) >= 0)) return $("r-out").replaceChildren(el("p", t().pick));
    const s = L.qualify({ travel_date: date, valid_passport: $("r-pass").checked ? "yes" : "no", prev_schengen: $("r-sch").checked ? "yes" : "no" });
    const [head, text] = t().seg[s];
    $("r-out").replaceChildren(el("h3", head), el("p", text));
  }

  function timeline() {
    const d = L.parseDate($("m-date").value);
    if (!(L.daysUntil($("m-date").value) >= 0)) return $("m-out").replaceChildren(el("li", t().pick));
    const back = n => new Date(d.getFullYear(), d.getMonth(), d.getDate() - n);
    const six = new Date(d.getFullYear(), d.getMonth() - 6, 1);
    six.setDate(Math.min(d.getDate(), new Date(six.getFullYear(), six.getMonth() + 1, 0).getDate()));
    const fmt = new Intl.DateTimeFormat(ar() ? "ar-EG-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    $("m-out").replaceChildren(...[six, back(45), back(15), d].map((x, i) => {
      const li = el("li", ""), time = el("time", fmt.format(x));
      time.dateTime = L.isoDate(x);
      li.append(el("b", t().m[i]), time);
      if ((i === 1 || i === 2) && L.daysUntil(L.isoDate(x)) < 0) { const p = el("span", t().past); p.className = "past"; li.append(p); }
      return li;
    }));
  }

  const later = new Date(); later.setDate(later.getDate() + 120);
  for (const id of ["r-date", "m-date"]) { $(id).min = L.isoDate(new Date()); $(id).value = L.isoDate(later); }
  $("p-elig").addEventListener("change", eligibility);
  $("d-type").addEventListener("change", documents);
  $("p-ready").addEventListener("change", readiness);
  $("m-date").addEventListener("change", timeline);

  const tabs = [...document.querySelectorAll("[role=tab]")];
  const open = tab => tabs.forEach(b => {
    const on = b === tab;
    b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
    $(b.getAttribute("aria-controls")).hidden = !on;
  });
  tabs.forEach((b, i) => {
    b.onclick = () => open(b);
    b.onkeydown = e => {
      const step = { ArrowRight: ar() ? -1 : 1, ArrowLeft: ar() ? 1 : -1 }[e.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length]; open(next); next.focus();
    };
  });
  return { render() { eligibility(); documents(); readiness(); timeline(); } };
})();
