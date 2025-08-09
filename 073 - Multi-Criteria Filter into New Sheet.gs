function filterMulti() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Data');
  const rows = sh.getDataRange().getValues();
  const head = rows.shift();
  const idxStatus = head.indexOf('Status');
  const idxOwner = head.indexOf('Owner');

  const matches = rows.filter(r => (r[idxStatus]==='Open' || r[idxStatus]==='In Progress') && r[idxOwner]==='Lars');
  const out = SpreadsheetApp.getActive().getSheetByName('Filtered Multi') || SpreadsheetApp.getActive().insertSheet('Filtered Multi');
  out.clear(); out.getRange(1,1,1,head.length).setValues([head]);
  if (matches.length) out.getRange(2,1,matches.length,head.length).setValues(matches);
}
