function zebraStripe() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lr = sh.getLastRow(), lc = sh.getLastColumn();
  const rng = sh.getRange(2,1,Math.max(0,lr-1),lc);
  rng.setBackground(null);
  for (let r = 2; r <= lr; r+=2) {
    sh.getRange(r,1,1,lc).setBackground('#f7f7f7');
  }
}
