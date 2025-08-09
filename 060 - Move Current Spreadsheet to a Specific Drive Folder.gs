function moveSpreadsheetToFolder() {
  const folder = DriveApp.getFolderById('YOUR_FOLDER_ID');
  const file = DriveApp.getFileById(SpreadsheetApp.getActive().getId());
  const parents = file.getParents();
  while (parents.hasNext()) file.removeFromFolder(parents.next());
  folder.addFile(file);
}
