function notifyOnTop5Change() {
  const sh = SpreadsheetApp.getActive().getSheetByName('TopN');
  const curr = sh.getRange(2,1,5,1).getValues().flat().join('|');
  const props = PropertiesService.getScriptProperties();
  const last = props.getProperty('top5') || '';
  if (curr !== last) {
    props.setProperty('top5', curr);
    MailApp.sendEmail(Session.getActiveUser().getEmail(),'Top 5 changed', curr);
  }
}
