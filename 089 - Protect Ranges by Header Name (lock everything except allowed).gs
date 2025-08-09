function protectExceptAllowedHeaders() {
  const allowed = ['Notes','Status'];
  const sh = SpreadsheetApp.getActiveSheet();
  const head = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];
  const protection = sh.protect().setDescription('Protected except some columns');
  protection.removeEditors(protection.getEditors());
  const unprotected = head.map((h,i)=> allowed.includes(String(h)) ? sh.getRange(1,i+1,sh.getMaxRows(),1) : null).filter(Boolean);
  protection.setUnprotectedRanges(unprotected);
}
