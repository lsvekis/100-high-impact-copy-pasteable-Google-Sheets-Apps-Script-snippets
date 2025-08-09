function onFormSubmitIntake(e) {
  const src = e.range.getSheet();
  const intake = src.getParent().getSheetByName('Intake') || src.getParent().insertSheet('Intake');
  const row = e.range.getRow();
  const vals = src.getRange(row,1,1,src.getLastColumn()).getValues()[0];
  const out = [vals[0], vals[2], vals[3], vals[5]]; // Timestamp, Name, Email, Priority
  intake.appendRow(out);
}
