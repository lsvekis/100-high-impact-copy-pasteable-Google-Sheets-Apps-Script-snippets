function addCommentToCell() {
  const r = SpreadsheetApp.getActiveRange();
  r.setNote('Please verify this value. Updated on ' + new Date());
}
