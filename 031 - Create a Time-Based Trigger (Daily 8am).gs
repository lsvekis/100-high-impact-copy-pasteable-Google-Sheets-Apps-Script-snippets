function createDaily8amTrigger() {
  ScriptApp.newTrigger('dailyJob')
    .timeBased().atHour(8).everyDays(1).create();
}
function dailyJob() {
  logMessage('Daily job ran at ' + new Date());
}
