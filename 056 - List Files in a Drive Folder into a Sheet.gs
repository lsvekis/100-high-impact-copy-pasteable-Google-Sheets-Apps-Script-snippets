function listFolderFiles() {
  const folderId = 'YOUR_FOLDER_ID';
  const folder = DriveApp.getFolderById(folderId);
  const files = folder.getFiles();
  const sh = SpreadsheetApp.getActive().insertSheet('Folder List');
  sh.getRange('A1:C1').setValues([['Name','URL','Last Updated']]).setFontWeight('bold');
  let r = 2;
  while (files.hasNext()) {
    const f = files.next();
    sh.getRange(r,1,1,3).setValues([[f.getName(), f.getUrl(), f.getLastUpdated()]]);
    r++;
  }
}
