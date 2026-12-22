/* ===== 1. SETTINGS ===== */
window.MG = {
  whatsapp: "201043148481",
  email: "mundogate@gmail.com",

  // >>>>>> GOOGLE SHEETS: APPS SCRIPT WEB APP URL (ends in /exec) <<<<<<
  // If this is empty, leads go to WhatsApp only and nothing is saved in Sheets.
  sheetsWebhook: "https://script.google.com/macros/s/AKfycbwaF6LQzu3RU-MCRvi_9ilRkXX8Ar3X6AHJJB5hjspOmxcup-sYbFp9VuLWVO5H7v_89Q/exec",

  // Lead qualification, in days before travel
  urgentBelowDays: 35,     // fewer than this = Urgent
  moderateUpToDays: 90,    // 35 to 90 days with no previous Schengen = Needs Preparation

  // Future watercolor travel catalogs. Add a link and its country card shows a "catalog" button.
  // Example: { "Spain": "catalogs/spain.pdf" }
  catalogs: {}
};
