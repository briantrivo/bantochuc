// Nội dung sách được nhúng trực tiếp để trang chạy được khi mở file HTML trực tiếp (không cần server).
const PAGES = [
  `<h2>LỜI MỞ ĐẦU</h2>
   <p>Cuốn sách này viết cho một người rất cụ thể: người có sản phẩm, có link affiliate, có ý tưởng bán hàng — nhưng chưa từng dựng nổi một trang landing page nào ra hồn.</p>
   <p>Tôi không phải lập trình viên. Tôi cũng không giỏi thiết kế. Nhưng tôi đã dựng được landing page đầu tiên của mình trong một buổi tối, bằng AI, không viết một dòng code nào.</p>
   <p>Vấn đề của hầu hết người mới không phải là thiếu ý tưởng. Là thiếu một nơi để đưa ý tưởng đó ra, trình bày nó tử tế, và mời người khác hành động.</p>`,

  `<p>Cuốn sách này chỉ giải quyết đúng một việc: giúp bạn có landing page đầu tiên, chạy được, trong vòng một ngày. Không hứa hẹn triệu đô, không hệ thống phức tạp. Chỉ một trang, một sản phẩm, một hành động.</p>
   <p>Nếu bạn đang có thứ gì đó để bán nhưng chưa có nơi để bán nó — cuốn sách này là cho bạn.</p>
   <p>Bắt đầu thôi.</p>`,

  `<h2>MỤC LỤC</h2>
   <ol>
     <li>Vì sao 90% landing page tự làm không bán được hàng</li>
     <li>Công thức 5 phần của một landing page bán được hàng</li>
     <li>Dùng AI viết nội dung landing page</li>
     <li>Dùng AI dựng giao diện thật, không cần biết code</li>
     <li>Checklist trước khi ra mắt</li>
     <li>Một ví dụ minh họa</li>
     <li>Bước tiếp theo của bạn</li>
   </ol>`,

  `<h2>CHƯƠNG 1 — VÌ SAO 90% LANDING PAGE TỰ LÀM KHÔNG BÁN ĐƯỢC HÀNG</h2>
   <p>Rất nhiều người mới nghĩ landing page là một trang giới thiệu đẹp. Sai. Landing page không phải để giới thiệu — nó để thuyết phục một hành động cụ thể xảy ra: mua, đăng ký, để lại số điện thoại.</p>
   <p>Tôi từng dựng một landing page rất "đẹp": ảnh nét, màu hợp gu, logo to giữa trang. Nó không bán được cái gì cả. Ba tuần, không một đơn hàng.</p>`,

  `<p>Sau khi xem lại, tôi nhận ra 4 lỗi lặp đi lặp lại ở gần như mọi landing page tự làm:</p>
   <p><strong>Lỗi 1 —</strong> Viết như brochure công ty, chỉ nói "chúng tôi là ai" thay vì "cái này giúp gì được cho bạn".</p>
   <p><strong>Lỗi 2 —</strong> Không có một hành động rõ ràng, quá nhiều nút bấm dẫn nhiều nơi khác nhau.</p>
   <p><strong>Lỗi 3 —</strong> Không giải quyết nỗi đau cụ thể, chỉ liệt kê tính năng suông.</p>
   <p><strong>Lỗi 4 —</strong> Không có bằng chứng: không ảnh, không đánh giá, không con số.</p>
   <p>Tin tốt: cả 4 lỗi này đều sửa được bằng một công thức rất đơn giản.</p>`,

  `<h2>CHƯƠNG 2 — CÔNG THỨC 5 PHẦN BÁN ĐƯỢC HÀNG</h2>
   <p>Một landing page bán được hàng luôn có đủ 5 phần, theo đúng thứ tự: <strong>Hook – Pain – Proof – Offer – CTA.</strong></p>
   <h3>1. Hook (Câu mở đầu)</h3>
   <p>Câu đầu tiên người đọc thấy. Nhiệm vụ duy nhất: khiến người ta đọc câu thứ hai. Không nói về bạn — nói về kết quả người đọc muốn có.</p>
   <h3>2. Pain (Nỗi đau)</h3>
   <p>Gọi tên chính xác vấn đề người đọc đang gặp, bằng ngôn ngữ họ tự nói với chính mình.</p>`,

  `<h3>3. Proof (Bằng chứng)</h3>
   <p>Bất cứ thứ gì chứng minh điều bạn nói là thật: ảnh chụp kết quả, đánh giá, số liệu, hoặc câu chuyện thật của chính bạn.</p>
   <h3>4. Offer (Đề nghị)</h3>
   <p>Nói rõ người đọc nhận được gì, và tại sao đề nghị này đáng giá hơn số tiền/thời gian họ bỏ ra.</p>
   <h3>5. CTA (Lời kêu gọi hành động)</h3>
   <p>Một hành động duy nhất, lặp lại nhiều lần, bằng nút bấm rõ ràng — không phải "Tìm hiểu thêm" mà cụ thể như "Tải sách ngay".</p>
   <p>Nhớ thứ tự này. Nó là bộ khung bạn sẽ dùng để ra lệnh cho AI viết nội dung ở chương sau.</p>`,

  `<h2>CHƯƠNG 3 — DÙNG AI VIẾT NỘI DUNG LANDING PAGE</h2>
   <p>Bây giờ là phần thú vị: bạn sẽ không tự viết một chữ nào. Bạn sẽ ra lệnh cho AI viết, dựa trên công thức 5 phần ở Chương 2.</p>
   <p>Mở ChatGPT hoặc Claude, và dùng các prompt mẫu sau — thay phần trong ngoặc [ ] bằng thông tin sản phẩm của bạn.</p>`,

  `<p><strong>Prompt viết Hook:</strong></p>
   <blockquote>"Viết 5 câu mở đầu (hook) cho landing page bán [tên sản phẩm], dành cho [đối tượng khách hàng]. Mỗi câu không quá 15 từ, tập trung vào kết quả khách hàng muốn đạt được."</blockquote>
   <p><strong>Prompt viết Pain:</strong></p>
   <blockquote>"Liệt kê 5 nỗi đau cụ thể mà [đối tượng khách hàng] đang gặp phải liên quan đến [vấn đề sản phẩm giải quyết]. Viết như chính khách hàng đang tự than thở với mình."</blockquote>`,

  `<p><strong>Prompt viết Offer + CTA:</strong></p>
   <blockquote>"Dựa trên sản phẩm [mô tả ngắn] giá [giá bán], viết phần Offer gồm: 3 lợi ích chính, lý do nên mua ngay hôm nay, và một câu CTA ngắn dưới 6 từ."</blockquote>
   <p>Đừng copy y nguyên bản nháp AI. Đọc to lên — nếu không giống cách bạn nói chuyện, sửa lại cho tự nhiên. Ghép đủ 5 phần, bạn đã có toàn bộ nội dung landing page.</p>`,

  `<h2>CHƯƠNG 4 — DÙNG AI DỰNG GIAO DIỆN THẬT</h2>
   <p>Có nội dung rồi, giờ cần một trang web. Quy trình 5 bước để dựng landing page đầu tiên trong một buổi tối:</p>
   <p><strong>Bước 1 —</strong> Chọn công cụ AI dựng web (Framer AI, Durable, 10Web...) có tính năng "tạo trang từ mô tả bằng văn bản". Nên chọn công cụ có bản miễn phí để thử trước.</p>
   <p><strong>Bước 2 —</strong> Nhập mô tả: bạn bán gì, cho ai, phong cách trang muốn, màu chủ đạo. AI dựng bản nháp giao diện trong vài phút.</p>`,

  `<p><strong>Bước 3 —</strong> Dán nội dung đã viết ở Chương 3 vào đúng vị trí: Hook lên đầu, Pain ngay dưới, Proof ở giữa, Offer + CTA lặp lại ở cuối và giữa trang.</p>
   <p><strong>Bước 4 —</strong> Chỉnh sửa thủ công 3 thứ quan trọng nhất: nút CTA nổi bật nhất trang, tốc độ tải trang, và hiển thị tốt trên điện thoại.</p>`,

  `<p><strong>Bước 5 —</strong> Gắn domain riêng nếu có, hoặc dùng domain tạm của công cụ để thử nghiệm. Gắn link thanh toán hoặc link affiliate vào đúng nút CTA.</p>
   <p>Không cần hoàn hảo ngay lần đầu. Mục tiêu của ngày đầu tiên chỉ là: có một trang chạy được, dùng được, và có thể gửi link cho người khác xem.</p>`,

  `<h2>CHƯƠNG 5 — CHECKLIST TRƯỚC KHI RA MẮT</h2>
   <ul>
     <li>Tiêu đề nói về kết quả khách hàng nhận được, không phải tên thương hiệu</li>
     <li>Có đúng MỘT hành động chính (CTA), lặp lại tối thiểu 2 lần</li>
     <li>Nút CTA màu nổi bật nhất trang, chữ là một động từ cụ thể</li>
     <li>Có ít nhất một bằng chứng thật (ảnh, đánh giá, số liệu, câu chuyện)</li>
     <li>Trang tải được dưới 3 giây trên điện thoại</li>
   </ul>`,

  `<ul>
     <li>Đã xem thử trên màn hình điện thoại thật, không chỉ trên máy tính</li>
     <li>Không có lỗi chính tả trong 3 dòng đầu tiên của trang</li>
     <li>Link thanh toán/link affiliate đã bấm thử và hoạt động đúng</li>
     <li>Có cách để người đọc liên hệ lại nếu họ chưa sẵn sàng mua ngay</li>
     <li>Đã đọc to toàn bộ nội dung trang một lần trước khi public</li>
   </ul>
   <p>Nếu tick đủ 10 mục này, trang của bạn đã sẵn sàng để đón khách đầu tiên.</p>`,

  `<h2>CHƯƠNG 6 — MỘT VÍ DỤ MINH HỌA</h2>
   <p>Để dễ hình dung, đây là cách một landing page bán khóa học online áp dụng công thức 5 phần:</p>
   <p><strong>Hook:</strong> "Học xong khóa này trong 1 tuần, không cần biết gì về thiết kế từ trước."</p>
   <p><strong>Pain:</strong> "Bạn có ý tưởng bán hàng online nhưng không biết bắt đầu từ trang nào, thuê ai, tốn bao nhiêu tiền."</p>`,

  `<p><strong>Proof:</strong> ảnh chụp landing page thật đã dựng, kèm dòng chữ "Dựng trong một buổi tối, bằng AI."</p>
   <p><strong>Offer:</strong> "Khóa học 5 bài video, kèm 10 prompt mẫu sẵn dùng, học trọn đời."</p>
   <p><strong>CTA:</strong> nút "Bắt đầu học ngay" lặp lại 3 lần trên trang — đầu, giữa, cuối.</p>
   <p>Đây chỉ là ví dụ minh họa cho cách áp dụng công thức — hãy thay bằng đúng sản phẩm, đúng khách hàng của bạn.</p>`,

  `<h2>CHƯƠNG 7 — BƯỚC TIẾP THEO CỦA BẠN</h2>
   <p>Đừng gấp sách lại và nghĩ "để mai làm". Ba bước sau, làm ngay hôm nay:</p>
   <p>1. Mở ChatGPT hoặc Claude, dùng 3 prompt ở Chương 3, viết nội dung cho sản phẩm của chính bạn.</p>
   <p>2. Chọn một công cụ AI dựng web, dán nội dung vào theo đúng thứ tự Hook – Pain – Proof – Offer – CTA.</p>
   <p>3. Chạy qua checklist ở Chương 5, rồi gửi link cho 3 người bạn tin tưởng để xin phản hồi trước khi công khai.</p>`,

  `<p>Landing page đầu tiên của bạn không cần hoàn hảo. Nó chỉ cần tồn tại. Bạn có thể sửa nó ngày mai, tuần sau, tháng sau — nhưng chỉ khi hôm nay nó đã có mặt trên internet.</p>
   <p>Chúc bạn có trang bán hàng đầu tiên trước khi ngày hôm nay kết thúc.</p>`,

  `<h2>CẢM ƠN BẠN ĐÃ ĐỌC THỬ</h2>
   <p>Đây là toàn bộ phần đọc thử miễn phí. Bản đầy đủ có thêm phần template landing page sẵn dùng và bộ prompt mở rộng cho từng loại sản phẩm.</p>
   <a class="leaf-cta" href="ban-hang.html#mua">Nhận link mua bản đầy đủ</a>`
];

