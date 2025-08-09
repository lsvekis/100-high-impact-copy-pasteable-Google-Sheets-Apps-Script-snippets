function makeColumnChart() {
  const sh = SpreadsheetApp.getActive().getSheetByName('KPIs');
  const chart = sh.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(sh.getRange('A2:B4'))
    .setPosition(1,4,0,0)
    .build();
  sh.insertChart(chart);
}
