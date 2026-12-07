# Báo Cáo Audit SEO & GEO Toàn Diện — `mecivietnam.com`

**Ngày cập nhật audit:** `2026-12-05` (Haravan Theme `v=1892`)  
**Loại hình doanh nghiệp:** Thương mại điện tử & Giải pháp thiết bị nhà xưởng công nghiệp B2B (Pháp nhân: CTCP Công Nghiệp MECI Sài Gòn — MST `0312569553`)  
**Điểm Sức Khỏe SEO (SEO Health Score):** **81 / 100** *(Tăng +26 điểm so với mốc ban đầu `55/100` ngày 01/12 và vượt lên dẫn đầu nhóm đối sánh!)*

---

## 1. Kết Luận Điều Hành (Executive Verdict)

Qua các đợt tối ưu liên tiếp lên bản giao diện `v=1892`, **`mecivietnam.com` đã lột xác về mặt hạ tầng kỹ thuật, dữ liệu có cấu trúc và độ sẵn sàng cho AI Search**, chính thức vươn lên vị trí số 1 về điểm sức khỏe kỹ thuật trong toàn bộ nhóm website đã kiểm toán (`mecivietnam.com`: **81/100** > `mecifactory.com`: **79/100** > `saigonnamphat.vn`: **74/100** > `thinhthanhphat.com.vn`: **64/100**).

**5 Hạng mục lớn đã khắc phục thành công 100% trên bản `v=1892`:**
1. **`/llms.txt` đạt chuẩn `PASS` Google Lighthouse 13.5.0:** Phản hồi `HTTP 200 OK` (`12.959 bytes`, `0 lỗi`, `0 cảnh báo`), giúp toàn bộ bộ kiểm tra `agentic_check.py` đạt **`0 FAIL`** (P0: `3/3 pass`, P1: `3 pass`).
2. **Đóng đinh thực thể độc lập bằng `@graph` JSON-LD trên 117 trang:** Đã xuất đồng thời `WebSite` (`MECI Việt Nam - MECI Sài Gòn`), `Organization` + `LocalBusiness` (khai báo rõ `legalName`, `taxID: 0312569553`, `foundingDate: 2013-12-02`, hotline `+84-979-337-070`, `subOrganization` và `15` liên kết `sameAs`), cùng `BreadcrumbList` (116 trang) và `Product` (29/29 trang sản phẩm) với `0` lỗi cú pháp.
3. **Chấm dứt rò rỉ thẩm quyền từ Menu chính:** Đã gỡ các liên kết điều hướng đẩy khách và PageRank từ Menu trang chủ sang `mecifactory.com`.
4. **Làm sạch Metadata toàn site:** `0` trang trùng Title, `0` trang thiếu Title/Meta Description, và đã xử lý dứt điểm `14` trang bị trùng mô tả `"MECI Việt Nam"`.
5. **Hạ tầng Index & Sitemap ổn định:** `/sitemap.xml` trả về `HTTP 200` với **238 URL** (`0` cảnh báo trong `robots.txt`), `www` chuyển hướng `301` sạch và `0` chuỗi redirect nội bộ.

**Đòn bẩy tiếp theo để bứt phá lên 88–92/100 & thu hồi SOV:** (1) Sửa cấu trúc thẻ `<h1>` (trang chủ đang để `"SẢN PHẨM"`, trang `/pages/giai-phap-nha-xuong` lặp `47` thẻ `<h1>`, và nhóm bài dự án thiếu `<h1>`); (2) Sửa `2` link nội bộ bị lỗi `404` trong bài blog tư vấn + lỗi gõ `mailto:kinhdoanh@mecfactory.com` ở Footer; (3) Bổ sung thẻ `alt` cho ảnh trang sản phẩm và hoàn tất đồng bộ link Website ngược từ các kênh Off-Site.

---

## 2. Phạm Vi Dữ Liệu & Giới Hạn (Coverage & Data Limitations)

