function freezeTopNAllSheets() {
  const ui = SpreadsheetApp.getUi();
  const n = Number(ui.prompt('Freeze how many header rows?').getResponseText()) || 1;
  SpreadsheetApp.getActive().getSheets().forEach(sh => sh.setFrozenRows(n));
}
