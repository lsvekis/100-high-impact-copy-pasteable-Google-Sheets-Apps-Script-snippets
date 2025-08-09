function onEditDateStamp(e) {
  if (e.range.getColumn() === 1 && e.value !== undefined) {
    const sh = e.range.getSheet();
    sh.getRange(e.range.getRow(), 3).setValue(new Date()); // column C
  }
}
