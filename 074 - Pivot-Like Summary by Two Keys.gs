function pivotTwoKeys() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  const data = sh.getDataRange().getValues();
  const head = data.shift();
  const colA = head.indexOf('Region');
  const colB = head.indexOf('Product');
  const colV = head.indexOf('Amount');

  const keysetA = new Set(), keysetB = new Set();
  const map = new Map();
  data.forEach(r=>{
    const a = r[colA], b = r[colB], v = Number(r[colV])||0;
    keysetA.add(a); keysetB.add(b);
    const key = a+'||'+b;
    map.set(key, (map.get(key)||0)+v);
  });

  const A = [...keysetA], B = [...keysetB];
  const out = SpreadsheetApp.getActive().getSheetByName('Pivot2') || SpreadsheetApp.getActive().insertSheet('Pivot2');
  out.clear();
  out.getRange(1,1,1,B.length+1).setValues([['Region/Prod', ...B]]);
  const rows = A.map(a => [a, ...B.map(b => map.get(a+'||'+b)||0)]);
  out.getRange(2,1,rows.length, rows[0].length).setValues(rows);
}
