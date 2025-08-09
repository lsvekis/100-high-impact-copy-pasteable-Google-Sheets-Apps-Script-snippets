function mergeAllSheets() {
  const ss = SpreadsheetApp.getActive();
  const out = ss.getSheetByName('All Data') || ss.insertSheet('All Data');
  out.clear();
  let writeRow = 1;
  ss.getSheets().forEach(sh => {
    if (sh.getName() === 'All Data') return;
    const values = sh.getDataRange().getValues();
    out.getRange(writeRow,1,values.length,values[0].length).setValues(values);
    writeRow += values.length;
  });
}
