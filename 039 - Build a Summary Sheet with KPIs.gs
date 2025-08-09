function buildKPIs() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  const data = sh.getDataRange().getValues();
  const head = data.shift();
  const amountIdx = head.indexOf('Amount');
  const cnt = data.length;
  const sum = data.reduce((a,r)=>a+(Number(r[amountIdx])||0),0);
  const avg = cnt ? sum/cnt : 0;

  const out = SpreadsheetApp.getActive().getSheetByName('KPIs') || SpreadsheetApp.getActive().insertSheet('KPIs');
  out.clear();
  out.getRange('A1:B3').setValues([['Metric','Value'],['Count',cnt],['Total',sum]]);
  out.getRange('A4:B4').setValues([['Average',avg]]);
}
