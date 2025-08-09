function logMessage(msg) {
  const log = ensureLogSheet();
  log.appendRow([new Date(), msg]);
}
