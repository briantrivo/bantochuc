const { getOrder } = require('./_lib/orders');

module.exports = async (req, res) => {
  const orderCode = String((req.query && req.query.code) || '').trim().toUpperCase();
  if (!orderCode) {
    res.status(400).json({ error: 'Thiếu mã đơn hàng' });
    return;
  }

  const order = await getOrder(orderCode);
  if (!order) {
    res.status(404).json({ error: 'Không tìm thấy đơn hàng' });
    return;
  }

  res.status(200).json({ status: order.status });
};
