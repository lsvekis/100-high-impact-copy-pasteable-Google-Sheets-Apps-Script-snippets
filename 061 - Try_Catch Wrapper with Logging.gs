function safeRun() {
  try {
    fillDownLastRow();
    logMessage('safeRun: success');
  } catch (err) {
    logMessage('safeRun ERROR: ' + err.stack);
    throw err;
  }
}
