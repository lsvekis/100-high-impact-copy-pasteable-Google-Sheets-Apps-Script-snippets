function onFormSubmit(e) {
  const ss = SpreadsheetApp.getActive();
  const master = ss.getSheetByName('Master') || ss.insertSheet('Master');
  const row = e.values; // includes timestamp
  master.appendRow(row);
}
