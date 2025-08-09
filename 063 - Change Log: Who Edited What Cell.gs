function onEditChangeLog(e) {
  const sh = e.range.getSheet();
  const user = Session.getActiveUser().getEmail() || 'Unknown';
  const msg = `${user} edited ${sh.getName()}!${e.range.getA1Notation()} -> ${e.value}`;
  logMessage(msg);
}
