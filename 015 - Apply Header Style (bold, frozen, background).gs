function styleHeader() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lc = sh.getLastColumn();
  if (lc === 0) return;
  const header = sh.getRange(1,1,1,lc);
  header.setFontWeight('bold').setBackground('#f2f2f2');
  sh.setFrozenRows(1);
}
