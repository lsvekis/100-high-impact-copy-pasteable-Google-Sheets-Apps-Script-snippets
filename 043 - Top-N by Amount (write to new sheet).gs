function topN() {
  const N = 10;
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  const data = sh.getDataRange().getValues();
  const head = data.shift();
  const amtIdx = head.indexOf('Amount');
  data.sort((a,b)=>(Number(b[amtIdx])||0)-(Number(a[amtIdx])||0));
  const out = SpreadsheetApp.getActive().getSheetByName('TopN') || SpreadsheetApp.getActive().insertSheet('TopN');
  out.clear();
  out.getRange(1,1,1,head.length).setValues([head]);
  out.getRange(2,1,Math.min(N,data.length),head.length).setValues(data.slice(0,N));
}
