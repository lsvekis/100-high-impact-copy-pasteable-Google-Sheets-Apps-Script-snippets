function mergeKeepLatest() {
  const sh = SpreadsheetApp.getActiveSheet();
  const data = sh.getDataRange().getValues();
  const head = data.shift();
  const keyIdx = 1; // column B
  const dateIdx = 3; // column D
  const map = new Map();

  data.forEach(r => {
    const key = String(r[keyIdx]);
    const d = r[dateIdx] instanceof Date ? r[dateIdx].getTime() : 0;
    const prev = map.get(key);
    if (!prev || d > prev._ts) map.set(key, Object.assign({_ts:d}, r));
  });

  const merged = [...map.values()].map(o => {
    const {_ts, ...rest} = o;
    return Object.values(rest);
  });

  sh.clearContents();
  sh.getRange(1,1,1,head.length).setValues([head]);
  if (merged.length) sh.getRange(2,1,merged.length,head.length).setValues(merged);
}
