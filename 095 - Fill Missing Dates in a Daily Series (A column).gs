function fillMissingDatesDaily() {
  const sh = SpreadsheetApp.getActiveSheet();
  const dates = sh.getRange(2,1,sh.getLastRow()-1,1).getValues().map(r=>r[0]).filter(Boolean).sort((a,b)=>a-b);
  if (!dates.length) return;
  const start = new Date(dates[0]), end = new Date(dates[dates.length-1]);
  const set = new Set(dates.map(d=>new Date(d).toDateString()));
  const fill = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate()+1)) {
    if (!set.has(d.toDateString())) fill.push([new Date(d)]);
  }
  if (fill.length) sh.getRange(sh.getLastRow()+1,1,fill.length,1).setValues(fill);
}
