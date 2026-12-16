# Báo Cáo Kiểm Toán SEO & GEO Toàn Diện — `mecivietnam.com`

**Ngày kiểm toán:** 16/12/2026 (Haravan theme **`v=2056`**)  
**Tên miền:** `https://mecivietnam.com/`  
**Đơn vị pháp nhân:** Công ty Cổ phần Công nghiệp MECI Sài Gòn (`MST: 0312569553` · Hotline `0979 337 070`)  
**Điểm Sức Khỏe SEO (SEO Health Score):** **`87 / 100`** *(vững chắc mức `87,21`, tăng liên tục từ `81 → 83 → 86 → 87`)*

---

## 1. Kết Luận Điều Hành (Executive Verdict)

Trên phiên bản Haravan **`v=2056`**, hiệu suất thực tế của **`mecivietnam.com`** tiếp tục lập kỷ lục mới ở cả tốc độ Desktop, khả năng AI Accessibility lẫn tăng trưởng lưu lượng Organic:

- **Tốc độ Desktop đạt `97 / 100` (Lab LCP `0,8s`):** Accessibility **`98`** & SEO **`100`** trên cả Mobile và Desktop; CrUX URL trang chủ tiếp tục giảm xuống **`1,87s`**.
- **Lighthouse `13.8.0` Agentic Browsing phục hồi `2/3` (`76%`):** Cả **`agent-accessibility-tree`** (đã hết lỗi Slick Slider) lẫn **`/llms.txt`** đều **`PASS` 100%** *(chỉ có 1 dao động CLS lab nhẹ trong phiên đo mobile, trong khi CrUX CLS người dùng thật vẫn đạt **`0,00` — `98,3%` Tốt**)*.
- **GA4 Organic lập đỉnh lần thứ 4 liên tiếp (`18/11 – 15/12/2026`):** **`634` phiên** (`22,6` phiên/ngày), lần đầu vượt mốc **`406` người dùng** và **`2.064` lượt xem trang** (tỷ lệ tương tác trang chủ **`84,4%`**).
- **GSC (28 ngày):** Từ khóa thương mại chủ lực **`rèm nhựa pvc`** leo hạng liên tục 4 kỳ (`8,3 → 7,8 → 7,6 → 7,3`, `307` hiển thị, `6` click); **`meci`** giữ vững **`#4,1`** (`20` click); Googlebot Mobile vừa thu thập lại hôm nay **`16/12/2026 06:56 UTC`** (`PASS`).

---

## 2. Bảng Điểm Trọng Số (`87 / 100`)

| Hạng mục | Trọng số | `15/12` (`v=2037`) | `16/12` (`v=2056`) | Thay đổi | Ghi chú chính |
|---|---:|---:|---:|---:|---|
| **Technical SEO** | 22% | 93 | **93** | `0` | 100/100 HTTP 200, `255` URL sitemap, 0 link 404, GSC Inspection `PASS` (`16/12`) |
| **Content Quality** | 23% | 90 | **90** | `0` | 0 trang mỏng, GA4 phá đỉnh **`634` phiên / `406` users / `2.064` PV** |
| **On-Page SEO** | 20% | 83 | **83** | `0` | SEO `100/100`, `rèm nhựa pvc` lên **`#7,3`**; còn `<h1>SẢN PHẨM</h1>` trang chủ |
| **Schema / Structured Data** | 10% | 86 | **86** | `0` | `@graph` chuẩn pháp nhân; cần thêm `FAQPage` & `parentOrganization` trên `mecifactory.com` |
| **Performance (CWV)** | 10% | 79 | **80** | **`+1`** | Desktop **`97/100`** (`0,8s`), URL CrUX LCP **`1,87s`**, CLS thật **`0,00`** (`98,3%` Tốt) |
| **AI Search Readiness** | 10% | 80 | **84** | **`+4`** | `agent-accessibility-tree` & `/llms.txt` đều **`PASS`** trở lại (`2/3`, `76%`) |
| **Images** | 5% | 89 | **89** | `0` | `99,92%` phủ `alt` (`3/3.665` thiếu), trang chủ `520,7 KB` |
| **TỔNG ĐIỂM** | **100%** | **87** | **87 / 100** | **+0,50 điểm thực** | **Đà tăng trưởng cực kỳ vững chắc** |

---

## 3. 4 Hạng Mục Trọng Tâm Để Chạm Mốc `92+ / 100`

1. **Đổi Title & `<h1>` trang chủ** (bỏ khẩu hiệu *"Ô Sin nhà xưởng"* & `<h1>SẢN PHẨM</h1>`) + chuẩn hóa nốt `25` trang `H1 > 1` và `13` trang `H1 == 0`.
2. **Dọn ảnh nặng trang trong** theo [IMAGES-AUDIT.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/IMAGES-AUDIT.md) (nén `2` banner sidebar `824 KB` + upload lại `15` ảnh hotlink `mecifactory.com`) để kéo Origin CrUX LCP từ `3,83s` xuống `< 2,5s`.
3. **Thêm `| strip_html | escape`** cho `alt` 15 ảnh danh mục trang chủ (xóa thẻ `<strong>`) & thay `2` `alt="/"` banner mobile.
4. **Hoàn tất tách thực thể Off-Site:** Đổi email Footer về `kinhdoanh@mecivietnam.com`, dán Schema `parentOrganization` lên `mecifactory.com` và mở Cloudflare WAF cho `PerplexityBot` / `Claude-SearchBot`.

> **Phạm vi & giới hạn:** `crawl_site.py` quét mặc định `100 / 255` URL sitemap (`0` lỗi, `truncated: true`); Bing Webmaster Tools đã kết nối `OK` (`0` cảnh báo, `0` inbound link mẫu); chưa kết nối DataForSEO & Moz.
