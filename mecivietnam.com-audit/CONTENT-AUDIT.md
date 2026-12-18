# Báo Cáo Đánh Giá Chất Lượng Nội Dung & E-E-A-T — `https://mecivietnam.com/`

**Ngày kiểm tra trực tiếp:** `2026-12-04` (Haravan Theme `v=1886`)  
**Phạm vi phân tích:** Trang chủ (`/`), Về chúng tôi (`/pages/trang-ve-chung-toi`), Liên hệ (`/pages/lien-he`), Giải pháp (`/pages/giai-phap-nha-xuong`), Dự án (`/blogs/luong-thuc-thuc-pham/du-an-cj-food`), Sản phẩm (`/products/bo-trum-tui-khi`, `/products/cua-cuon-dang-luoi`), Tư vấn báo giá (`/blogs/tu-van/...`) + thống kê 100 URL đã crawl.

> **Lưu ý phương pháp (Google Docs 06/2026 & Sept 2025 QRG):** Điểm số dưới đây là thang đo heuristic nội bộ của `seo-content` (ưu tiên **Trustworthiness** cao nhất theo đúng hướng dẫn của Google), không phải điểm xếp hạng nội bộ của Google. Với tiếng Việt, báo cáo không dùng công thức Flesch tiếng Anh mà đo độ dài câu, mật độ thông số kỹ thuật (`mm`, `m/s`, `°C`, `ISO`, `GMP`, `HACCP`) và kiểm tra mâu thuẫn dữ kiện chéo.

---

## 1. Điểm Tổng Hợp

- **Content Quality & E-E-A-T Score:** **60 / 100** *(Mức Trung bình Khá — Nền tảng năng lực thực tế tốt nhưng bị kéo tụt bởi lỗi nhân đôi nội dung trong template Haravan, trang chủ/giới thiệu quá mỏng, thiếu tác giả/ngày cập nhật và mâu thuẫn thông tin tin cậy).*
- **AI Citation Readiness (GEO Content Signals):** **56 / 100**
- **Kiểm tra văn mẫu AI (`content_quality.py`):** **Sạch (`filler_score: 0`, `ai_pattern_score: 0`)** trên toàn bộ các trang kiểm tra — nội dung do người viết thực tế, không dính văn mẫu AI sáo rỗng.

### Bảng Điểm E-E-A-T Chi Tiết (Mô hình trọng số 20 / 25 / 25 / 30)

| Yếu tố | Điểm | Tín hiệu thực tế ghi nhận trên `mecivietnam.com` |
| :--- | :---: | :--- |
| **Experience (Trải nghiệm thực tế)** | **13 / 20** | **(+)** Có dự án thi công thật tại nhà máy lớn (CJ Foods, Ojitex, Rohto, DKSH, Nutrifood) và ảnh chụp thực tế.<br>**(-)** Bài dự án (`/du-an-cj-food`, 697 từ) thiếu thẻ `<h1>`, câu dài (`30,2` từ/câu) và thiếu số liệu đo lường trước/sau lắp đặt (tiết kiệm điện, chênh lệch nhiệt độ, quy cách lắp). |
| **Expertise (Chuyên môn kỹ thuật)** | **15 / 25** | **(+)** Nội dung gốc trang sản phẩm sâu (~1.400–1.700 từ đơn nhất, 4 bảng thông số, 17–25 cụm đơn vị kỹ thuật/trang); bài báo giá đèn diệt côn trùng có 3 bảng giá rõ (`density: 0.709`).<br>**(-)** **0%** bài tư vấn có tên tác giả/kỹ sư thẩm định; bài chủ lực `/bao-gia-cua-cuon-nhanh-pvc` (1.639 từ) lại có **0 bảng giá** và mật độ dữ liệu cực thấp (`density: 0.137`, gắn cờ `low-density`). |
| **Authoritativeness (Thẩm quyền)** | **14 / 25** | **(+)** Thương hiệu hơn 15 năm trong ngành phụ trợ nhà xưởng; bản `v=1886` đã gắn `Organization` + `Product` + `BreadcrumbList` JSON-LD.<br>**(-)** Tự làm thất thoát thẩm quyền sang site anh em: trang `/pages/trang-ve-chung-toi` đặt **5 link** sang flipbook của `mecifactory.com`, `/pages/giai-phap-nha-xuong` đặt **2 link** sang `mecifactory.com`. |
| **Trustworthiness (Độ tin cậy — Quan trọng nhất)** | **18 / 30** | **(+)** HTTPS chuẩn, có Mã số thuế (`0312569553`), địa chỉ thực và đã đồng bộ hotline `0979 337 070` vào Schema.<br>**(-)** **4 lỗi làm giảm độ tin cậy:** (1) Sai chính tả email `kinhdoanh@mecfactory.com` (thiếu chữ `i`) trên trang Liên hệ & Về chúng tôi; (2) Nhét 4 link Web 2.0 vệ tinh (`blogspot`, `weebly`, `sites.google`, `gitbook`) vào `Organization.sameAs`; (3) Lệch năm giữa `<title>` (`2025`) và `<h1>` (`2026`) ở bài báo giá cửa cuốn nhanh + **0 bài blog có ngày đăng/cập nhật**; (4) Địa chỉ Schema còn giữ `"Quận 12"` trong khi trang Liên hệ đã bỏ `"Quận 12"`. |
| **Tổng cộng** | **60 / 100** | — |

