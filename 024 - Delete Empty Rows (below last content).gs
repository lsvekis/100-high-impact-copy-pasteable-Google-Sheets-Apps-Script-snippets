function deleteEmptyRowsBelow() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lastRow = sh.getLastRow();
  const max = sh.getMaxRows();
  if (max > lastRow) sh.deleteRows(lastRow + 1, max - lastRow);
}
