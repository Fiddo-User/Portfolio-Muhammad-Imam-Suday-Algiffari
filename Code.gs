/**
 * Portfolio Dashboard Web App — Muhammad Imam Suday Algiffari (V2 Final)
 * Langsung memuat Portfolio_Imam_V2_Final.html (100% bebas error HtmlService)
 * dari Google Drive Anda dan sinkron ke Google Spreadsheet Anda.
 */

const INDEX_DRIVE_FILE_ID = '1YTX3YTM1qPC9Rw3A0KRizal4l1Pr2Za7';
const SPREADSHEET_ID = '1OO3A7pqCbsBkSBxXEiTO4JFcvIeXziq7LTxEF_win6Q';

function doGet() {
  var html = DriveApp.getFileById(INDEX_DRIVE_FILE_ID).getBlob().getDataAsString('UTF-8');
  return HtmlService.createHtmlOutput(html)
    .setTitle('MUHAMMAD IMAM SUDAY ALGIFFARI — Portfolio')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getPortfolioData() {
  try {
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    return {
      ok: true,
      updatedAt: new Date().toISOString(),
      ringkasan: readSheet_(ss, 'Ringkasan Profil'),
      pengalaman: readSheet_(ss, 'Pengalaman'),
      pendidikan: readSheet_(ss, 'Pendidikan'),
      proyek: readSheet_(ss, 'Proyek & Publikasi'),
      sertifikasi: readSheet_(ss, 'Sertifikasi'),
      keahlian: readSheet_(ss, 'Keahlian'),
      penghargaan: readSheet_(ss, 'Penghargaan & Minat')
    };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

function readSheet_(ss, name) {
  var sh = ss.getSheetByName(name);
  if (!sh) return [];
  var vals = sh.getDataRange().getDisplayValues();
  if (vals.length < 2) return [];
  var headers = vals[0].map(function (h) { return String(h).trim(); });
  var rows = [];
  for (var i = 1; i < vals.length; i++) {
    var first = String(vals[i][0] || '').trim();
    if (!first || first.toLowerCase().indexOf('total ') === 0) continue;
    var obj = {};
    for (var j = 0; j < headers.length; j++) obj[headers[j]] = String(vals[i][j] || '').trim();
    rows.push(obj);
  }
  return rows;
}
