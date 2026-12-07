# Báo Cáo Kiểm Toán SEO & GEO Toàn Diện — `mecivietnam.com`

**Ngày kiểm toán:** 07/12/2026 (Haravan theme `v=1925`)  
**Tên miền:** `https://mecivietnam.com/`  
**Đơn vị pháp nhân:** Công ty Cổ phần Công nghiệp MECI Sài Gòn (`MST: 0312569553` · Hotline `0979 337 070`)  
**Loại hình doanh nghiệp:** Thương mại điện tử & Giải pháp công nghiệp B2B (Haravan)  
**Điểm Sức Khỏe SEO (SEO Health Score):** **`83 / 100`** *(tăng từ `81 / 100` ở bản `v=1892` dù đã áp dụng chấm điểm khắt khe hơn bằng dữ liệu CrUX thực tế)*

---

## 1. Kết Luận Điều Hành (Executive Verdict)

`mecivietnam.com` đã có **bước nhảy vọt rõ rệt về vệ sinh kỹ thuật và hình ảnh** ở phiên bản Haravan `v=1925`: **0 liên kết nội bộ lỗi 404**, **99,9% ảnh có thuộc tính `alt`** (chỉ còn `5 / 3.617` ảnh thiếu `alt`, giảm từ `33,2%`), **0 trùng lặp Title/Meta Description**, **Lighthouse SEO đạt `100/100`** trên cả Mobile và Desktop, và **GSC URL Inspection đạt `PASS`**.

Tuy nhiên, nhờ đã kết nối trực tiếp **Google APIs (Tier 2 — Full: PSI v5, CrUX 25 tuần, GSC, GA4)** và **Bing Webmaster Tools**, kiểm toán lần này phát hiện **3 điểm nghẽn tăng trưởng quan trọng nhất cần xử lý ngay**:
1. **Suy giảm Core Web Vitals thực tế trong 25 tuần gần đây (CrUX Origin):** Dù **CLS xuất sắc ở `0,00` (98,2% Tốt)**, toàn origin bị tăng **LCP từ `2,53s` → `3,86s`** (`49,1%` Tốt), **TTFB từ `930ms` → `1,45s`** và **INP từ `251ms` → `349ms`**.
2. **Mất cân đối lưu lượng & phân tán thực thể trên GSC:** Trong 28 ngày gần nhất (`251` click / `13.855` hiển thị, `CTR 1,81%`), riêng 1 bài blog thông tin (`/blogs/tin-tuc/con-thieu-than-la-gi`) chiếm **41,7% tổng hiển thị (`5.781`)** nhưng CTR chỉ `0,83%`, trong khi truy vấn tên pháp nhân đầy đủ *"công ty cổ phần công nghiệp meci sài gòn"* mới đứng **vị trí `23,5`** và nhóm từ khóa tiền mặt (`rèm nhựa pvc` vị trí `8,3`, `đèn diệt côn trùng` vị trí `8,4`) đang đứng ngay sát cửa vào Top 3.
3. **Lỗi cấu trúc `<h1>` và 1 lỗi duy nhất giữ Lighthouse Agentic ở `2/3`:** Nút `slick-prev` ở banner trang chủ thiếu `aria-label` (chỉ cần sửa 1 dòng là lên **`3/3`**), trang chủ vẫn để `<h1>SẢN PHẨM</h1>`, `/pages/giai-phap-nha-xuong` lặp **`47` thẻ `<h1>`** và `13` trang dự án/giới thiệu thiếu `<h1>`.

---

## 2. Phạm Vi Dữ Liệu & Giới Hạn Kiểm Toán

| Nguồn dữ liệu | Trạng thái | Phạm vi / Ghi chú |
|---|---|---|
| **Crawl toàn site (`crawl_site.py`)** | **Hoạt động** | Quét 100/237 URL sitemap (`HTTP 200: 100`, `0` lỗi, `truncated: true` do giới hạn mặc định `max_pages=100` — các số liệu toàn site là cận dưới). |
| **Google Search Console (`sc-domain:mecivietnam.com`)** | **Dữ liệu thật (28 ngày)** | 09/11/2026 – 06/12/2026: `251` click, `13.855` hiển thị, `CTR 1,81%`, vị trí TB `7,4`, 4 sitemap `0` lỗi, URL Inspection trang chủ `PASS`. |
| **Google Analytics 4 (`properties/519346565`)** | **Dữ liệu thật (28 ngày)** | `565` phiên Organic, `382` người dùng, `1.551` lượt xem trang; tỷ lệ tương tác trang chủ đạt `82,5%`. |
| **PageSpeed Insights v5 & CrUX 25 tuần** | **Dữ liệu thật + Lab** | Lighthouse `13.6.0` (Mobile & Desktop) + lịch sử CrUX 25 tuần liên tục của người dùng Chrome thực tế. |
| **Lighthouse 13.6.0 Agentic Browsing** | **Đo trực tiếp** | Đạt **`2/3`** trên cả Mobile và Desktop (`/llms.txt` PASS, CLS PASS, `agent-accessibility-tree` FAIL ở `button.slick-prev`). |
| **Bing Webmaster Tools API** | **Đã kết nối (`OK`)** | Xác minh thành công `mecivietnam.com` (`0` cảnh báo). Site mới đẩy hôm 07/12/2026 nên `sampled_inbound_link_count` hiện là `0` (chờ Bing đồng bộ 24–48h). |
| **Bối cảnh cập nhật Google** | **Đã đối chiếu** | Cửa sổ dữ liệu 28 ngày nằm trọn trong **November 2026 Core Update** (`10/11–24/11/2026`) và trước đợt **December 2026 Core Update**. |
| **Chưa kết nối** | DataForSEO, Moz | Không có Search Volume / KD / DA bên thứ ba (tất cả trường chưa đo giữ `null` tuyệt đối). |

