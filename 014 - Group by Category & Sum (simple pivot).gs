function groupByFirstColumnSumSecond() {
  const sh = SpreadsheetApp.getActiveSheet();
  const rows = sh.getDataRange().getValues();
  const header = rows.shift();
  const map = new Map();
  rows.forEach(r => {
    const key = r[0];
    const val = Number(r[1]) || 0;
    map.set(key, (map.get(key) || 0) + val);
  });

  const out = SpreadsheetApp.getActive().insertSheet('Grouped Summary');
  out.getRange(1,1,1,2).setValues([['Category','Sum']]);
  const arr = [...map.entries()];
  if (arr.length) out.getRange(2,1,arr.length,2).setValues(arr);
}
