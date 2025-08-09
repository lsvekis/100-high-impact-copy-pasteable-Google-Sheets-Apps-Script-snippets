function writeInChunks(sh, startRow, startCol, data, chunkRows) {
  for (let i = 0; i < data.length; i += chunkRows) {
    const slice = data.slice(i, i + chunkRows);
    sh.getRange(startRow + i, startCol, slice.length, slice[0].length).setValues(slice);
  }
}
