function unhideAll() {
  const sh = SpreadsheetApp.getActiveSheet();
  sh.showColumns(1, sh.getMaxColumns());
  sh.showRows(1, sh.getMaxRows());
}
