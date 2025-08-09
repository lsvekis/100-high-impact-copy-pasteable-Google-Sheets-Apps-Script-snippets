function fillDownLastRow() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lastRow = sh.getLastRow();
  if (lastRow <= 1) return;
  const source = sh.getRange(lastRow - 1, 1, 1, sh.getLastColumn());
  const target = sh.getRange(lastRow, 1, 1, sh.getLastColumn());
  source.copyTo(target, {contentsOnly:false});
}
