function importCSVsFromFolder() {
  const folderId = 'YOUR_FOLDER_ID';
  const folder = DriveApp.getFolderById(folderId);
  const ss = SpreadsheetApp.getActive();
  const files = folder.getFilesByType(MimeType.CSV);
  while (files.hasNext()) {
    const f = files.next();
    const sh = ss.insertSheet(f.getName().replace(/\.csv$/i,''));
    const csv = Utilities.parseCsv(f.getBlob().getDataAsString());
    sh.getRange(1,1,csv.length,csv[0].length).setValues(csv);
  }
}
