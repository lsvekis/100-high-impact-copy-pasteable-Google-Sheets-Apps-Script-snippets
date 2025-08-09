function setConfig() {
  const props = PropertiesService.getScriptProperties();
  props.setProperty('ALERT_THRESHOLD', '1000');
}
function getConfigThreshold() {
  return Number(PropertiesService.getScriptProperties().getProperty('ALERT_THRESHOLD')) || 1000;
}
