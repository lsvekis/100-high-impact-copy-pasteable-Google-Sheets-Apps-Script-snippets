function setMyPreference(key, value) {
  PropertiesService.getUserProperties().setProperty(key, String(value));
}
function getMyPreference(key, def) {
  if (def === undefined) def = '';
  return PropertiesService.getUserProperties().getProperty(key) ?? def;
}
