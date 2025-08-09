function promptAndAppend() {
  const ui = SpreadsheetApp.getUi();
  const name = ui.prompt('Enter Name').getResponseText();
  const email = ui.prompt('Enter Email').getResponseText();
  const sh = SpreadsheetApp.getActive().getSheetByName('Intake') || SpreadsheetApp.getActive().insertSheet('Intake');
  if (sh.getLastRow() === 0) sh.getRange(1,1,1,3).setValues([['Timestamp','Name','Email']]);
  sh.appendRow([new Date(), name, email]);
}
