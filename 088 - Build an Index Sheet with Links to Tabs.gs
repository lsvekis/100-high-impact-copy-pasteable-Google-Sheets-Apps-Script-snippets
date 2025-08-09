function buildSheetIndex() {
  const ss = SpreadsheetApp.getActive();
  const idx = ss.getSheetByName('Index') || ss.insertSheet('Index');
  idx.clear();
  idx.getRange('A1:B1').setValues([['Sheet Name','Link']]).setFontWeight('bold');
  const rows = ss.getSheets().filter(s=>s.getName()!=='Index').map(s => [s.getName(), `=HYPERLINK("#gid=${s.getSheetId()}", "Open")`]);
  if (rows.length) idx.getRange(2,1,rows.length,2).setValues(rows);
}
