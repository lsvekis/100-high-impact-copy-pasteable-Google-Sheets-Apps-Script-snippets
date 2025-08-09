function bucketize() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lr = sh.getLastRow();
  const amtCol = 2;
  const outCol = 3;
  const vals = sh.getRange(2,amtCol,lr-1,1).getValues().map(r=>{
    const v = Number(r[0])||0;
    return [v<50 ? 'Low' : v<200 ? 'Medium' : 'High'];
  });
  sh.getRange(2,outCol,vals.length,1).setValues(vals);
}
