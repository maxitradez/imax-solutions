/**
 * iMax Solutions enquiry receiver
 * Deploy as a Web App:
 * Execute as: Me
 * Who has access: Anyone
 */
const RECIPIENT_EMAIL = 'ronaldkiprotichn@gmail.com';

function doPost(e) {
  try {
    const data = e && e.parameter ? e.parameter : {};
    const name = clean(data.name, 120);
    const business = clean(data.business, 160);
    const contact = clean(data.contact, 180);
    const service = clean(data.service, 160);
    const message = clean(data.message, 5000);

    if (!name || !contact) {
      return resultPage('error');
    }

    const subject = 'New iMax Solutions enquiry';
    const body = [
      'A new enquiry has been submitted through the iMax Solutions website.',
      '',
      'Name: ' + name,
      'Business: ' + (business || 'Not provided'),
      'Email or phone: ' + contact,
      'Service requested: ' + (service || 'Not specified'),
      '',
      'Project details:',
      message || 'No additional details provided.'
    ].join('\n');

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      subject: subject,
      body: body,
      replyTo: isEmail(contact) ? contact : undefined,
      name: 'iMax Solutions Website'
    });

    return resultPage('success');
  } catch (error) {
    console.error(error);
    return resultPage('error');
  }
}

function clean(value, maxLength) {
  return String(value || '').replace(/[<>]/g, '').trim().slice(0, maxLength);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function resultPage(status) {
  const safeStatus = status === 'success' ? 'success' : 'error';
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head>' +
    '<body><script>' +
    'window.parent.postMessage({type:"imax-enquiry-result",status:"' + safeStatus + '"},"*");' +
    '</script></body></html>'
  );
}
