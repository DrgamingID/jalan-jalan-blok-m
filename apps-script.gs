// Tempel di Google Sheets: Extensions > Apps Script, lalu deploy sebagai Web app.
// Setiap jawaban dari website jadi satu baris baru.

const COLUMNS = [
  ["waktu", "Waktu kirim"],
  ["berangkat", "Jam berangkat"],
  ["naik", "Naik apa"],
  ["siang", "Makan siang"],
  ["sore", "Jajan sore"],
  ["malam", "Makan malam"],
  ["photobooth", "Photobooth"],
  ["nonton", "Nonton"],
  ["id", "ID"],
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS.map((c) => c[1]));
      sheet.setFrozenRows(1);
    }
    const data = e.parameter;
    // Kirim ulang dengan ID yang sama tidak dicatat dua kali
    const ids = sheet.getRange(1, COLUMNS.length, sheet.getLastRow(), 1).getValues().flat();
    if (ids.indexOf(data.id) === -1) {
      sheet.appendRow(COLUMNS.map(([key]) => (key === "waktu" ? new Date() : safe(data[key]))));
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Teks yang diawali = + - @ tidak boleh dibaca sebagai rumus
function safe(value) {
  const text = String(value || "").slice(0, 500);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
