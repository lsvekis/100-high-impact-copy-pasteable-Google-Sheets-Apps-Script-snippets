function notifySlack(text) {
  const url = 'https://hooks.slack.com/services/XXX/YYY/ZZZ'; // replace
  const payload = JSON.stringify({ text });
  UrlFetchApp.fetch(url, {method: 'post', contentType:'application/json', payload});
}
