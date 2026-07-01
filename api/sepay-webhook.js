const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const { getOrder, saveOrder } = require('./_lib/orders');

const PDF_PATH = path.join(__dirname, '1-Ngay-1-Trang-Ban-Hang.pdf');

// Mã đơn hàng dạng SACH + 6 ký tự (A-Z trừ O/I, 2-9 trừ 0/1), xem api/create-order.js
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

  const attachments = fs.existsSync(PDF_PATH)
    ? [{ filename: '1-Ngay-1-Trang-Ban-Hang.pdf', path: PDF_PATH }]
    : [];

  await transporter.sendMail({
    from: `"Vo Quoc Tri" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: 'Sách của bạn: 1 Ngày, 1 Trang Bán Hàng',
    text: 'Cảm ơn bạn đã mua sách. File PDF đính kèm trong email này.',
    html: '<p>Cảm ơn bạn đã mua sách <strong>1 Ngày, 1 Trang Bán Hàng</strong>.</p><p>File PDF đầy đủ được đính kèm trong email này.</p>',
    attachments,
  });
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).end('Method Not Allowed');
    return;
  }

  const authHeader = req.headers['authorization'] || '';
  const expected = `Apikey ${process.env.SEPAY_API_KEY || ''}`;
  if (!process.env.SEPAY_API_KEY || authHeader !== expected) {
    res.status(401).json({ success: false, error: 'Unauthorized' });
    return;
  }

  const payload = req.body || {};

  if (payload.transferType !== 'in') {
    res.status(200).json({ success: true, skipped: 'not inbound' });
    return;
  }

  const orderCode = extractOrderCode(payload.content) || extractOrderCode(payload.code);
  if (!orderCode) {
    res.status(200).json({ success: true, skipped: 'no order code found' });
    return;
  }

  const order = await getOrder(orderCode);
  if (!order) {
    res.status(200).json({ success: true, skipped: 'order not found' });
    return;
  }

  if (order.status === 'paid') {
    res.status(200).json({ success: true, skipped: 'already paid' });
    return;
  }

  const amountOk = Number(payload.transferAmount) >= Number(order.amount);
  if (!amountOk) {
    res.status(200).json({ success: true, skipped: 'amount mismatch' });
    return;
  }

  try {
    await sendBookEmail(order.email);
  } catch (err) {
    await saveOrder(orderCode, { ...order, status: 'paid_email_failed', paidAt: new Date().toISOString(), emailError: String(err) });
    res.status(200).json({ success: true, warning: 'payment recorded, email failed' });
    return;
  }

  await saveOrder(orderCode, { ...order, status: 'paid', paidAt: new Date().toISOString() });
  res.status(200).json({ success: true });
};
