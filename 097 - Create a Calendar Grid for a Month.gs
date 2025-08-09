function buildMonthCalendar() {
  const sh = SpreadsheetApp.getActiveSheet();
  const year = Number(sh.getRange('B1').getValue());
  const month = Number(sh.getRange('B2').getValue()) - 1;
  const first = new Date(year, month, 1);
  const start = new Date(first);
  start.setDate(first.getDate() - ((first.getDay()+6)%7)); // start Monday
  const grid = [];
  for (let r=0; r<6; r++) {
    const row = [];
    for (let c=0; c<7; c++) {
      row.push(new Date(start));
      start.setDate(start.getDate()+1);
    }
    grid.push(row);
  }
  const out = sh.getRange('E2:K7');
  out.setNumberFormat('d'); out.setValues(grid);
  sh.getRange('E1:K1').setValues([['Mon','Tue','Wed','Thu','Fri','Sat','Sun']]).setFontWeight('bold');
}
