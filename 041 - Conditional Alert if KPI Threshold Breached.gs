function kpiAlert() {
  const kpi = SpreadsheetApp.getActive().getSheetByName('KPIs');
  const total = Number(kpi.getRange('B3').getValue()) || 0;
  if (total < 1000) {
    MailApp.sendEmail(Session.getActiveUser().getEmail(),'KPI Alert','Total fell below 1000: ' + total);
  }
}
