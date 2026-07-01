const { getStore } = require('@netlify/blobs');

const BANK_CODE = 'ACB';
const ACCOUNT_NUMBER = '49682677';
const ACCOUNT_NAME = 'VO QUOC TRI';
const PRICE = 149000;

const CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // bỏ ký tự dễ nhầm: 0/O, 1/I/L

function randomCode(len = 6) {
  let out = '';
  for (let i = 0; i < len; i++) {
    out += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return out;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  const email = String(body.email || '').trim();
  if (!isValidEmail(email)) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Email không hợp lệ' }) };
  }

  const store = getStore('orders');
  const orderCode = 'SACH' + randomCode(6);

  await store.setJSON(orderCode, {
    email,
    amount: PRICE,
    status: 'pending',
    createdAt: new Date().toISOString(),
  });

  const addInfo = encodeURIComponent(orderCode);
  const accountName = encodeURIComponent(ACCOUNT_NAME);
  const qrUrl = `https://img.vietqr.io/image/${BANK_CODE}-${ACCOUNT_NUMBER}-qr_only.png?amount=${PRICE}&addInfo=${addInfo}&accountName=${accountName}`;

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      orderCode,
      qrUrl,
      amount: PRICE,
      bank: { name: 'ACB (Á Châu)', accountNumber: ACCOUNT_NUMBER, accountName: ACCOUNT_NAME },
    }),
  };
};
