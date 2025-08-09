/**
 * =TEXTJOINIF(", ", A2:A, "Open", B2:B)
 */
function TEXTJOINIF(delim, conditionRange, criterion, joinRange) {
  const out = [];
  for (let i = 0; i < conditionRange.length; i++) {
    if (String(conditionRange[i][0]) === String(criterion)) {
      const v = joinRange[i] && joinRange[i][0] != null ? String(joinRange[i][0]) : '';
      if (v) out.push(v);
    }
  }
  return out.join(delim);
}
