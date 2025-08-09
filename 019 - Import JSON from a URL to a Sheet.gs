function importJsonToSheet() {
  const url = 'https://example.com/api/items'; // change me
  const resp = UrlFetchApp.fetch(url, {muteHttpExceptions:true});
  const json = JSON.parse(resp.getContentText());
  const ss = SpreadsheetApp.getActive();
  const sh = ss.insertSheet('Import JSON');
  if (!Array.isArray(json) || json.length === 0) {
    sh.getRange(1,1).setValue('No data');
    return;
  }
  const headers = Object.keys(json[0]);
  sh.getRange(1,1,1,headers.length).setValues([headers]);
  const rows = json.map(o => headers.map(h => o[h]));
  sh.getRange(2,1,rows.length,headers.length).setValues(rows);
}
