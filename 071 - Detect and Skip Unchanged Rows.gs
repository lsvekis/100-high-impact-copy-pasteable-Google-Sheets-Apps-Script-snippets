function updateOnlyChanged() {
  const sh = SpreadsheetApp.getActiveSheet();
  const data = sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).getValues();
  const changes = [];
  data.forEach((r,i) => {
    if (String(r[1]).trim() !== String(r[2]).trim()) {
      r[3] = 'Updated';
      changes.push({row:i+2, rowData:r});
    }
  });
  changes.forEach(o => sh.getRange(o.row,1,1,data[0].length).setValues([o.rowData]));
}
