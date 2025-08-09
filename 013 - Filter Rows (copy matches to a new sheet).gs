function filterToNewSheet() {
  const sh = SpreadsheetApp.getActiveSheet();
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt('Filter: keep rows where Column A equals…', ui.ButtonSet.OK_CANCEL);
  if (res.getSelectedButton() !== ui.Button.OK) return;
  const match = res.getResponseText();

  const data = sh.getDataRange().getValues();
  const header = data.shift();
  const filtered = data.filter(r => String(r[0]) === match);

  const out = SpreadsheetApp.getActive().insertSheet('Filtered ' + match);
  out.getRange(1,1,1,header.length).setValues([header]);
  if (filtered.length) out.getRange(2,1,filtered.length,header.length).setValues(filtered);
}
