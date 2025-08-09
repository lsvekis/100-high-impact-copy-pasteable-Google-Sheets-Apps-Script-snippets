/**
 * =REGEXEXTRACTALL(A2, "[A-Za-z]+")
 */
function REGEXEXTRACTALL(text, pattern) {
  const re = new RegExp(pattern, 'g');
  const out = [];
  let m;
  while ((m = re.exec(String(text))) !== null) out.push([m[0]]);
  return out.length ? out : [['']];
}
