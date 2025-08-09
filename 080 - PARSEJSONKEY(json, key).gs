/**
 * =PARSEJSONKEY(A2, "name")
 */
function PARSEJSONKEY(json, key) {
  try {
    const obj = JSON.parse(String(json));
    const val = obj[key];
    if (val === undefined || val === null) return '';
    if (Array.isArray(val)) return val.join(', ');
    if (typeof val === 'object') return JSON.stringify(val);
    return String(val);
  } catch (_) {
    return '';
  }
}
