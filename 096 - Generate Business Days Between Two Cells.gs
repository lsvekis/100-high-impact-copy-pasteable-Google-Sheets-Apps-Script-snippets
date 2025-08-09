function listBusinessDays() {
  const sh = SpreadsheetApp.getActiveSheet();
  const start = new Date(sh.getRange('B1').getValue());
  const end = new Date(sh.getRange('B2').getValue());
  const out = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate()+1)) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) out.push([new Date(d)]);
  }
  sh.getRange(2,4,out.length,1).setValues(out); // column D
}
