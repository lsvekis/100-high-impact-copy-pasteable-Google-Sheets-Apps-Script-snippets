function nameSelection() {
  const r = SpreadsheetApp.getActiveRange();
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt('Enter a name for this range:');
  if (res.getSelectedButton() !== ui.Button.OK) return;
  SpreadsheetApp.getActive().setNamedRange(res.getResponseText(), r);
}