---

## 3. Bảng Điểm Trọng Số Chi Tiết (`83 / 100`)

| Hạng mục | Trọng số | Điểm (`v=1925`) | Đóng góp | Đánh giá ngắn |
|---|---:|---:|---:|---|
| **Technical SEO** | 22% | **92 / 100** | 20,24 | 0 link 404, 0 redirect chain, GSC Inspection `PASS`, TLSv1.3; chỉ cần tăng HSTS & CSP. |
| **Content Quality** | 23% | **86 / 100** | 19,78 | `content_quality.py` 95/100, GA4 Engagement 82,5%, 0 trùng mô tả; cần tối ưu CTR & CTA thương mại. |
| **On-Page SEO** | 20% | **81 / 100** | 16,20 | Lighthouse SEO 100/100, 0 trùng Title; bị trừ điểm do `<h1>` trang chủ, 30 trang >1 `<h1>`, 13 trang 0 `<h1>`. |
| **Schema / Structured Data** | 10% | **85 / 100** | 8,50 | `@graph` chuẩn pháp nhân & `MST 0312569553`; cần thêm `FAQPage` và làm giàu `Product/Offer`. |
| **Performance (CWV)** | 10% | **64 / 100** | 6,40 | CLS thực tế `0,00` rất tốt, nhưng Origin LCP `3,86s` & INP `349ms` suy giảm rõ trong 25 tuần qua. |
| **AI Search Readiness** | 10% | **74 / 100** | 7,40 | `/llms.txt` PASS, Agentic `2/3`; cần thêm `aria-label` nút slick và mở WAF cho PerplexityBot/Claude. |
| **Images** | 5% | **88 / 100** | 4,40 | Nhảy vọt lên **99,9% có `alt`** (`5/3.617` thiếu); chỉ còn 15 ảnh trang chủ thiếu `width/height`. |
| **TỔNG ĐIỂM** | **100%** | **83 / 100** | **82,92** | **Tốt — Sẵn sàng bứt phá Top 3 thương mại và Agentic 3/3** |

---

## 4. Dữ Liệu Thực Tế Từ Google (GSC, GA4, CrUX 25 Tuần)

### 4.1. Xu hướng Core Web Vitals thực tế (CrUX 25 tuần — Toàn Origin)

| Chỉ số | 25 tuần trước (p75) | Hiện tại (p75) | Tỷ lệ Tốt (Trước → Nay) | Đánh giá |
|---|---:|---:|---:|---|
| **CLS** *(Ổn định bố cục)* | `0,01` | **`0,00`** | `86,2%` → **`98,2%`** | **Xuất sắc (Cải thiện mạnh)** |
| **LCP** *(Tải nội dung lớn nhất)* | `2,53s` | **`3,86s`** | `74,8%` → **`49,1%`** | **Cần ưu tiên sửa (Suy giảm)** |
| **INP** *(Độ trễ tương tác)* | `251ms` | **`349ms`** | `67,3%` → **`54,7%`** | **Cần cải thiện (Suy giảm)** |
| **FCP** *(Vẽ nội dung đầu tiên)* | `1,76s` | **`2,93s`** | `76,4%` → **`46,0%`** | **Cần cải thiện (Suy giảm)** |
| **TTFB** *(Phản hồi máy chủ)* | `930ms` | **`1,45s`** | `71,8%` → **`40,9%`** | **Cần kiểm tra app/cache Haravan** |

> **Điểm sáng:** Ở cấp URL riêng trang chủ (`/`), CrUX thực tế đạt **LCP `1,99s` (Tốt)**, **FCP `1,21s` (Tốt)** và **CLS `0,00` (Tốt)** — chứng tỏ vấn đề nặng nhất nằm ở các trang danh mục/sản phẩm/blog hoặc script chạy toàn site!

### 4.2. Hiệu suất Tìm kiếm (GSC 28 ngày) & Tương tác (GA4 28 ngày)

