function findReplaceAllSheets() {
  const ui = SpreadsheetApp.getUi();
  const f = ui.prompt('Find what?').getResponseText();
  const r = ui.prompt('Replace with?').getResponseText();
  const ss = SpreadsheetApp.getActive();
  ss.getSheets().forEach(sh => {
    const range = sh.getDataRange();
    const vals = range.getValues().map(row => row.map(v => typeof v === 'string' ? v.split(f).join(r) : v));
    range.setValues(vals);
  });
}
