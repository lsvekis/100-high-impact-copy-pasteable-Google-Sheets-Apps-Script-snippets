function emailDueSoon() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Tasks');
  const data = sh.getDataRange().getValues();
  const head = data.shift();
  const idxTask = head.indexOf('Task');
  const idxDue = head.indexOf('Due Date');
  const idxEmail = head.indexOf('Assignee Email');
  const now = new Date();
  const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate()+3);
  data.forEach(r => {
    const due = r[idxDue];
    const to = r[idxEmail];
    if (due instanceof Date && due <= cutoff && due >= now && to) {
      MailApp.sendEmail(String(to), 'Task due soon: ' + r[idxTask], `Hi,\n\nReminder: "${r[idxTask]}" is due on ${due}.\n\nThanks`);
    }
  });
}
