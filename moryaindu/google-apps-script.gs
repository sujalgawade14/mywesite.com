var ORDER_NOTIFICATION_EMAIL = 'sujalgawade123@gmail.com';

function doPost(e) {
  var data = e && e.parameter ? e.parameter : {};
  var name = clean(data.name);
  var phone = clean(data.phone);
  var email = clean(data.email);
  var product = clean(data.product);
  var message = clean(data.message);
  var receivedAt = new Date();

  if (!name || !phone || !email || !product) {
    return jsonResponse({ ok: false, error: 'Missing required enquiry fields.' });
  }

  try {
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (spreadsheet) {
      var sheet = spreadsheet.getActiveSheet();
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(['Timestamp', 'Name', 'Phone', 'Email', 'Product', 'Message']);
      }
      sheet.appendRow([receivedAt, name, phone, email, product, message]);
    }
  } catch (sheetError) {
    console.error('Sheet logging failed:', sheetError);
  }

  var subject = 'New order enquiry: ' + product;
  var body = [
    'A new order enquiry was received.',
    '',
    'Name: ' + name,
    'Phone: ' + phone,
    'Email: ' + email,
    'Product: ' + product,
    'Message: ' + (message || '(No message provided)'),
    '',
    'Received: ' + receivedAt.toISOString()
  ].join('\n');

  MailApp.sendEmail({
    to: ORDER_NOTIFICATION_EMAIL,
    subject: subject,
    body: body,
    replyTo: email,
    name: 'Morya Industrial Works Website'
  });

  return jsonResponse({ ok: true });
}

function doGet() {
  return jsonResponse({ ok: true, service: 'Morya Industrial Works order notifications' });
}

function clean(value) {
  return String(value || '').trim();
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
