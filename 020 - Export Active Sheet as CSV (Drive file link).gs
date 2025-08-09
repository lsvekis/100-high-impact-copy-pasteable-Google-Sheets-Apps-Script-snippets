function exportActiveSheetCSV() {
  const sh = SpreadsheetApp.getActiveSheet();
  const csv = sh.getDataRange().getValues()
    .map(row => row.map(v => {
      v = (v===null || v===undefined) ? '' : String(v);
      return /[",\n]/.test(v) ? `"${v.replace(/"/g,'""')}"` : v;
    }).join(','))
    .join('\n');

  const file = DriveApp.createFile(sh.getName() + '.csv', csv, MimeType.CSV);
  SpreadsheetApp.getUi().alert('CSV created: ' + file.getUrl());
}
