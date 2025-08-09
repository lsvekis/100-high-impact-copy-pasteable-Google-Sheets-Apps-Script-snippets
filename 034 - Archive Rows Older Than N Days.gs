function archiveOldRows() {
  const DAYS = 30;
  const ss = SpreadsheetApp.getActive();
  const src = ss.getSheetByName('Live');
  const arc = ss.getSheetByName('Archive') || ss.insertSheet('Archive');

  const rows = src.getDataRange().getValues();
  const head = rows.shift();
  const now = Date.now();
  const keep = [head];
  const move = [];

  rows.forEach(r => {
    const ts = r[0] instanceof Date ? r[0].getTime() : null;
    if (ts && (now - ts) > DAYS*86400000) move.push(r);
    else keep.push(r);
  });

  if (move.length) {
    if (arc.getLastRow() === 0) arc.appendRow(head);
    arc.getRange(arc.getLastRow()+1,1,move.length,head.length).setValues(move);
    src.clearContents();
    src.getRange(1,1,keep.length,head.length).setValues(keep);
  }
}