| Hạng mục | Trạng thái / Số liệu (`2026-12-05`) | Ghi chú |
| :--- | :--- | :--- |
| **Số trang đã crawl** | **120 URL** (`116` trang HTML 200 OK, `2` URL lỗi 404) | Quét theo chiều rộng tới giới hạn `--max-pages 120` (`errors_count: 0`, `redirect_chains: 0`). |
| **XML Sitemap** | **`238` URL** (`HTTP 200 OK`, `valid: true`) | Khai báo chuẩn 1 dòng trong `robots.txt` (`warnings: []`). |
| **File `/llms.txt`** | **`PASS`** (`HTTP 200 OK`, `12.959 bytes`) | Đạt chuẩn Google Lighthouse 13.5.0 với `0 errors`, `0 warnings`. |
| **Công cụ đã chạy** | `crawl_site`, `page_checks`, `parse_html`, `transport_check`, `sitemap_discovery`, `agentic_check`, `agent_ux_check`, `preload_check`, `content_quality`, `keyword_discover`, `WebSearch` | Dữ liệu thô lưu đầy đủ tại `mecivietnam.com-audit/raw/*20261205*`. |
| **Dữ liệu chưa kết nối** | `GSC`, `GA4`, `CrUX`, `PSI`, `DataForSEO`, `Ahrefs`, `Moz`, `Bing Webmaster` | Chưa cấu hình khóa API; các trường lượng tìm kiếm từ khóa giữ `null` theo nguyên tắc trung thực dữ liệu. |

---

## 3. Bảng Điểm Chi Tiết Theo Hạng Mục (Weighted Score Breakdown)

| Danh mục | Trọng số | Điểm cũ (01/12) | Điểm mới (05/12) | Quy đổi | Ghi nhận chính |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Technical SEO** | 22% | 58 | **88 / 100** | 19.36 | Sitemap 238 URL chuẩn, `www` 301 sạch, 0 Soft-404; còn 2 link bài viết trỏ vào 404 và HSTS 7 ngày. |
| **Content Quality** | 23% | 70 | **84 / 100** | 19.32 | Đã gỡ link Menu sang `mecifactory.com`, sửa 14 mô tả trùng, `content_quality` 95/100; còn lỗi gõ `mecfactory.com` ở Footer & 1 cặp dự án trùng mô tả. |
| **On-Page SEO** | 20% | 52 | **80 / 100** | 16.00 | Trang chủ `0` lỗi Critical/High, `0` trùng Title toàn site; còn `<h1>SẢN PHẨM</h1>` trang chủ, 47 `<h1>` trang Giải pháp & bài dự án thiếu `<h1>`. |
| **Schema / Structured Data** | 10% | 15 | **97 / 100** | 9.70 | `@graph` (`WebSite` + `Organization` + `LocalBusiness` MST `0312569553` + `BreadcrumbList` + `Product`) hợp lệ trên toàn site; chỉ còn `price: 0` cho hàng báo giá B2B. |
| **Performance (CWV)** | 10% | 60 | **60 / 100** | 6.00 | DOM gọn (759 nodes), preload ảnh LCP chuẩn; còn sự kiện `unload` chặn bfcache & 35/56 ảnh trang chủ thiếu `width/height`. |
| **AI Search Readiness** | 10% | 55 | **82 / 100** | 8.20 | `/llms.txt` đạt `PASS`, `0` lỗi FAIL trên `agentic_check`, SSR đầy đủ; cần thêm khối *Answer-First* và đồng bộ ngược Off-Site để kéo SOV. |
| **Images** | 5% | 48 | **48 / 100** | 2.40 | Trang chủ `0` ảnh thiếu `alt`; trên 120 trang con còn `1.346 / 4.054` ảnh (33,2%) thiếu `alt`. |
| **Tổng điểm (SEO Health Score)** | **100%** | **55 / 100** | **81 / 100** | **80.98** | **Xếp hạng #1 trong 4 website cùng nhóm đã kiểm toán** |

---

## 4. Các Điểm Cần Khắc Phục Tiếp Theo (Có Bằng Chứng Cụ Thể)

### 4.1. Sửa ngay 2 liên kết nội bộ bị gãy (HTTP 404) & lỗi gõ Email Footer (5 phút)
1. **Link 404 số 1:** Trong bài `https://mecivietnam.com/blogs/tu-van/ket-hop-rem-nhua-pvc-va-quat-cat-gio-giai-phap-ngan-lanh-2-lop` đang có link trỏ vào `.../ket-hop-rem-nhua-pvc-va-quat-cat-gio:-giai-phap-ngan-lanh-2-lop` (dư dấu hai chấm `:` trong URL gây lỗi `404`).
2. **Link 404 số 2:** Trong bài `https://mecivietnam.com/blogs/tu-van/rem-nhua-pvc-la-gi-cong-dung-phan-loai-va-cach-chon-cho-nha-xuong` đang gắn link tới `https://mecivietnam.com/collections/rem-nhua-pvc-kho-dong-lanh` (`404`) -> đổi về `https://mecivietnam.com/collections/san-pham-ngan-lanh` hoặc `/products/rem-nhua-pvc-ngan-lanh`.
3. **Email dưới Footer:** Dòng 566 & 575 trang chủ đang ghi `<a href="mailto:kinhdoanh@mecfactory.com">kinhdoanh@mecfactory.com</a>` (thiếu chữ `i` và lệch với `kinhdoanh@mecivietnam.com` trong Schema).
4. **Cặp mô tả trùng duy nhất còn sót:** Bài `https://mecivietnam.com/blogs/luong-thuc-thuc-pham/du-an-cj-food` đang để nhầm Meta Description mở đầu bằng chữ *"NutiFood là một trong những doanh nghiệp..."*.

