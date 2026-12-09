/**
 * Art Sale Register: online backup.
 * Paste this into Extensions > Apps Script of a Google Sheet, then deploy it as a web app.
 * Each completed sale from the register arrives as one row per piece in the "Sales" tab.
 * The register also loads its catalog (artists and prices) from the "Catalog" tab.
 *
 * STEP 1: change the passcode below to your own (letters and numbers, no spaces needed).
 * Everyone using the register types this same passcode to unlock it.
 * Anything sent without the right passcode is rejected.
 */
const PASSCODE = 'change-this-code';

const HEADERS = ['Received', 'Register', 'Sale event', 'Sale #', 'Sale time', 'Status',
  'SKU', 'Title', 'Artist', 'Short Center role', 'Medium', 'Price', 'Payment method',
  'Sale total', 'Tax', 'No label', 'Key'];

function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return reply({ ok: false, error: 'bad-request' }); }
  if (PASSCODE === 'change-this-code') return reply({ ok: false, error: 'passcode-not-set' });
  if (String(data.code || '') !== PASSCODE) return reply({ ok: false, error: 'wrong-passcode' });
  if (data.check) return reply({ ok: true });
  if (data.getCatalog) {
    const cat = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Catalog');
    if (!cat) return reply({ ok: false, error: 'no-catalog-tab' });
    return reply({ ok: true, catalog: cat.getDataRange().getDisplayValues() });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName('Sales');
    if (!sh) sh = ss.insertSheet('Sales');
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    // Skip anything already received (the register retries when offline).
    const keyCol = HEADERS.length;
    if (data.key && sh.getLastRow() > 1) {
      const found = sh.getRange(2, keyCol, sh.getLastRow() - 1, 1)
        .createTextFinder(data.key).matchEntireCell(true).findNext();
      if (found) return reply({ ok: true, duplicate: true });
    }
    const now = new Date();
    const rows = (data.rows || []).map(function (r) {
      return [now, data.device || '', data.sale || '', r.sale, r.time ? new Date(r.time) : '',
        r.event, r.sku, r.title, r.artist, r.role, r.medium, r.price, r.method,
        r.total, r.tax, r.manual ? 'Yes' : '', data.key || ''];
    });
    if (rows.length) {
      sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
      sh.getRange(2, 12, sh.getLastRow() - 1, 1).setNumberFormat('$#,##0.00');
      sh.getRange(2, 14, sh.getLastRow() - 1, 2).setNumberFormat('$#,##0.00');
    }
    return reply({ ok: true, added: rows.length });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return reply({ ok: true, message: 'Art Sale Register backup is running.' });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
