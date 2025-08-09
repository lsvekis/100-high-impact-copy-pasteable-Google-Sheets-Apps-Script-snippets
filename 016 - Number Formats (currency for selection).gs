function formatSelectionCurrencyDate() {
  const r = SpreadsheetApp.getActiveRange();
  r.setNumberFormat('[$$-409]#,##0.00;[Red]-[$$-409]#,##0.00');
}
