function rolling7Day() {
  const dataSh = SpreadsheetApp.getActive().getSheetByName('Data');
  const rows = dataSh.getDataRange().getValues();
  const head = rows.shift();
  const dateIdx = head.indexOf('Date');
  const amtIdx = head.indexOf('Amount');
  const cutoff = Date.now() - 7*86400000;

  const sum = rows.reduce((a,r)=>{
    const d = r[dateIdx] instanceof Date ? r[dateIdx].getTime() : 0;
    if (d >= cutoff) a += Number(r[amtIdx])||0;
    return a;
  }, 0);

  const out = SpreadsheetApp.getActive().getSheetByName('Rolling') || SpreadsheetApp.getActive().insertSheet('Rolling');
  out.getRange('A1:B1').setValues([['Metric','Value']]);
  out.getRange('A2:B2').setValues([['Last 7 days total', sum]]);
}
