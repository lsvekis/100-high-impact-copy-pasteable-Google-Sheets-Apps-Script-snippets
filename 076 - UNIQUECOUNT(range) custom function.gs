/**
 * =UNIQUECOUNT(A2:A)
 */
function UNIQUECOUNT(range) {
  range = range.filter(r => r[0] !== '' && r[0] !== null && r[0] !== undefined);
  const set = new Set(range.map(r => String(r[0])));
  return set.size;
}
