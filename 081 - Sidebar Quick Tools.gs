function showQuickToolsSidebar() {
  const html = HtmlService.createHtmlOutput(`
    <div style="font-family:sans-serif">
      <h3>Quick Tools</h3>
      <button onclick="google.script.run.autoResizeAllColumns()">Auto-resize columns</button>
      <button onclick="google.script.run.styleHeader()">Style header</button>
      <button onclick="google.script.run.snapshotActiveSheet()">Snapshot sheet</button>
      <p id="status"></p>
      <script>
        google.script.run.withSuccessHandler(() => {
          document.getElementById('status').textContent = 'Ready';
        }).logMessage('Sidebar opened');
      </script>
    </div>
  `);
  html.setTitle('Quick Tools');
  SpreadsheetApp.getUi().showSidebar(html);
}
