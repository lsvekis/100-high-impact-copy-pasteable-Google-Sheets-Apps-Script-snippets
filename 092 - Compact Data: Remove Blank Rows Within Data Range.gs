function compactRemoveBlankRows() {
  const sh = SpreadsheetApp.getActiveSheet();
  const range = sh.getDataRange();
  const data = range.getValues();
  const header = data.shift();
  const filtered = data.filter(r => r.some(c => c !== '' && c !== null));
  sh.clearContents();
  sh.getRange(1,1,1,header.length).setValues([header]);
  if (filtered.length) sh.getRange(2,1,filtered.length,header.length).setValues(filtered);
}