- **GSC (09/11 – 06/12/2026):** `251` Click · `13.855` Hiển thị · `CTR 1,81%` · Vị trí TB `7,4`.
- **GA4 Organic (09/11 – 06/12/2026):** `565` Phiên · `382` Người dùng · `1.551` Lượt xem trang (~`20,2` phiên/ngày).

| Trang đích nổi bật (GA4 & GSC) | Phiên GA4 | Tương tác GA4 | Click GSC | Hiển thị GSC | Vị trí TB | Cơ hội hành động |
|---|---:|---:|---:|---:|---:|---|
| `/` *(Trang chủ)* | **103** | **82,5%** | **48** | 1.058 | 13,3 | Đổi `<h1>`, thêm đoạn Answer-First & giữ tốc độ Hero |
| `/blogs/tin-tuc/con-thieu-than-la-gi` | 52 | 63,5% | **48** | **5.781** | **4,1** | Tối ưu Title tăng CTR từ `0,83%` → `>2%` & gắn CTA Đèn diệt côn trùng |
| `/products/cua-truot-tran-panel` | **55** | 49,1% | — | — | — | Bổ sung bảng thông số & CTA báo giá để tăng tương tác |
| `/products/quat-cat-gio` | 43 | **74,4%** | — | — | — | Đẩy internal link & FAQPage vào Top 3 |
| `/collections/den-diet-con-trung` | — | — | 13 | 231 | **8,4** | Quick Win vào Top 3 (`CTR 5,63%` rất tốt) |
| Từ khóa `rèm nhựa pvc` | — | — | 4 | 182 | **8,3** | Quick Win thương mại giá trị cao nhất |
| Từ khóa `meci` / `công ty meci` | — | — | 20 | 218 | 3,3 – 5,5 | Đẩy mạnh tách thực thể khỏi `meci.vn` Hà Nội |

---

## 5. Sẵn Sàng AI Search & Agentic (`74 / 100`)

- **`/llms.txt`:** **PASS** Lighthouse `13.6.0` (`HTTP 200`, `12.959 bytes`, `0` lỗi, `0` cảnh báo).
- **Lighthouse Agentic Browsing:** **`2/3`** (Mobile & Desktop) — chỉ rớt duy nhất `agent-accessibility-tree` tại `<button type="button" class="slick-prev slick-arrow">` trong `.home-bigbanner-items`.
- **Trạng thái Bot AI qua Cloudflare WAF:**
  - `OAI-SearchBot`, `ChatGPT-User`, `Perplexity-User`: **HTTP 200 (Cho phép)**
  - `PerplexityBot`: **HTTP 403 (Bị chặn)** · `Claude-SearchBot` / `Claude-User`: **HTTP 429 (Bị giới hạn)**
- **Lưu ý Off-Site & Email:** Đã sửa lỗi gõ `mecfactory.com`, hiện Footer dùng `kinhdoanh@mecifactory.com` trong khi JSON-LD dùng `kinhdoanh@mecivietnam.com` — nên thống nhất về `kinhdoanh@mecivietnam.com` để đồng bộ thực thể tuyệt đối.

---

## 6. Bộ Mã Sửa Nhanh (Top Copy-Paste Fixes)

### Fix 1: Đưa Lighthouse Agentic Browsing từ `2/3` → `3/3` (Theme Haravan)
Trong file JS khởi tạo Slick Slider của `.home-bigbanner-items`, cập nhật `prevArrow` và `nextArrow`:
```javascript
prevArrow: '<button type="button" class="slick-prev slick-arrow" aria-label="Banner trước">‹</button>',
nextArrow: '<button type="button" class="slick-next slick-arrow" aria-label="Banner tiếp theo">›</button>',
```

### Fix 2: Chuẩn hóa `<h1>` trang chủ & Preload ảnh Hero cho LCP
- Đổi `<h1>SẢN PHẨM</h1>` thành `<h2 class="section-title">SẢN PHẨM</h2>` và đặt đúng 1 thẻ `<h1>` ở đầu trang:
```html
<h1>Rèm Nhựa PVC, Cửa Cuốn Nhanh & Giải Pháp Nhà Xưởng — MECI Sài Gòn</h1>
```
- Thêm `fetchpriority="high"` cho ảnh banner đầu tiên (LCP element) và khai báo `width`/`height` cho 15 ảnh trang chủ còn thiếu.

### Fix 3: Thống nhất Email Footer khớp với JSON-LD
Đổi `mailto:kinhdoanh@mecifactory.com` ở Footer sang `mailto:kinhdoanh@mecivietnam.com`.

> Xem đầy đủ lộ trình thực thi theo tuần và tiêu chí kiểm chứng tại [ACTION-PLAN.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/ACTION-PLAN.md) và bộ file sửa sẵn trong thư mục `mecivietnam.com-audit/fixes/`.
