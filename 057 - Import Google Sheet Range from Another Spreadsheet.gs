function importFromAnotherSpreadsheet() {
  const sourceId = 'SOURCE_SPREADSHEET_ID';
  const sourceRangeA1 = 'Sheet1!A1:D100';
  const values = SpreadsheetApp.openById(sourceId).getSheetByName('Sheet1').getRange('A1:D100').getValues();
  const dest = SpreadsheetApp.getActive().getSheetByName('Imported') || SpreadsheetApp.getActive().insertSheet('Imported');
  dest.clear();
  dest.getRange(1,1,values.length,values[0].length).setValues(values);
}
