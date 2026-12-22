/**
 * MUNDO GATE: saves website leads in the "Travel Leads" tab.
 * Columns are found by their names, so you can move them around freely.
 * Setup steps are in README.md.
 */
const SHEET_ID = "PUT-YOUR-SHEET-ID-HERE"; // the long part of the sheet's link
const SHEET_NAME = "Travel Leads";
const NAME_COLUMN = "Full Name";

/** Answers with no column of their own go into the notes. Add a column with one of these names and it is used instead. */
const EXTRAS = [
  ["Visa Type", "visa_type"], ["Previous Schengen", "prev_schengen"], ["Valid Passport", "valid_passport"],
  ["Travelers", "travelers_count"], ["Governorate", "governorate"], ["Email", "email"], ["File Status", "lead_segment"]
];
/** Spelled exactly like the "Visa Type" dropdown in the sheet. */
const WORDS = { tourist: "Schengen tourist", business: "Schengen business", digital_nomad_spain: "Spain digital nomad", yes: "Yes", no: "No" };

/** Run once from the editor: gives permission and checks the column names. Changes nothing in the sheet. */
function setup() {
  const t = table();
  console.log("Header is in row " + t.header + ". Columns found: " + Object.keys(t.cols).join(", "));
}

/** Open the /exec link in a browser to check that the deployment is live. */
function doGet() {
  return reply({ ok: true, message: "Mundo Gate form is connected" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    if (!data.full_name || !/^[1-9]\d{7,14}$/.test(String(data.whatsapp))) throw new Error("Invalid lead");
    if (["Ready", "Needs Preparation", "Urgent"].indexOf(data.lead_segment) < 0) throw new Error("Invalid segment");
    const refused = save(data);
    return reply(refused.length ? { ok: true, refused: refused } : { ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function save(data) {
  const t = table(), sheet = t.sheet, cols = t.cols;
  const names = sheet.getRange(t.header + 1, cols[NAME_COLUMN], sheet.getMaxRows() - t.header, 1).getDisplayValues();
  let used = names.length;
  while (used > 0 && !names[used - 1][0].trim()) used--;
  const row = t.header + 1 + used;
  if (row >= sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 5);

  // If the table refuses a value, it goes into the notes, so nothing a client wrote is lost.
  const refused = [];
  const put = function (name, value) {
    if (!cols[name] || value === "" || value === undefined || value === null) return;
    try {
      sheet.getRange(row, cols[name]).setValue(value);
      SpreadsheetApp.flush();
    } catch (err) {
      refused.push({ column: name, value: value, error: String(err.message || err) });
    }
  };
  const zone = sheet.getParent().getSpreadsheetTimeZone();
  const day = function (text) { return Utilities.parseDate(text, zone, "yyyy-MM-dd"); };
  const travel = /^\d{4}-\d{2}-\d{2}$/.test(data.travel_date) ? data.travel_date : "";

  sheet.getRange(row, cols[NAME_COLUMN]).setValue(clean(data.full_name));
  put("Phone Number", String(data.whatsapp));
  put("Country of Interest", clean(data.country));
  put("Intended Travel Date", travel && day(travel));
  if (travel && cols["Intended Travel Date"]) {
    const at = sheet.getRange(row, cols["Intended Travel Date"]).getA1Notation();
    put("Days Until Travel", "=IF(" + at + '="","",DAYS(' + at + ",TODAY()))"); // stays blank when the table copies it to an empty row
  }
  put("Lead Status", "New Lead");
  put("Submission Date", day(Utilities.formatDate(new Date(), zone, "yyyy-MM-dd")));

  const notes = [String(data.notes || "").trim()];
  EXTRAS.forEach(function (x) {
    const raw = data[x[1]], value = WORDS[raw] || raw;
    if (value === "" || value === undefined || value === null) return;
    if (cols[x[0]]) put(x[0], clean(value)); else notes.push(x[0] + ": " + value);
  });
  refused.forEach(function (x) { notes.push(x.column + ": " + x.value); });
  put("Brief Notes or Questions About Your Case", clean(notes.filter(String).join(" | ")));

  sheet.insertRowAfter(row); // keeps empty rows inside the table, so its colours and dropdowns continue
  return refused.map(function (x) { return x.column + ": " + x.error; });
}

/** Finds the tab, the header row and the position of every named column. */
function table() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error('Tab "' + SHEET_NAME + '" not found');
  const top = sheet.getRange(1, 1, Math.min(30, sheet.getMaxRows()), sheet.getMaxColumns()).getDisplayValues();
  for (let r = 0; r < top.length; r++) {
    const heads = top[r].map(function (h) { return h.trim(); });
    if (heads.indexOf(NAME_COLUMN) < 0) continue;
    const cols = {};
    heads.forEach(function (h, i) { if (h && !cols[h]) cols[h] = i + 1; });
    return { sheet: sheet, header: r + 1, cols: cols };
  }
  throw new Error('Column "' + NAME_COLUMN + '" not found');
}

/** Trims long values and stops text such as "=IMPORTXML(...)" from running as a formula. */
function clean(v) {
  const s = String(v === undefined || v === null ? "" : v).slice(0, 2000);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
