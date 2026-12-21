/**
 * @OnlyCurrentDoc
 *
 * Wishes for the wedding site, kept in this Google Sheet.
 * The page reads the wishes with GET and adds one with POST. Each wish is a row: Time, Name, Wish, Hide, ID.
 * Tick "Hide" (or delete the row) to take a wish off the site; it goes within a minute.
 *
 * Setup, once:
 *   1. Make a new Google Sheet. Extensions > Apps Script. Replace what is there with this file. Save.
 *   2. Choose "setup" in the function list at the top and press Run. Allow access when asked
 *      (Google says the app isn't verified, since it is your own: Advanced > Go to ... (unsafe) > Allow).
 *      This makes a "Wishes" tab with the headings and tick boxes.
 *   3. Deploy > New deployment > Select type: Web app. Execute as: Me. Who has access: Anyone. Deploy.
 *   4. Copy the Web app URL (it ends in /exec). The page needs it.
 * After changing this file, use Deploy > Manage deployments > Edit > Version: New version, so the URL stays the same.
 */
const TAB = 'Wishes';
const MAX_NAME = 40, MAX_MSG = 300;
const PER_MINUTE = 20;           // at most this many wishes a minute across the whole site, against floods

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB, 0);
  sh.getRange(1, 1, 1, 5).setValues([['Time', 'Name', 'Wish', 'Hide', 'ID']]).setFontWeight('bold');
  sh.setFrozenRows(1);
  sh.setColumnWidth(1, 150); sh.setColumnWidth(2, 160); sh.setColumnWidth(3, 480); sh.setColumnWidth(4, 60); sh.setColumnWidth(5, 90);
  sh.getRange('C:C').setWrap(true);
  sh.getRange('D2:D').setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().build());
}

/* every wish not hidden, newest first; kept for a minute so a busy day doesn't read the sheet on every visit */
function doGet() {
  const cache = CacheService.getScriptCache();
  let out = cache.get('wishes');
  if (!out) {
    out = JSON.stringify({ ok: true, wishes: read_() });
    if (out.length < 90000) cache.put('wishes', out, 60);
  }
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

/* the page sends {name, msg, website} as text/plain JSON (so the browser needs no extra permission check) */
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad' }); }
  if (d.website) return json_({ ok: true });                    // the hidden box only bots fill in
  const name = clean_(d.name, MAX_NAME), msg = clean_(d.msg, MAX_MSG);
  if (!name || msg.length < 2) return json_({ ok: false, error: 'empty' });
  /* no links: http, www, or something.com (lowercase only, so "See you.In Udaipur" typed without a space still goes through) */
  const text = name + ' ' + msg;
  if (/https?:|www\./i.test(text) || /\b[a-z0-9-]+\.(com|net|org|in|co|io|ru|xyz|info|biz|link|site|top)\b/.test(text)) return json_({ ok: false, error: 'link' });
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    const cache = CacheService.getScriptCache(), minute = 'rate' + Math.floor(Date.now() / 60000);
    const n = Number(cache.get(minute) || 0);
    if (n >= PER_MINUTE) return json_({ ok: false, error: 'busy' });
    cache.put(minute, String(n + 1), 120);
    const t = new Date(), id = Utilities.getUuid().slice(0, 8);
    sheet_().appendRow([t, safe_(name), safe_(msg), false, id]);
    cache.remove('wishes');
    return json_({ ok: true, wish: { id: id, name: name, msg: msg, t: t.getTime() } });
  } finally {
    lock.releaseLock();
  }
}

function read_() {
  const sh = sheet_(), last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, 5).getValues()
    .filter(r => r[1] && r[2] && r[3] !== true)
    .map(r => ({ id: String(r[4] || ''), name: String(r[1]), msg: String(r[2]), t: r[0] instanceof Date ? r[0].getTime() : 0 }))
    .sort((a, b) => b.t - a.t);
}
function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(TAB) || (setup(), ss.getSheetByName(TAB));
}
/* trim, squash runs of spaces and blank lines, cut to length */
function clean_(s, max) {
  return String(s == null ? '' : s).replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
}
/* a cell that starts with = + - or @ would be read by Sheets as a formula; a leading ' keeps it as plain text */
function safe_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