---

## 2. Đánh Giá Nhanh Bài Kiểm Tra "Who / How / Why" Của Google

| Câu hỏi | Đánh giá | Bằng chứng trực tiếp |
| :--- | :---: | :--- |
| **WHO (Ai tạo ra nội dung?)** | **Yếu** | Cả chuyên mục `/blogs/tu-van/` và `/blogs/du-an...` đều khuyết danh (`0` author byline, `0` hồ sơ kỹ sư, `0` `Article` Schema). Trang `/pages/trang-ve-chung-toi` chỉ có **186 từ**, thiếu `<h1>`, `density = 0.0` và đẩy người đọc sang `mecifactory.com` để xem hồ sơ năng lực. |
| **HOW (Nội dung tạo ra thế nào?)** | **Trung bình** | Trang sản phẩm và bài đèn diệt côn trùng thể hiện rõ quy cách gia công/lắp đặt thực tế; nhưng bài `/bao-gia-cua-cuon-nhanh-pvc` viết dài 1.639 từ mà không đưa ra được bảng cấu hình/đơn giá tham khảo nào. |
| **WHY (Mục đích tồn tại?)** | **Khá** | Nội dung hướng tới giải quyết bài toán nhà xưởng thực sự (không dùng AI đẻ bài hàng loạt), nhưng cấu trúc blog còn trộn lẫn 35/53 URL ngắn (<1.500 từ, nhiều trang danh mục dự án 347–390 từ dùng chung meta description `"MECI Việt Nam"`). |

---

## 3. Các Vấn Đề Nội Dung Nghiêm Trọng Nhất Phát Hiện Hôm Nay (`2026-12-04`)

### 1. [Critical] Template Sản Phẩm Haravan đang nhân đôi 100% bài mô tả (`repetition_score: 93–94/100`)
- **Bằng chứng:** Trên `/products/bo-trum-tui-khi` (3.408 từ) và `/products/cua-cuon-dang-luoi` (2.843 từ), toàn bộ danh sách thẻ `<h2>` từ mục `Thông tin chi tiết về sản phẩm` → mục `1..6` bị **in lặp lại nguyên văn 2 lần liên tiếp trong cùng HTML DOM** (1 bản cho giao diện desktop, 1 bản cho mobile ẩn bằng CSS).
- **Hệ quả:** Làm phình gấp đôi DOM sản phẩm, nhân đôi thẻ `<h2>` và đẩy chỉ số lặp `repetition_score` lên **93–94%**, dễ bị bộ lọc chất lượng xem là nội dung ẩn/lặp bất thường.
- **Cách sửa:** Trong `product.liquid`, dùng CSS responsive trên **1 khối `{{ product.description }}` duy nhất** thay vì render 2 lần cho desktop và mobile.

