function appendSelectionToLog() {
  const ss = SpreadsheetApp.getActive();
  const log = ss.getSheetByName('log') || ss.insertSheet('log');
  const sel = SpreadsheetApp.getActiveRange();
  const vals = sel.getValues();
  vals.forEach(row => log.appendRow([new Date(), ...row]));
}
