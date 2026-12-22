/* ===== 4. LEAD LOGIC: dates, qualification, payload, WhatsApp and Google Sheets. No page code here. ===== */
MG.lead = {
  isoDate(d) { // local calendar date, YYYY-MM-DD
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  },
  parseDate(s) {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || "");
    return m ? new Date(+m[1], m[2] - 1, +m[3]) : null;
  },
  daysUntil(s, now = new Date()) {
    const d = this.parseDate(s);
    if (!d) return NaN;
    return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  },

  /* Order matters: Urgent, then Needs Preparation, then Ready */
  qualify({ travel_date, valid_passport, prev_schengen }, now = new Date()) {
    const days = this.daysUntil(travel_date, now);
    if (!(days >= 0) || !valid_passport || !prev_schengen) return ""; // not enough answers yet
    if (days < MG.urgentBelowDays) return "Urgent";
    if (valid_passport !== "yes") return "Needs Preparation";
    if (prev_schengen !== "yes" && days <= MG.moderateUpToDays) return "Needs Preparation";
    return "Ready";
  },

  /* Egyptian mobiles in any style become 2010…. Other countries need + or 00 and a country code. null = not valid */
  phone(raw) {
    const s = this.latinDigits(raw).trim(), d = s.replace(/\D/g, "").replace(/^00/, "");
    const eg = d.replace(/^20(?=0?1)/, "").replace(/^0/, "");
    if (/^1[0125]\d{8}$/.test(eg)) return "20" + eg;
    return /^(\+|00)/.test(s) && !d.startsWith("20") && /^[1-9]\d{7,14}$/.test(d) ? d : null;
  },
  latinDigits: s => String(s).replace(/[٠-٩]/g, c => c.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, c => c.charCodeAt(0) - 0x6f0),

  /* Exactly the 13 agreed keys, in sheet column order */
  payload(f) {
    return {
      timestamp: new Date().toISOString(),
      full_name: f.full_name, whatsapp: f.whatsapp, email: f.email, country: f.country,
      visa_type: f.visa_type, prev_schengen: f.prev_schengen, valid_passport: f.valid_passport,
      travel_date: f.travel_date, governorate: f.governorate, travelers_count: f.travelers_count,
      // the service opens the notes, and the sheet's "Service Needed" column reads it from there
      notes: [f.service && `Service: ${MG.msg.en.v[f.service]}`, f.notes].filter(Boolean).join(" | "), lead_segment: this.qualify(f)
    };
  },

  message(p, lang) {
    const t = MG.msg[lang];
    const name = (list, v) => { const r = list.find(x => x[0] === v); return r ? r[lang === "ar" ? 1 : 0] : v; };
    const show = {
      ...p, service: t.v[p.service], visa_type: t.v[p.visa_type], prev_schengen: t.v[p.prev_schengen], valid_passport: t.v[p.valid_passport],
      country: name(MG.countries, p.country), governorate: name(MG.governorates, p.governorate),
      lead_segment: p.lead_segment && lang === "ar" ? `${t.seg[p.lead_segment][0]} (${p.lead_segment})` : p.lead_segment
    };
    return [t.intro, "", ...Object.keys(t.l).filter(k => show[k]).map(k => `${t.l[k]}: ${show[k]}`)].join("\n");
  },
  waLink: text => `https://wa.me/${MG.whatsapp}?text=${encodeURIComponent(text)}`,

  /* text/plain avoids a CORS preflight, which Apps Script cannot answer. Never blocks WhatsApp. */
  async toSheets(p) {
    if (!MG.sheetsWebhook) { console.info("Mundo Gate: sheetsWebhook is empty, lead not saved to Sheets.", p); return false; }
    try {
      const r = await fetch(MG.sheetsWebhook, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p), keepalive: true });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      return true;
    } catch (e) { console.error("Mundo Gate: Sheets save failed.", e); return false; }
  }
};
