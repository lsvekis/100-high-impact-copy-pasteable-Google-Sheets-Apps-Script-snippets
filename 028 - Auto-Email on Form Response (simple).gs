function onFormSubmitEmail(e) {
  const values = e.namedValues;
  const to = (values['Email'] || [Session.getActiveUser().getEmail()])[0];
  const msg = (values['Message'] || ['(no message)'])[0];
  MailApp.sendEmail(to, 'Thanks for your submission', 'We received: ' + msg);
}
