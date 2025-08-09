function flagOutliers() {
  const r = SpreadsheetApp.getActiveRange();
  const vals = r.getValues().flat().map(Number).filter(v=>!isNaN(v));
  const mean = vals.reduce((a,b)=>a+b,0)/vals.length || 0;
  const std = Math.sqrt(vals.reduce((a,b)=>a+Math.pow(b-mean,2),0)/Math.max(1,vals.length-1));
  for (let i=1; i<=r.getNumRows(); i++) {
    for (let j=1; j<=r.getNumColumns(); j++) {
      const v = Number(r.getCell(i,j).getValue());
      if (!isNaN(v) && std>0 && Math.abs((v-mean)/std) > 3) {
        r.getCell(i,j).setBackground('#ffe6e6');
      }
    }
  }
}
