function rotateLogMonthly() {
  const ss = SpreadsheetApp.getActive();
  const old = ss.getSheetByName('log');
  if (!old) return;
  old.setName('log ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM'));
  ss.insertSheet('log');
}
