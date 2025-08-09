function autoResizeAllColumns() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lc = sh.getLastColumn();
  for (let c = 1; c <= lc; c++) sh.autoResizeColumn(c);
}
