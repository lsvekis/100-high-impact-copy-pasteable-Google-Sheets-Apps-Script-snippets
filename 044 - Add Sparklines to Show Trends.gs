function addSparklines() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lr = sh.getLastRow();
  if (lr < 3) return;
  for (let r=2; r<=lr; r++) {
    sh.getRange(r,3).setFormula(`=SPARKLINE(B$2:B${r})`);
  }
}
