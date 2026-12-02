# Copywriting & Off-Site Entity Disambiguation Fixes

## 1. Trang chủ (`https://mecivietnam.com/`) — Above-the-Fold Hero Copy
Hiện tại trang chủ dùng ảnh banner tĩnh làm Hero, không có thẻ `<h1>` HTML và không có nút CTA rõ ràng trên màn hình đầu tiên.

**Đề xuất chèn khối Hero HTML (chữ thật, giữ nguyên thiết kế thương hiệu):**
- **Thẻ `<h1>`:** `Giải Pháp Rèm Nhựa PVC & Cửa Cuốn Nhanh Cho Nhà Xưởng Công Nghiệp`
- **Đoạn mô tả ngắn (Subheadline):** `Hơn 15 năm kinh nghiệm cung cấp và thi công rèm nhựa PVC, cửa cuốn tốc độ cao, quạt cắt gió, đèn diệt côn trùng và thiết bị loading dock đạt chuẩn ISO, GMP, HACCP tại TP.HCM, Bình Dương, Đồng Nai và các tỉnh lân cận.`
- **CTA chính:** `Nhận Tư Vấn & Báo Giá` (trỏ tới `/pages/lien-he` hoặc modal khảo sát)
- **CTA phụ:** `Xem Danh Mục Sản Phẩm` (trỏ tới `/collections/all`)

## 2. Sửa lỗi cấu trúc Heading trên `/pages/giai-phap-nha-xuong`
- Trang `/pages/giai-phap-nha-xuong` hiện đang có **47 thẻ `<h1>`** (có thể do template lặp thẻ `<h1>` cho từng mục giải pháp).
- **Khắc phục:** Chỉ giữ lại đúng **1 thẻ `<h1>`** cho tiêu đề chính của trang, chuyển 46 thẻ `<h1>` còn lại thành `<h2>` hoặc `<h3>`.

## 3. Khắc phục lỗi Mobile Floating Buttons che nội dung
- Trên màn hình mobile (`390x844`), 2 nút nổi **Zalo** và **Gọi điện** ở góc dưới bên trái đang đè lên thẻ sản phẩm đầu tiên (`CỬA CUỐN NHANH PVC`).
- **Khắc phục:** Thu gọn kích thước nút nổi trên mobile (`44x44px`), đẩy sát mép hoặc chuyển thành thanh bottom-bar cố định gọn gàng có `padding-bottom` cho body.

## 4. Đồng nhất thực thể thương hiệu (Off-Site Entity Consistency)
Khi tìm kiếm `"MECI Việt Nam"` hoặc các từ khóa ngành trên Google/AI Search, các nguồn được trích dẫn chủ yếu là `meci.vn`, `remnhuapvc.com.vn`, `mecifactory.com` thay vì `mecivietnam.com`:
1. **Kiểm tra chính tả Email:** Footer/Liên hệ trên `mecivietnam.com` đang ghi `mailto:kinhdoanh@mecfactory.com` (thiếu chữ `i` so với `mecifactory.com`). Cần xác minh lại ngay với bộ phận IT/Sales.
2. **Liên kết thực thể chéo:** Nếu `mecivietnam.com` là website chính thức khu vực miền Nam (MECI Sài Gòn) thuộc hệ thống MECI, cần gắn `Organization` JSON-LD (`sameAs` trỏ đúng Facebook, YouTube, LinkedIn, Zalo) và thống nhất tên gọi + số hotline (`0979 33 70 70`) trên Google Business Profile, Facebook, YouTube và website tổng `meci.vn`.
3. **Liên kết ra `mecifactory.com`:** Trên menu/footer của `mecivietnam.com` đang có các link dịch vụ trỏ ra domain ngoài `mecifactory.com`. Nếu muốn giữ traffic và SEO authority trên `mecivietnam.com`, nên cân nhắc hợp nhất nội dung dịch vụ về `mecivietnam.com` hoặc gắn rõ mối quan hệ thương hiệu.