### 2. [High] Trang chủ chỉ có **75 từ văn bản thực chất** và Trang "Về chúng tôi" chỉ có **186 từ**
- **Bằng chứng:** Khi tách bỏ menu, footer và tên thẻ sản phẩm bằng `trafilatura`, trang chủ `https://mecivietnam.com/` chỉ còn **75 từ** văn xuôi (kèm câu lặp từ *"năng lực nghiệp vụ và sự tận tâm tận tụy"*) và thẻ `<h1>` vẫn là `"SẢN PHẨM"`. Trang `/pages/trang-ve-chung-toi` chỉ có **186 từ** (< ngưỡng sàn 400 từ của About page), **0 thẻ `<h1>`**, 2 thẻ `<h2>` rỗng và nhúng 5 link ra `mecifactory.com`.
- **Hệ quả:** Cả Google lẫn AI Search (ChatGPT, AI Overviews) không có đoạn định nghĩa độc lập nào trên trang chủ/trang giới thiệu để trích dẫn năng lực 15+ năm, nhà xưởng, chứng chỉ ISO/GMP/HACCP của `mecivietnam.com`.

### 3. [High] Hỏng cấu trúc Heading trên Landing Page & Bài Dự Án (`47 H1` vs `0 H1`)
- **Bằng chứng:**
  - `/pages/giai-phap-nha-xuong` (1.194 từ): Chứa **47 thẻ `<h1>`** (`'TỔN THẤT BAO NHIÊU VÌ'`, `'NỖI ĐAU'`, `'CÔN TRÙNG'`...) và **0 thẻ `<h2>`**.
  - `/blogs/luong-thuc-thuc-pham/du-an-cj-food` (697 từ) và `/pages/trang-ve-chung-toi` (186 từ): **0 thẻ `<h1>`**.
  - `/blogs/tu-van/bao-gia-cua-cuon-nhanh-pvc`: Thẻ `<h2>` đầu tiên lặp y hệt `<h1>`, trong khi `<title>` ghi **năm 2025** nhưng `<h1>` ghi **năm 2026**.

### 4. [High] Sai lệch Email, Web 2.0 trong `sameAs` & Trùng lặp Meta Description
- **Email sai chính tả:** `kinhdoanh@mecfactory.com` (thiếu chữ **`i`**) hiển thị công khai trên `/pages/lien-he` và `/pages/trang-ve-chung-toi`.
- **`sameAs` lẫn Web 2.0 vệ tinh:** JSON-LD trang chủ (`v=1886`) đang khai báo `meciviet.blogspot.com`, `mecivietnam.weebly.com`, `sites.google.com/view/meci-vietnam/`, `mecivietnam.gitbook.io` trong `sameAs`. Chỉ nên giữ các kênh chính danh (Facebook, YouTube đồng nhất với footer, LinkedIn Company, Zalo OA) để bảo toàn Trust.
- **14 trang trùng Meta Description `"MECI Việt Nam"`:** Toàn bộ các trang danh mục dự án (`/blogs/du-an-khac`, `/blogs/logistics`, `/blogs/duoc-pham-thiet-bi-y-te`...) đang để chuỗi mặc định `"MECI Việt Nam"` (13 ký tự, dưới ngưỡng tối thiểu 120 ký tự).

### 5. [Medium] Bài Báo Giá thiếu Bảng Giá & Thiếu Tác Giả / Ngày Cập Nhật Toàn Blog
- `/blogs/tu-van/bao-gia-cua-cuon-nhanh-pvc` (1.639 từ) có `0` bảng dữ liệu và chỉ `1` token thông số (`density: 0.137`), trái ngược hoàn toàn với bài đèn diệt côn trùng (`3` bảng, `density: 0.709`).
- Toàn bộ bài viết thiếu thẻ `<time datetime="...">` (Ngày đăng / Ngày cập nhật), thiếu tên kỹ sư/chuyên gia biên soạn và chưa có `Article` JSON-LD.

---

## 4. Khuyến Nghị Hành Động & Mẫu Nội Dung Sửa Ngay

