function shareWithEditors() {
  const emails = ['user1@example.com','user2@example.com'];
  const file = DriveApp.getFileById(SpreadsheetApp.getActive().getId());
  emails.forEach(e => file.addEditor(e));
}
