function vlookupScript() {
  const sh = SpreadsheetApp.getActiveSheet();
  const keyCol = 1; // lookup from A
  const lookupTable = sh.getRange(1,5,sh.getLastRow(),2).getValues(); // E:F
  const map = new Map(lookupTable.map(r => [String(r[0]), r[1]]));

  const rng = sh.getRange(2, keyCol, sh.getLastRow()-1, 1);
  const vals = rng.getValues().map(r => [map.get(String(r[0])) ?? '']);
  rng.offset(0,1,vals.length,1).setValues(vals); // output to column B
}
