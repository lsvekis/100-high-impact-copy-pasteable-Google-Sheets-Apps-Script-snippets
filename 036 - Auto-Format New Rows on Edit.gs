function onEditAutoFormat(e) {
  const r = e.range;
  const sh = r.getSheet();
  const row = r.getRow();
  if (row === 1) return;
  sh.getRange(row,1,1,sh.getLastColumn())
    .setVerticalAlignment('middle')
    .setWrap(true);
}
