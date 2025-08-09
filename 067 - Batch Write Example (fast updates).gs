function batchUpdateExample() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lr = sh.getLastRow(), lc = sh.getLastColumn();
  const values = sh.getRange(2,1,lr-1,lc).getValues();
  const out = values.map(row => row.map(v => typeof v==='string' ? v.trim() : v));
  sh.getRange(2,1,out.length,lc).setValues(out);
}