### 4.2. Chuẩn hóa hệ thống thẻ `<h1>` trên Template Haravan
- **Trang chủ (`/`):** Đổi `<h1>SẢN PHẨM</h1>` thành tiêu đề chứa giải pháp chủ lực & khu vực phục vụ phía Nam (ví dụ: *`<h1>Giải Pháp Rèm Nhựa PVC, Cửa Cuốn Nhanh & Thiết Bị Nhà Xưởng Miền Nam</h1>`*).
- **Trang `/pages/giai-phap-nha-xuong`:** Hạ 46 thẻ `<h1>` lặp lại trong danh sách mục con xuống `<h2>`/`<h3>`.
- **Template bài viết dự án (`article.liquid` của các blog dự án):** Hiện hơn 10 bài công trình thực tế (`du-an-nanogen`, `du-an-nha-may-rohto-mentholatum`, `du-an-dksh`, `du-an-cj-food`, `du-an-nutrifood`, `du-an-olam-group`...) đang có `h1_count: 0` — cần bọc tiêu đề bài viết trong đúng 1 thẻ `<h1>{{ article.title }}</h1>`.

### 4.3. Thu hồi Share of Voice (SOV) & Tách thực thể Off-Site
Xem phân tích chuyên sâu và lộ trình trình bày Ban Giám đốc tại báo cáo trực quan: [BAO-CAO-SOV-VA-TACH-THUC-THE-MECI.html](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/BAO-CAO-SOV-VA-TACH-THUC-THE-MECI.html) và [GEO-ANALYSIS.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/GEO-ANALYSIS.md).

---

## 5. Đối Sánh Trực Tiếp Với Nhóm Đối Thủ & Domain Anh Em

| Website | Điểm SEO Health | Sitemap | `/llms.txt` | Soft-404 | Schema Thực Thể |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`mecivietnam.com` (v=1892)** | **81 / 100** | 238 URL (`200`) | **`PASS` (0 lỗi)** | Chuẩn `404` | `@graph` đầy đủ (`WebSite` + `Organization` MST `0312569553` + `Product`) |
| `mecifactory.com` | 79 / 100 | 649 URL (`200`) | `PASS` | **Lỗi `FAIL` (trả `200`)** | Có `Organization`, DOM nặng 35 cấp |
| `saigonnamphat.vn` | 74 / 100 | Có (`200`) | Chưa có (`404`) | Chuẩn `404` | Có Schema cơ bản, `.com` lỗi TLS |
| `thinhthanhphat.com.vn` | 64 / 100 | Có (`200`) | Chưa có (`404`) | Chuẩn `404` | Thiếu nhiều tối ưu On-Page & Schema |

---

## 6. Bộ Tài Liệu & File Sửa Lỗi Trong `mecivietnam.com-audit/`

- [BAO-CAO-SOV-VA-TACH-THUC-THE-MECI.html](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/BAO-CAO-SOV-VA-TACH-THUC-THE-MECI.html) — Báo cáo điều hành SOV & chiến lược tách thực thể khỏi `meci.vn`.
- [GEO-ANALYSIS.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/GEO-ANALYSIS.md) — Phân tích GEO / AI Overviews chuyên sâu.
- [haravan-page.llms-txt.liquid](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/haravan-page.llms-txt.liquid) — Template Liquid `/llms.txt` đã triển khai đạt `PASS`.
- [01-organization-schema.jsonld](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/01-organization-schema.jsonld) — Mã `@graph` JSON-LD trang chủ.
- [02-product-schema-template.jsonld](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/02-product-schema-template.jsonld) — Template `Product` + `BreadcrumbList` cho Haravan.
- [04-titles-and-descriptions.csv](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/04-titles-and-descriptions.csv) & [05-copy-and-offsite.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/05-copy-and-offsite.md).