const state = {
  index: 0,      // vị trí trang hiện tại (0-based, tính theo trang đơn)
  isMobile: false
};

const bookEl = document.getElementById('book');
const spreadEl = document.getElementById('spread');
const leftPageEl = document.getElementById('left-page');
const rightPageEl = document.getElementById('right-page');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const progressSlider = document.getElementById('progress-slider');
const pageLabel = document.getElementById('page-label');
const startReadingBtn = document.getElementById('start-reading');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const coverScreen = document.getElementById('cover-screen');
const readerScreen = document.getElementById('reader-screen');

function isMobileView() {
  return window.matchMedia('(max-width: 720px)').matches;
}

function step() {
  return state.isMobile ? 1 : 2;
}

function totalSteps() {
  return Math.ceil(PAGES.length / step());
}

function pageHtml(pageIndex) {
  if (pageIndex < 0 || pageIndex >= PAGES.length) return '';
  return `${PAGES[pageIndex]}<div class="page-number">${pageIndex + 1}</div>`;
}

function render() {
  state.isMobile = isMobileView();
  leftPageEl.innerHTML = pageHtml(state.index);
  rightPageEl.innerHTML = state.isMobile ? '' : pageHtml(state.index + 1);
  leftPageEl.scrollTop = 0;
  rightPageEl.scrollTop = 0;

  const currentStep = Math.floor(state.index / step());
  progressSlider.max = Math.max(0, totalSteps() - 1);
  progressSlider.value = currentStep;

  const shownFrom = state.index + 1;
  const shownTo = state.isMobile ? shownFrom : Math.min(state.index + 2, PAGES.length);
  pageLabel.textContent = shownFrom === shownTo
    ? `Trang ${shownFrom} / ${PAGES.length}`
    : `Trang ${shownFrom}-${shownTo} / ${PAGES.length}`;

  prevBtn.disabled = state.index <= 0;
  nextBtn.disabled = state.index + step() >= PAGES.length;
}

function goTo(newIndex, { animate = true } = {}) {
  const clamped = Math.max(0, Math.min(newIndex, PAGES.length - 1));
  if (clamped === state.index) return;

  if (!animate) {
    state.index = clamped;
    render();
    return;
  }

  spreadEl.classList.add('turning');
  window.setTimeout(() => {
    state.index = clamped;
    render();
    spreadEl.classList.remove('turning');
  }, 220);
}

function next() {
  goTo(state.index + step());
}

function prev() {
  goTo(state.index - step());
}

prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);
restartBtn.addEventListener('click', () => goTo(0));

progressSlider.addEventListener('input', (e) => {
  const targetStep = Number(e.target.value);
  goTo(targetStep * step(), { animate: false });
});

document.addEventListener('keydown', (e) => {
  if (readerScreen.hidden) return;
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') prev();
});

startReadingBtn.addEventListener('click', () => {
  coverScreen.hidden = true;
  readerScreen.hidden = false;
  state.index = 0;
  render();
});


fullscreenBtn.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const wasMobile = state.isMobile;
    state.isMobile = isMobileView();
    if (wasMobile !== state.isMobile) render();
  }, 150);
});
