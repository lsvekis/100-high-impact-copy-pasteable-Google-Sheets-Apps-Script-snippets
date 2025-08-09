function clearConditionalFormatting() {
  const sh = SpreadsheetApp.getActiveSheet();
  sh.setConditionalFormatRules([]);
}
