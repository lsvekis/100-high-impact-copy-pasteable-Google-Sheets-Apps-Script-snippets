function protectSheetExceptHeader() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const protection = sheet.protect().setDescription('Protected except header');
  protection.removeEditors(protection.getEditors());
  const unprotectedRange = sheet.getRange(1,1,1,sheet.getMaxColumns()); // header row
  protection.setUnprotectedRanges([unprotectedRange]);
}
