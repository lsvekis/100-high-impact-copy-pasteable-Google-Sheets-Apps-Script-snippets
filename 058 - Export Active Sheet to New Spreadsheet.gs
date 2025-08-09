function exportActiveToNewSpreadsheet() {
  const sh = SpreadsheetApp.getActiveSheet();
  const temp = SpreadsheetApp.create(sh.getName() + ' Export');
  const dst = temp.getSheets()[0];
  dst.clear();
  const vals = sh.getDataRange().getValues();
  dst.getRange(1,1,vals.length,vals[0].length).setValues(vals);
  SpreadsheetApp.getUi().alert('Created: ' + temp.getUrl());
}
