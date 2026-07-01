const { saveOrder } = require('./_lib/orders');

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

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  const email = String((req.body && req.body.email) || '').trim();
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Email không hợp lệ' });
    return;
  }

  const orderCode = 'SACH' + randomCode(6);

  await saveOrder(orderCode, {
    email,
    amount: PRICE,
    status: 'pending',
    createdAt: new Date().toISOString(),
  });

  const addInfo = encodeURIComponent(orderCode);
  const accountName = encodeURIComponent(ACCOUNT_NAME);
  const qrUrl = `https://img.vietqr.io/image/${BANK_CODE}-${ACCOUNT_NUMBER}-qr_only.png?amount=${PRICE}&addInfo=${addInfo}&accountName=${accountName}`;

  res.status(200).json({
    orderCode,
    qrUrl,
    amount: PRICE,
    bank: { name: 'ACB (Á Châu)', accountNumber: ACCOUNT_NUMBER, accountName: ACCOUNT_NAME },
  });
};
