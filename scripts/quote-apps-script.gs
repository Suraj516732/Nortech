/**
 * NORTECH quote → Google Sheet (Apps Script web app)
 *
 * Setup:
 * 1. Open your Sheet → Extensions → Apps Script
 * 2. Paste this file, replace SECRET below (same value as GOOGLE_SHEETS_SECRET in .env.local)
 * 3. Deploy → New deployment → Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web app URL into .env.local as GOOGLE_APPS_SCRIPT_URL
 * 5. After any code change: Deploy → Manage deployments → Edit → New version
 */

var SECRET = "CHANGE_ME_TO_A_LONG_RANDOM_STRING";
var HEADERS = [
  "Timestamp",
  "Form",
  "Intent",
  "Name",
  "Company",
  "Email",
  "Phone",
  "Country",
  "Product",
  "Grade",
  "Quantity",
  "Packing",
  "Message",
  "Consent",
];

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || "{}";
    var data = JSON.parse(raw);

    if (!data.secret || data.secret !== SECRET) {
      return json_({ ok: false, error: "Unauthorized" }, 401);
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    ensureHeaders_(sheet);

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.form || "",
      data.intent || "",
      data.name || "",
      data.company || "",
      data.email || "",
      data.phone || "",
      data.country || "",
      data.product || "",
      data.grade || "",
      data.quantity || "",
      data.packing || "",
      data.message || "",
      data.consent || "",
    ]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) }, 500);
  }
}

function doGet() {
  return json_({ ok: true, message: "NORTECH quote webhook is live. Use POST." });
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    return;
  }
  var first = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  if (!first[0]) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
