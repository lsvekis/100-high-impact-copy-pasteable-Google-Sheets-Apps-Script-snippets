function onEditSafe(e) {
  try {
    onEditDateStamp(e);
    onEditAutoFormat(e);
  } catch (err) {
    const sh = e.range.getSheet();
    sh.getRange(e.range.getRow(), e.range.getColumn()).setNote('Error: ' + err.message);
  }
}
