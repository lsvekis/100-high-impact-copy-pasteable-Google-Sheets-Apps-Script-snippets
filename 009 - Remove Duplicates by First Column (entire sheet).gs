function removeDuplicatesByFirstColumn() {
  const sh = SpreadsheetApp.getActiveSheet();
  const data = sh.getDataRange().getValues();
  const header = data.shift();
  const seen = new Set();
  const filtered = data.filter(r => {
    const key = r[0];
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  sh.clearContents();
  sh.getRange(1,1,1,header.length).setValues([header]);
  if (filtered.length) sh.getRange(2,1,filtered.length,header.length).setValues(filtered);
}
