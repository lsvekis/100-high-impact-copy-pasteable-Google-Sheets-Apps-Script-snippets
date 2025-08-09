function deleteTriggersFor(fnName) {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === fnName)
    .forEach(ScriptApp.deleteTrigger);
}
