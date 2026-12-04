# Copy, UX, Technical & Off-Site Fixes — saigonnamphat.vn

## 1. Trang chủ (`https://saigonnamphat.vn/`): Thay H1 + Đoạn mở đầu Answer-First
- **Vấn đề hiện tại**:
  - `<h1>` hiện tại là `"Trang Chủ"` (bị ẩn trên màn hình đầu tiên desktop; banner chỉ là ảnh chữ `"DOCK & DOOR WAREHOUSE LOGISTIC SOLUTIONS"`).
  - Đoạn mở đầu trên trang chủ và JSON-LD ghi `"là công ty thương mại sản phẩm thiết bị phụ trợ công nghiệp"`, mâu thuẫn với thông tin nhà máy sản xuất 5.000 m² tại KCN Tân Tạo.

- **Nội dung đề xuất (HTML thật trên Hero Banner)**:
  - **H1**: `Giải Pháp Cửa Công Nghiệp & Thiết Bị Kho Vận (Docking Solutions)`
  - **Subheadline / Answer-First Lead**:
    `Công ty Cổ phần Sài Gòn Nam Phát (SGNP, thành lập 2013) trực tiếp nghiên cứu, sản xuất tại nhà máy 5.000 m² (KCN Tân Tạo, TP.HCM) và thi công lắp đặt cửa cuốn nhanh Naviflex, sàn nâng thủy lực Navidock, quạt chắn gió Nafuji và đèn diệt côn trùng Navilight đạt chuẩn ISO 9001:2015, CE, HACCP cho nhà máy và kho logistics toàn quốc.`
  - **2 CTA rõ ràng trên màn hình đầu tiên**: `Nhận Báo Giá & Bản Vẽ Kỹ Thuật` (liên kết `/lien-he/`) và `Xem Danh Mục Sản Phẩm` (liên kết `/san-pham/`).

---

## 2. Sửa lỗi kỹ thuật WordPress / Elementor / Rank Math (P0 - Tuần 1)

### 2.1. Sửa vòng lặp Canonical ↔ 301 Redirect
- Tại WordPress / Rank Math SEO trên trang `https://saigonnamphat.vn/cua-cuon-phuc-hoi-hsd02-nf/`:
  - Xóa trường **Canonical URL** đang trỏ sang `https://saigonnamphat.vn/san-pham/cua-cuon-phuc-hoi-hsd-2000nf/` (để Rank Math tự nhận self-canonical `https://saigonnamphat.vn/cua-cuon-phuc-hoi-hsd02-nf/`).
- Tương tự trên `https://saigonnamphat.vn/cua-cuon-nhanh-xep-lop-hsd04-nf/`:
  - Kiểm tra lại đích 301 và đặt self-canonical thống nhất với URL đang phục vụ HTTP 200.

### 2.2. Sửa lỗi JSON-LD hỏng ký tự xuống dòng (`Invalid control character`) trên bài Blog
- Ảnh hưởng quan sát được: `/review-den-diet-con-trung-nao-tot-nhat/`, `/5-dau-hieu-cua-truot-tran-can-sua-chua/` và khả năng cao toàn bộ template `BlogPosting` xuất trường `"articleBody"` chứa ký tự xuống dòng thô `\n` chưa escape.
- **Cách xử lý**:
  1. Kiểm tra snippet/plugin xuất block JSON-LD `BlogPosting` thứ hai (bên dưới block Rank Math) trong `functions.php` hoặc plugin Schema tùy biến.
  2. Thay việc nối chuỗi thủ công bằng `wp_json_encode($schema_array, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)` để mọi ký tự `\n`, `"` trong `articleBody` được escape đúng chuẩn RFC 8259.
  3. Gỡ bỏ hoàn toàn plugin `kk star rating` xuất `CreativeWorkSeries` và block `QAPage` giả lập trên trang sản phẩm (ví dụ `/dock-houses/`), đồng thời không gán nhầm `BlogPosting` với `"typicalAgeRange": "13 - 80"` cho trang sản phẩm.

