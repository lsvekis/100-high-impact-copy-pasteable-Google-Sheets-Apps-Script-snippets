function weeklyDigest() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Tasks');
  const data = sh.getDataRange().getValues();
  const header = data.shift();
  const statusIdx = header.indexOf('Status');
  const counts = data.reduce((m, r) => (m[r[statusIdx]] = (m[r[statusIdx]]||0)+1, m), {});
  MailApp.sendEmail(Session.getActiveUser().getEmail(), 'Weekly Task Digest', JSON.stringify(counts, null, 2));
}
