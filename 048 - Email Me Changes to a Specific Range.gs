function onEditNotifyRange(e) {
  const watch = e.range.getSheet().getRange('B2:D50');
  if (e.range.getRow() >= watch.getRow() && e.range.getRow() <= watch.getLastRow()
      && e.range.getColumn() >= watch.getColumn() && e.range.getColumn() <= watch.getLastColumn()) {
    MailApp.sendEmail(Session.getActiveUser().getEmail(),
      'Change in watched range',
      `Cell ${e.range.getA1Notation()} changed to: ${e.value}`);
  }
}
