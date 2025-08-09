function emailActiveSheetAsPdf() {
  const sh = SpreadsheetApp.getActiveSheet();
  const ss = sh.getParent();
  const url = `https://docs.google.com/feeds/download/spreadsheets/Export?key=${ss.getId()}&exportFormat=pdf&gid=${sh.getSheetId()}`;
  const blob = UrlFetchApp.fetch(url, {headers:{'Authorization':'Bearer ' + ScriptApp.getOAuthToken()}}).getBlob()
    .setName(sh.getName() + '.pdf');

  MailApp.sendEmail({
    to: Session.getActiveUser().getEmail(),
    subject: 'Sheet PDF: ' + sh.getName(),
    body: 'Attached PDF of the active sheet.',
    attachments: [blob]
  });
}
