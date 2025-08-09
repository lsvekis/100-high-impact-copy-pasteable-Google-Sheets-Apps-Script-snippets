function makeReviewChecklist() {
  const sh = SpreadsheetApp.getActive().insertSheet('Review Checklist');
  sh.getRange('A1:C1').setValues([['Task','Owner','Done?']]).setFontWeight('bold');
  sh.getRange('A2:A10').setValues([['Data validated'],['Headers styled'],['No duplicates'],['Formulas checked'],['Permissions set'],['KPIs built'],['Chart updated'],['Archive done'],['Backup taken'],['Notes added']]);
  const rule = SpreadsheetApp.newDataValidation().requireCheckbox().build();
  sh.getRange('C2:C10').setDataValidation(rule);
}
