function revokeCommentersByDomain() {
  const file = DriveApp.getFileById(SpreadsheetApp.getActive().getId());
  file.getCommenters().forEach(u => {
    if (/@example\.com$/i.test(u.getEmail())) file.removeCommenter(u);
  });
}
