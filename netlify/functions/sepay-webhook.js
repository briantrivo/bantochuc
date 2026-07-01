const fs = require('fs');
const path = require('path');
const { getStore } = require('@netlify/blobs');
const nodemailer = require('nodemailer');

const PDF_CANDIDATES = [
  path.join(__dirname, 'content', '1-Ngay-1-Trang-Ban-Hang.pdf'),
  path.join(process.env.LAMBDA_TASK_ROOT || '', 'content', '1-Ngay-1-Trang-Ban-Hang.pdf'),
  path.join(__dirname, '..', '..', 'content', '1-Ngay-1-Trang-Ban-Hang.pdf'),
];

function findPdf() {
  for (const p of PDF_CANDIDATES) {
    try {
      if (p && fs.existsSync(p)) return p;
    } catch {
      // ignore and try next candidate
    }
  }
  return null;
}

// Mã đơn hàng dạng SACH + 6 ký tự (A-Z trừ O/I, 2-9 trừ 0/1), xem netlify/functions/create-order.js
const ORDER_CODE_RE = /SACH[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}/;

function extractOrderCode(content) {
  const cleaned = String(content || '').toUpperCase().replace(/[\s\-_.]/g, '');
  const match = cleaned.match(ORDER_CODE_RE);
  return match ? match[0] : null;
}

async function sendBookEmail(toEmail) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const pdfPath = findPdf();
  const attachments = pdfPath
    ? [{ filename: '1-Ngay-1-Trang-Ban-Hang.pdf', path: pdfPath }]
    : [];

  await transporter.sendMail({
    from: `"Đào Quốc Thái" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: 'Sách của bạn: 1 Ngày, 1 Trang Bán Hàng',
    text: 'Cảm ơn bạn đã mua sách. File PDF đính kèm trong email này.\n\n— Đào Quốc Thái',
    html: '<p>Cảm ơn bạn đã mua sách <strong>1 Ngày, 1 Trang Bán Hàng</strong>.</p><p>File PDF đầy đủ được đính kèm trong email này.</p><p>— Đào Quốc Thái</p>',
    attachments,
  });
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const authHeader = event.headers['authorization'] || event.headers['Authorization'] || '';
  const expected = `Apikey ${process.env.SEPAY_API_KEY || ''}`;
  if (!process.env.SEPAY_API_KEY || authHeader !== expected) {
    return { statusCode: 401, body: JSON.stringify({ success: false, error: 'Unauthorized' }) };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, body: JSON.stringify({ success: false, error: 'Invalid JSON' }) };
  }

  // Chỉ xử lý giao dịch tiền vào
  if (payload.transferType !== 'in') {
    return { statusCode: 200, body: JSON.stringify({ success: true, skipped: 'not inbound' }) };
  }

  const orderCode = extractOrderCode(payload.content) || extractOrderCode(payload.code);
  if (!orderCode) {
    return { statusCode: 200, body: JSON.stringify({ success: true, skipped: 'no order code found' }) };
  }

  const store = getStore('orders');
  const order = await store.get(orderCode, { type: 'json' });

  if (!order) {
    return { statusCode: 200, body: JSON.stringify({ success: true, skipped: 'order not found' }) };
  }

  if (order.status === 'paid') {
    return { statusCode: 200, body: JSON.stringify({ success: true, skipped: 'already paid' }) };
  }

  const amountOk = Number(payload.transferAmount) >= Number(order.amount);
  if (!amountOk) {
    return { statusCode: 200, body: JSON.stringify({ success: true, skipped: 'amount mismatch' }) };
  }

  try {
    await sendBookEmail(order.email);
  } catch (err) {
    // Vẫn đánh dấu đã nhận tiền dù gửi email lỗi, để không mất dấu giao dịch — cần xử lý thủ công.
    await store.setJSON(orderCode, { ...order, status: 'paid_email_failed', paidAt: new Date().toISOString(), emailError: String(err) });
    return { statusCode: 200, body: JSON.stringify({ success: true, warning: 'payment recorded, email failed' }) };
  }

  await store.setJSON(orderCode, { ...order, status: 'paid', paidAt: new Date().toISOString() });

  return { statusCode: 200, body: JSON.stringify({ success: true }) };
};
