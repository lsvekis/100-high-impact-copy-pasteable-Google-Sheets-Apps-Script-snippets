function deleteSheetsExcept() {
  const keep = new Set(['Index','Template','Data','KPIs']); // edit me
  const ss = SpreadsheetApp.getActive();
  ss.getSheets().forEach(sh => {
    if (!keep.has(sh.getName())) ss.deleteSheet(sh);
  });
}
