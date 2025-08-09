function onEdit(e) {
  const sheet = e.range.getSheet();
  if (sheet.getName() !== 'Sheet1') return;
  if (e.range.getColumn() === 1 && e.value !== undefined) {
    sheet.getRange(e.range.getRow(), 2).setValue(new Date());
  }
}
