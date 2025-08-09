function cleanSelection() {
  const r = SpreadsheetApp.getActiveRange();
  const values = r.getValues().map(row =>
    row.map(v => (typeof v === 'string' ? v.trim().replace(/\s+/g,' ') : v))
  );
  r.setValues(values);
}
