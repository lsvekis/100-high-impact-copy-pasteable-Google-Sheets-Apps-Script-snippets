function validateNumbersOnly() {
  const r = SpreadsheetApp.getActiveRange();
  const values = r.getValues();
  const bad = [];
  values.forEach((row,i) => row.forEach((v,j)=>{ if (v!=='' && isNaN(Number(v))) bad.push(r.getCell(i+1,j+1).getA1Notation()); }));
  if (bad.length) SpreadsheetApp.getUi().alert('Non-numeric cells: ' + bad.join(', '));
}
