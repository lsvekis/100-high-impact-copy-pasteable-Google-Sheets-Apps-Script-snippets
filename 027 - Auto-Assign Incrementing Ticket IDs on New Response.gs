function onFormSubmitTicketId(e) {
  const sheet = e.range.getSheet();
  const row = e.range.getRow();
  const idCol = 2;
  const lastId = Number(sheet.getRange(2, idCol, sheet.getLastRow()-1, 1).getValues()
    .map(r => r[0]).filter(Boolean).sort((a,b)=>b-a)[0]) || 1000;
  sheet.getRange(row, idCol).setValue(lastId + 1);
}