### Ưu tiên 1 (Sửa trong Template Haravan — Tác động toàn site)
1. **`product.liquid`:** Xóa khối `{{ product.description }}` render trùng lần 2 trên toàn bộ 29 trang sản phẩm (kéo `repetition_score` từ `94%` về `<20%`).
2. **`article.liquid`:**
   - Bọc tiêu đề bài viết trong đúng **1 thẻ `<h1>`** (hiện bài dự án CJ Food đang mất `<h1>`).
   - Hiển thị rõ **Tác giả / Ban Kỹ Thuật MECI Việt Nam** + **Ngày cập nhật (`<time datetime="...">`)** ngay dưới `<h1>` và xuất tự động `Article` JSON-LD (`headline`, `datePublished`, `dateModified`, `author`, `publisher`).
3. **Footer / Liên hệ / Schema:** Sửa ngay lỗi gõ `kinhdoanh@mecfactory.com` (xác nhận lại domain email đúng), gỡ 4 link `blogspot`/`weebly`/`sites.google`/`gitbook` khỏi `sameAs`, và thống nhất cách ghi địa chỉ Phường Tân Thới Hiệp giữa giao diện và JSON-LD.

### Ưu tiên 2 (Nâng cấp Nội dung 4 Trang Chiến Lược)
1. **Trang chủ (`/`):** Đổi `<h1>SẢN PHẨM</h1>` thành `<h1>` chứa giải pháp cốt lõi + thêm đoạn giới thiệu **130–160 từ** ngay 30% đầu trang (sửa câu lặp *"tận tâm tận tụy"*):
   > **<h1>Giải Pháp Rèm Nhựa PVC, Cửa Cuốn Nhanh & Thiết Bị Nhà Xưởng Công Nghiệp</h1>**  
   > **MECI Việt Nam** (MECI Sài Gòn — MST `0312569553`) là đơn vị trực tiếp sản xuất, cung cấp và thi công giải pháp kiểm soát môi trường nhà xưởng với hơn 15 năm kinh nghiệm tại TP.HCM và các tỉnh công nghiệp phía Nam. Các dòng sản phẩm chủ lực gồm **rèm nhựa PVC ngăn lạnh/ngăn côn trùng, cửa cuốn nhanh PVC tốc độ cao (0,8–2,0 m/s), quạt cắt gió, đèn diệt côn trùng và thiết bị xuất nhập hàng (Dock Leveler, Bộ trùm túi khí)** — đáp ứng tiêu chuẩn kiểm định **ISO, GMP, HACCP** cho hơn 21.700 khách hàng nhà máy thực phẩm, dược phẩm, điện tử và kho vận.
2. **Trang Về chúng tôi (`/pages/trang-ve-chung-toi`):** Nâng từ 186 từ lên **500–700 từ** trực tiếp trên `mecivietnam.com` (lịch sử hình thành, quy mô xưởng gia công tại TP.HCM, quy trình khảo sát–lắp đặt–bảo hành 24/7, chứng chỉ CO/CQ/HACCP) và nhúng PDF hồ sơ năng lực nội bộ thay vì đẩy 5 link sang `mecifactory.com`.
3. **Trang Giải pháp (`/pages/giai-phap-nha-xuong`):** Chuyển 46 thẻ `<h1>` trang trí thành `<h2>` / `<h3>` / `<div>`, chỉ giữ duy nhất 1 thẻ `<h1>Giải Pháp Kiểm Soát Môi Trường & Kho Vận Nhà Xưởng</h1>`.
4. **Bài Báo giá Cửa cuốn nhanh (`/blogs/tu-van/bao-gia-cua-cuon-nhanh-pvc`):** Đồng bộ `<title>` lên **năm 2026**, xóa `<h2>` lặp `<h1>`, thêm đoạn trả lời nhanh 50 từ ở đầu bài và **bổ sung 1 bảng khoảng giá tham khảo theo kích thước/model** (tiêu chuẩn, tự phục hồi, kho lạnh âm sâu) giống cấu trúc thành công của bài đèn diệt côn trùng.
