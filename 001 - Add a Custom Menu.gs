function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Sheet Tools')
    .addItem('Clear Selected Range', 'clearSelectedRange')
    .addItem('Timestamp Selected Cells', 'timestampSelection')
    .addToUi();
}

function clearSelectedRange() {
  const range = SpreadsheetApp.getActiveRange();
  if (range) range.clearContent();
}

function timestampSelection() {
  const range = SpreadsheetApp.getActiveRange();
  if (range) range.setValue(new Date());
}
