function clearWeekly() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Weekly');
  sh.getRange('B2:F1000').clearContent();
}
