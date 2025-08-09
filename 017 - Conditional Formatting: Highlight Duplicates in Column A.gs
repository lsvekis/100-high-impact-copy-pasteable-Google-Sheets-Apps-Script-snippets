function highlightDuplicatesColA() {
  const sh = SpreadsheetApp.getActiveSheet();
  const rules = sh.getConditionalFormatRules();
  const range = sh.getRange(2,1,sh.getMaxRows()-1,1);
  const rule = SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied('=COUNTIF($A:$A,$A2)>1')
    .setBackground('#ffcccc')
    .setRanges([range])
    .build();
  rules.push(rule);
  sh.setConditionalFormatRules(rules);
}
