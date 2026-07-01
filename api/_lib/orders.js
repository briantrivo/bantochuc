const { put, get } = require('@vercel/blob');

function pathFor(orderCode) {
  return `orders/${orderCode}.json`;
}

async function saveOrder(orderCode, data) {
  await put(pathFor(orderCode), JSON.stringify(data), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });
}

async function getOrder(orderCode) {
  const result = await get(pathFor(orderCode), { access: 'private' });
  if (!result || !result.stream) return null;
  const text = await new Response(result.stream).text();
  return JSON.parse(text);
}

module.exports = { saveOrder, getOrder };
