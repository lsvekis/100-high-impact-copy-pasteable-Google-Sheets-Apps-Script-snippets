function validateFromNamedRange() {
  const ss = SpreadsheetApp.getActive();
  const r = ss.getRangeByName('StatusList');
  if (!r) throw new Error('Named range "StatusList" not found.');
  const rule = SpreadsheetApp.newDataValidation().requireValueInRange(r, true).setAllowInvalid(false).build();
  SpreadsheetApp.getActiveRange().setDataValidation(rule);
}
