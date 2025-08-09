function buildDataDictionary() {
  const sh = SpreadsheetApp.getActiveSheet();
  const headers = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];
  const dict = SpreadsheetApp.getActive().getSheetByName('Data Dictionary') || SpreadsheetApp.getActive().insertSheet('Data Dictionary');
  dict.clear();
  dict.getRange(1,1,1,3).setValues([['Field','Type','Description']]).setFontWeight('bold');
  const rows = headers.map(h => [h, 'string|number|date', 'Describe this field...']);
  dict.getRange(2,1,rows.length,3).setValues(rows);
}
