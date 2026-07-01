const orderForm = document.getElementById('order-form');
const orderEmailInput = document.getElementById('order-email');
const orderError = document.getElementById('order-error');
const orderFormPanel = document.getElementById('order-form-panel');
const orderQrPanel = document.getElementById('order-qr-panel');
const orderQrImg = document.getElementById('order-qr-img');
const orderCodeLabel = document.getElementById('order-code-label');
const orderStatus = document.getElementById('order-status');

let pollTimer = null;

function showError(message) {
  orderError.textContent = message;
  orderError.hidden = false;
}

async function pollOrderStatus(orderCode) {
  try {
    const res = await fetch(`/.netlify/functions/check-order?code=${encodeURIComponent(orderCode)}`);
    if (!res.ok) return;
    const data = await res.json();
    if (data.status === 'paid') {
      orderStatus.textContent = '✅ Đã nhận thanh toán! Sách đang được gửi tới email của bạn.';
      orderStatus.classList.add('order-status-paid');
      clearInterval(pollTimer);
    }
  } catch {
    // bỏ qua lỗi mạng tạm thời, sẽ thử lại ở lần poll kế tiếp
  }
}

orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  orderError.hidden = true;
  const email = orderEmailInput.value.trim();
  const submitBtn = orderForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Đang tạo mã QR...';

  try {
    const res = await fetch('/.netlify/functions/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();

    if (!res.ok) {
      showError(data.error || 'Có lỗi xảy ra, thử lại sau.');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Tạo mã QR thanh toán';
      return;
    }

    orderQrImg.src = data.qrUrl;
    orderCodeLabel.textContent = data.orderCode;
    orderFormPanel.hidden = true;
    orderQrPanel.hidden = false;

    pollTimer = setInterval(() => pollOrderStatus(data.orderCode), 4000);
  } catch {
    showError('Không kết nối được máy chủ, thử lại sau.');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Tạo mã QR thanh toán';
  }
});
