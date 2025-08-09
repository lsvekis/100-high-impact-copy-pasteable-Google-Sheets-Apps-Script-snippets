function hideColumnsByHeaderNames() {
  const namesToHide = ['Internal Notes','Cost'];
  const sh = SpreadsheetApp.getActiveSheet();
  const head = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];
  head.forEach((h, i) => {
    if (namesToHide.includes(String(h))) sh.hideColumns(i+1);
  });
}