### 2.3. Chuẩn hóa Trailing Slash trong Internal Links & Sitemap
- Trong menu Elementor và liên kết nội bộ: thêm dấu `/` cuối URL (ví dụ `/cua-cuon-nhanh-hsd01-nf/` thay vì `/cua-cuon-nhanh-hsd01-nf`) để loại bỏ chuỗi 301 redirect nội bộ trên mọi lượt click và crawl.
- Trong **Rank Math → Sitemap Settings**:
  - Tắt **Author Sitemap** (`author-sitemap.xml` đang index `/author/sgnp2023/`).
  - Loại khỏi Sitemap & đặt `noindex` cho: `/update-function/`, `/khao-sat-event/`, `/chua-phan-loai/`.
  - Loại `/gio-hang/`, `/thanh-toan/`, `/tai-khoan/` khỏi `page-sitemap.xml` (hiện đang có thẻ `noindex` nhưng vẫn nằm trong XML sitemap).

### 2.4. Sửa lỗi 404 font `SVN-Gilroy.woff` & chồng chéo Widget Mobile
- **Font 404**: Sửa đường dẫn `@font-face` từ `/uploads/2024/06/SVN-Gilroy.woff` thành `/wp-content/uploads/2024/06/SVN-Gilroy.woff` (hoặc kiểm tra file thực tế trên server) và thêm `font-display: swap;`.
- **Mobile Sticky Widget overlap** (xác nhận qua ảnh chụp `saigonnamphat_vn_mobile.png`):
  Thanh floating bên trái (`Gọi điện / Zalo / Facebook`) đang che nút CTA `VỀ CHÚNG TÔI` và chữ bên trái trên màn hình `390x844`. Đề xuất CSS cho `@media (max-width: 767px)`: chuyển thanh liên hệ nổi thành bottom-bar ngang cố định dưới đáy (`position: fixed; bottom: 0; left: 0; right: 0; display: flex;`) kèm `body { padding-bottom: 64px; }` để không che nội dung.

---

## 3. Đồng bộ Thực thể & NAP (On-Site + Off-Site)

1. **Thống nhất địa chỉ Chi nhánh Hà Nội trên `/lien-he/` và Footer**:
   - Hiện trang `/lien-he/` hiển thị song song 2 địa chỉ khác nhau cho cùng CN Hà Nội: `Số 15 liền kề 11A khu Đô thị Mỗ Lao, Phường Mộ Lao, Quận Hà Đông` (phần thân) và `Số 15 liền kề 11A, Phường Đại Mỗ, Thành phố Hà Nội` (footer). Hãy chọn 1 định dạng chuẩn thống nhất trên toàn bộ website, Google Business Profile và trang vàng.
2. **Thống nhất Email liên hệ**:
   - Footer dùng `Sales@saigonnamphat.vn` trong khi `Organization` schema dùng `marketing@saigonnamphat.vn` — hãy dùng chung email bán hàng/liên hệ chính thức (hoặc khai báo rõ theo từng `ContactPoint`).
3. **Bổ sung kênh Off-Site Authority (Chú ý GEO)**:
   - Tạo trang công ty chính thức trên **LinkedIn** (`Sai Gon Nam Phat JSC` / `Sài Gòn Nam Phát`), liên kết ngược về `https://saigonnamphat.vn/` và đưa vào `sameAs`.
   - Kiểm tra & cập nhật link website trong mô tả kênh **YouTube** (`https://www.youtube.com/@SaiGonNamPhat`) và **Facebook** (`https://www.facebook.com/saigonnamphat.vn`) dùng đúng `https://saigonnamphat.vn/`.
   - Đảm bảo 4 Google Business Profile (Trụ sở Tân Phú, Nhà máy KCN Tân Tạo, CN Hà Nội, CN Đà Nẵng) khớp 100% tên thương hiệu, SĐT và địa chỉ với schema `Place` trên website.
