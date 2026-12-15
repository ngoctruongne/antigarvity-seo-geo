# Báo Cáo Kiểm Toán SEO & GEO Toàn Diện — `mecivietnam.com`

**Ngày kiểm toán:** 15/12/2026 (Haravan theme **`v=2037`**)  
**Tên miền:** `https://mecivietnam.com/`  
**Đơn vị pháp nhân:** Công ty Cổ phần Công nghiệp MECI Sài Gòn (`MST: 0312569553` · Hotline `0979 337 070`)  
**Điểm Sức Khỏe SEO (SEO Health Score):** **`87 / 100`** *(chuỗi tăng trưởng liên tục: `81` → `83` → `86` → **`87`**!)*

---

## 1. Kết Luận Điều Hành (Executive Verdict)

Trên phiên bản Haravan **`v=2037`**, tốc độ, chỉ mục và lưu lượng tự nhiên của **`mecivietnam.com`** tiếp tục lập đỉnh mới:
- **Tốc độ & Chỉ mục:** Mobile Performance tăng lên **`83`** (`61 → 79 → 83`), Desktop Accessibility đạt **`98`**, Lighthouse SEO **`100/100`** trên cả Mobile & Desktop, Desktop Lab LCP chỉ **`0,9s`**, URL CrUX LCP giảm xuống **`1,89s`**, Origin CrUX LCP bắt đầu cải thiện (`3,86s → 3,83s`, CLS **`98,3%` Tốt**), Sitemap mở rộng thêm **+16 trang mới** (`239 → 255` URL) và Googlebot Mobile vừa thu thập lại ngày **`15/12/2026`** (`PASS`).
- **GA4 & GSC (28 ngày: `17/11 – 14/12/2026`):** GA4 Organic tăng lên **`621` phiên** (`22,2` phiên/ngày) và **vượt mốc `2.024` lượt xem trang** (`/products/quat-cat-gio` đạt Engagement **`81,1%`**). Trên GSC, từ khóa **`meci`** nhảy vọt vị trí **`5,5 → 4,0`** (`21` click), **`rèm nhựa pvc`** cải thiện liên tục **`8,3 → 7,8 → 7,6`** (`297` hiển thị, `6` click).
- **Cảnh báo kỹ thuật mới phát hiện (Lighthouse `13.8.0` Agentic `1/3`):** Phát hiện **2 nguyên nhân cụ thể** khiến Agentic bị dao động:
  1. **Lỗi Slick Slider:** Gắn đồng thời `aria-hidden="true"` và `tabindex="0"` trên các slide ẩn (`.home-bigbanner-item.slick-slide`) làm rớt quy tắc axe `agent-accessibility-tree`.
  2. **Timeout tạm thời `/llms.txt`:** PSI gặp 1 lần hết thời gian chờ khi gọi `/llms.txt` qua redirect 301 → nên bật **Cache Rule trên Cloudflare** cho `/pages/llms-txt` để phản hồi tức thì `< 50ms`.

---

## 2. Bảng Điểm Trọng Số (`87 / 100`)

| Hạng mục | Trọng số | `11/12` (`v=2018`) | `15/12` (`v=2037`) | Thay đổi | Ghi chú nổi bật |
|---|---:|---:|---:|---:|---|
| **Technical SEO** | 22% | 93 | **93** | `0` | 100/100 HTTP 200, `255` URL sitemap (+16), 0 link 404, GSC Inspection `PASS` (`15/12`) |
| **Content Quality** | 23% | 89 | **90** | `+1` | 0 trang mỏng, GA4 vượt **`621` phiên / `2.024` pageviews**, thêm 16 trang mới |
| **On-Page SEO** | 20% | 82 | **83** | `+1` | SEO 100/100 (M & D), `meci` lên **#4,0**, `rèm nhựa pvc` lên **#7,6**; còn `<h1>SẢN PHẨM</h1>` |
| **Schema / Structured Data** | 10% | 86 | **86** | `0` | `@graph` chuẩn pháp nhân; cần thêm `FAQPage` & `parentOrganization` trên `mecifactory.com` |
| **Performance (CWV)** | 10% | 76 | **79** | **`+3`** | Mobile Perf **`83`**, Desktop Lab LCP **`0,9s`**, URL CrUX LCP **`1,89s`**, Origin LCP bắt đầu giảm |
| **AI Search Readiness** | 10% | 85 | **80** | `-5` | Bắt được lỗi Slick `aria-hidden="true" tabindex="0"` & timeout `/llms.txt` trên Lighthouse `13.8.0` |
| **Images** | 5% | 89 | **89** | `0` | `99,92%` phủ `alt` (`3/3.665` thiếu), trang chủ `520,7 KB`; còn 15 `<strong>` trong `alt` & ảnh hotlink trang trong |
| **TỔNG ĐIỂM** | **100%** | **86** | **87 / 100** | **`+1`** | **Xu hướng tăng trưởng cực kỳ tích cực** |

---

## 3. Đoạn Mã Sửa Nhanh Lỗi Slick Slider `tabindex="0"` (Khóa Cứng Agentic `3/3`)

Chèn đoạn script nhỏ sau ngay dưới phần khởi tạo `.home-bigbanner-items` trên theme Haravan để gỡ `tabindex` trên các slide ẩn:
```javascript
function fixSlickHiddenTabindex($slider) {
  $slider.find('.slick-slide[aria-hidden="true"]').attr('tabindex', '-1').find('a, button').attr('tabindex', '-1');
  $slider.find('.slick-slide[aria-hidden="false"]').attr('tabindex', '0').find('a, button').removeAttr('tabindex');
}
$('.home-bigbanner-items').on('init afterChange', function () {
  fixSlickHiddenTabindex($(this));
});
```
Kết hợp bật **Cloudflare Cache Rule** (Cache Everything) cho đường dẫn `/pages/llms-txt` để loại bỏ hoàn toàn timeout khi bot AI và Lighthouse tải `/llms.txt`.

> **Phạm vi & giới hạn:** `crawl_site.py` quét mặc định `100 / 255` URL sitemap (`0` lỗi, `truncated: true`); Bing Webmaster Tools đã kết nối `OK` (`0` cảnh báo, `0` inbound link mẫu); chưa kết nối DataForSEO & Moz.
