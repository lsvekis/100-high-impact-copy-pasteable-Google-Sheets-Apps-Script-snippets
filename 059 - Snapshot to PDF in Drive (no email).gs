function saveActiveSheetAsPdf() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getActiveSheet();
  const url = `https://docs.google.com/spreadsheets/d/${ss.getId()}/export?format=pdf&gid=${sh.getSheetId()}`;
  const blob = UrlFetchApp.fetch(url, {headers: {'Authorization':'Bearer ' + ScriptApp.getOAuthToken()}}).getBlob()
    .setName(sh.getName() + '.pdf');
  DriveApp.createFile(blob);
}
