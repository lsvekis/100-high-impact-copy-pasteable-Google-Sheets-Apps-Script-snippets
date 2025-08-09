function splitNames() {
  const r = SpreadsheetApp.getActiveRange();
  const vals = r.getValues().map(row => {
    const name = row[0] ? String(row[0]).trim() : '';
    const parts = name.split(/\s+/);
    const first = parts.shift() || '';
    const last = parts.join(' ');
    return [first, last];
  });
  r.offset(0,1,vals.length,2).setValues(vals);
}
