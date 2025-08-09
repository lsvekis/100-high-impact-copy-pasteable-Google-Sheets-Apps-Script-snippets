function onEditToggleDoneTimestamp(e) {
  const sh = e.range.getSheet();
  const head = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];
  const doneCol = head.indexOf('Done?') + 1;
  const tsCol = head.indexOf('Completed At') + 1;
  if (!doneCol || !tsCol) return;
  if (e.range.getColumn() === doneCol && e.range.getRow() > 1) {
    if (String(e.value) === 'TRUE') sh.getRange(e.range.getRow(), tsCol).setValue(new Date());
    else sh.getRange(e.range.getRow(), tsCol).clearContent();
  }
}
