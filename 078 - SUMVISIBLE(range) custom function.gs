/**
 * =SUMVISIBLE(B2:B100)
 */
function SUMVISIBLE(range) {
  const sheet = SpreadsheetApp.getActiveRange().getSheet();
  const v =  range.reduce((sum, row, i) => {
    const r = SpreadsheetApp.getActiveRange().getRow() + i;
    if (!sheet.isRowHiddenByFilter(r) && !sheet.isRowHiddenByUser(r)) {
      const x = Number(row[0]);
      if (!isNaN(x)) sum += x;
    }
    return sum;
  }, 0);
  return v;
}
