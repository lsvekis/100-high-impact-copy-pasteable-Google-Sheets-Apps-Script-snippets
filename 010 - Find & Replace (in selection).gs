function findReplaceInSelection() {
  const ui = SpreadsheetApp.getUi();
  const resFind = ui.prompt('Find text', ui.ButtonSet.OK_CANCEL);
  if (resFind.getSelectedButton() !== ui.Button.OK) return;
  const resReplace = ui.prompt('Replace with', ui.ButtonSet.OK_CANCEL);
  if (resReplace.getSelectedButton() !== ui.Button.OK) return;

  const find = resFind.getResponseText();
  const replace = resReplace.getResponseText();

  const rng = SpreadsheetApp.getActiveRange();
  const vals = rng.getValues().map(row => row.map(v =>
    (typeof v === 'string') ? v.split(find).join(replace) : v
  ));
  rng.setValues(vals);
}
