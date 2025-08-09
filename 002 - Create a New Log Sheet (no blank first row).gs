function ensureLogSheet() {
  const ss = SpreadsheetApp.getActive();
  let log = ss.getSheetByName('log');
  if (!log) {
    log = ss.insertSheet('log');
    log.getRange(1,1).setValue('Timestamp');
    log.getRange(1,2).setValue('Message');
  }
  return log;
}
