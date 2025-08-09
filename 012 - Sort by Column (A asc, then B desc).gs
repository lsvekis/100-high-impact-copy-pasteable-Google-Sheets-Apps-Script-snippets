function sortByAThenB() {
  const sh = SpreadsheetApp.getActiveSheet();
  const lr = sh.getLastRow();
  const lc = sh.getLastColumn();
  if (lr <= 1) return;
  const range = sh.getRange(2,1,lr-1,lc);
  range.sort([{column:1, ascending:true}, {column:2, ascending:false}]);
}
