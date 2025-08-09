function addDropdownValidation() {
  const sh = SpreadsheetApp.getActiveSheet();
  const r = SpreadsheetApp.getActiveRange();
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Open','In Progress','Done'], true)
    .setAllowInvalid(false)
    .build();
  r.setDataValidation(rule);
}
