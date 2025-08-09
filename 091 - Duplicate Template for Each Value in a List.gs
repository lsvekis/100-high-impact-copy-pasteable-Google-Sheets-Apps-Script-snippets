function duplicateTemplateForList() {
  const ss = SpreadsheetApp.getActive();
  const template = ss.getSheetByName('Template');
  const listing = ss.getSheetByName('Names');
  const names = listing.getRange(2,1,listing.getLastRow()-1,1).getValues().map(r=>String(r[0])).filter(Boolean);
  names.forEach(n => {
    const copy = template.copyTo(ss);
    copy.setName(n.substring(0, 99));
    copy.getRange('B1').setValue(n);
  });
}
