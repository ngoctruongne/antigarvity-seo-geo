# Kế Hoạch Hành Động SEO & GEO — `mecivietnam.com` (Cập nhật `2026-12-05`)

## A. Hạng Mục Nền Tảng Đã Hoàn Thành Trên Bản `v=1892` ✅

- ✅ **Khôi phục `/sitemap.xml` (`HTTP 200`, 238 URL)** và làm sạch khai báo trong `robots.txt` (`warnings: []`).
- ✅ **Hợp nhất chuyển hướng `301`** từ `www.mecivietnam.com` về `https://mecivietnam.com/`.
- ✅ **Triển khai `@graph` JSON-LD trên toàn site (117 trang):** `WebSite` + `Organization` + `LocalBusiness` (gắn `legalName: Công ty Cổ phần Công nghiệp MECI Sài Gòn`, `taxID: 0312569553`, `telephone: +84-979-337-070`, `subOrganization` và `15` link `sameAs`) + `BreadcrumbList` + `Product`.
- ✅ **Xuất bản `/llms.txt` đạt chuẩn `PASS` Google Lighthouse 13.5.0** (`12.959 bytes`, `0 errors`, `0 notes`).
- ✅ **Gỡ bỏ liên kết Menu Dịch vụ rò rỉ sang `mecifactory.com`** và **xử lý 14 trang bị trùng Meta Description `"MECI Việt Nam"`**.

---

## B. Quick Wins Cần Xử Lý Tiếp (Ngày 1–5)

| Ưu tiên | Hạng mục | Bề mặt | Công sức | Chi tiết thực hiện | Kiểm chứng (Verify) |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **High** | Sửa **2 liên kết nội bộ lỗi `404`** trong `/blogs/tu-van` | Codebase/CMS | Low | (1) Xóa dấu `:` thừa trong link bài `ket-hop-rem-nhua-pvc-va-quat-cat-gio...`; (2) Đổi link `/collections/rem-nhua-pvc-kho-dong-lanh` sang `/collections/san-pham-ngan-lanh` | `crawl_site.py` báo `broken_internal_links == []` |
| **High** | Chuẩn hóa thẻ `<h1>` trên Trang chủ, trang Giải pháp & các bài Dự án | Codebase/CMS | Low | Đổi `<h1>SẢN PHẨM</h1>` trang chủ sang tiêu đề giải pháp miền Nam; hạ 46 thẻ `<h1>` lặp trên `/pages/giai-phap-nha-xuong`; bọc `<h1>{{ article.title }}</h1>` cho các bài dự án | Mọi trang đích có đúng `h1_count == 1` |
| **Medium** | Sửa lỗi gõ email `mailto:kinhdoanh@mecfactory.com` dưới Footer & mô tả bài CJ Food | Codebase/CMS | Low | Đổi email ở dòng 566 & 575 Footer về `kinhdoanh@mecivietnam.com`; viết lại Meta Description riêng cho bài `du-an-cj-food` | `duplicate_descriptions == []` |
| **Medium** | Thêm `width`/`height` cho 35 ảnh trang chủ & `aria-label` cho 7 ô input | Codebase/CMS | Low | Khai báo kích thước tường minh cho ảnh để chống lệch bố cục (CLS) và tăng điểm Agent UX | `missing_dimensions == 0` & `agent_ux_check` > 90 |

---

## C. Đầu Tư Chiến Lược Để Tăng SOV & Chuyển Đổi B2B (Tuần 2–6)

| Ưu tiên | Hạng mục | Bề mặt | Công sức | Tác động kỳ vọng | Kiểm chứng (Verify) |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **High** | Đưa khối định nghĩa **Answer-First (140–160 từ)** + bảng thông số/khoảng giá tham khảo lên đầu trang chủ & 5 danh mục chính | Codebase/CMS | Medium | Tăng mạnh khả năng được Google AI Overviews, ChatGPT & Perplexity trích dẫn nguyên đoạn | Điểm Citability GEO tăng từ 52 lên >80/100 |
| **High** | Khóa vòng lặp xác thực 2 chiều Off-Site & tách Favicon nhận diện | Off-Site Accounts | Medium | Đổi toàn bộ ô Website trên 3 ghim Google Maps, Facebook, YouTube, LinkedIn, Zalo OA và thông báo trên `meci.vn` về `https://mecivietnam.com/` | Google SERP hiển thị Site Name riêng & tăng SOV |
| **High** | Bổ sung `alt` mô tả kỹ thuật tiếng Việt cho **1.346 ảnh thiếu `alt`** (ưu tiên 29 trang `/products/`) | Codebase/CMS | Medium | Thu hút traffic tìm kiếm hình ảnh công trình/thông số kỹ thuật B2B | Tỷ lệ thiếu `alt` trên sản phẩm < 5% |
| **Low** | Ẩn `price: "0"` trong `Offer` đối với hàng báo giá dự án & thêm `Article` Schema (`author`, `dateModified`) cho `/blogs/tu-van` | Codebase/CMS | Low | Làm sạch cảnh báo Merchant Listings & củng cố tín hiệu E-E-A-T kỹ thuật | Google Rich Results Test báo 0 cảnh báo |

---

## D. Lịch Kiểm Tra Lại Sau 30 Ngày (`2027-01-04`)

1. Kiểm tra Google Search Console / SERP xác nhận dòng tên trang web trên kết quả tìm kiếm đã chuyển từ `mecivietnam.com` sang **`MECI Việt Nam - MECI Sài Gòn`**.
2. Chạy lại `.\scripts\claude-seo.cmd run drift_compare.py https://mecivietnam.com/ --json` và `crawl_site.py` xác nhận `0` link 404 nội bộ.
3. Chạy lại bộ 8 truy vấn SOV trong [BAO-CAO-SOV-VA-TACH-THUC-THE-MECI.html](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/BAO-CAO-SOV-VA-TACH-THUC-THE-MECI.html) để đo mức tăng trưởng trích dẫn trực tiếp về `mecivietnam.com`.
