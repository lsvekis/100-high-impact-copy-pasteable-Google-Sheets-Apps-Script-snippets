function exportEachSheetAsCSV() {
  const ss = SpreadsheetApp.getActive();
  ss.getSheets().forEach(sh => {
    const data = sh.getDataRange().getValues()
      .map(row => row.map(v => {
        v = v==null?'':String(v);
        return /[",\n]/.test(v) ? `"${v.replace(/"/g,'""')}"` : v;
      }).join(',')).join('\n');
    DriveApp.createFile(`${sh.getName()}.csv`, data, MimeType.CSV);
  });
}
