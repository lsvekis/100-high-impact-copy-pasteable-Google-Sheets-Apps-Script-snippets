function onFormSubmitValidate(e) {
  const sh = e.range.getSheet();
  const row = sh.getRange(e.range.getRow(), 1, 1, sh.getLastColumn()).getValues()[0];
  const requiredCols = [2,3];
  const missing = requiredCols.filter(c => !row[c-1]);
  if (missing.length) {
    sh.getRange(e.range.getRow(), 1).setNote('Missing required fields in columns: ' + missing.join(','));
  }
}
