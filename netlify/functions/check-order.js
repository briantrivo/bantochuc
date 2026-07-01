const { getStore } = require('@netlify/blobs');

exports.handler = async (event) => {
  const orderCode = String(event.queryStringParameters?.code || '').trim().toUpperCase();
  if (!orderCode) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Thiếu mã đơn hàng' }) };
  }

  const store = getStore('orders');
  const order = await store.get(orderCode, { type: 'json' });

  if (!order) {
    return { statusCode: 404, body: JSON.stringify({ error: 'Không tìm thấy đơn hàng' }) };
  }

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: order.status }),
  };
};
