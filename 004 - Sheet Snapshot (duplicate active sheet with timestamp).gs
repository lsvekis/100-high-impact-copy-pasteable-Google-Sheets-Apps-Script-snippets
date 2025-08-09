function snapshotActiveSheet() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const name = sheet.getName() + ' Snapshot ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  sheet.copyTo(SpreadsheetApp.getActive()).setName(name);
}
