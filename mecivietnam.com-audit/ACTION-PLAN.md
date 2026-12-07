# Kế Hoạch Hành Động SEO & GEO Ưu Tiên — `mecivietnam.com`

**Cập nhật:** 07/12/2026 (Haravan `v=1925` · Dữ liệu thật GSC + GA4 + CrUX 25 tuần + Bing)  
**Mục tiêu 30 ngày:** Đẩy Điểm SEO từ **`83` → `90+`**, Lighthouse Agentic **`2/3` → `3/3`**, Origin LCP **`3,86s` → `< 2,5s`** và đưa nhóm từ khóa thương mại (`rèm nhựa pvc`, `đèn diệt côn trùng`, `công ty cổ phần công nghiệp meci sài gòn`) vào Top 3–5.

---

## Giai Đoạn 1: Quick Wins — Thắng Nhanh Trong Tuần 1 (Ngày 1–7)

| Ưu tiên | Hạng mục hành động | Bề mặt | Công sức | Tiêu chí kiểm chứng (Verify) |
|---|---|---|---|---|
| **High** | Thêm `aria-label` cho nút `slick-prev` & `slick-next` trong `.home-bigbanner-items` | Codebase/CMS | Thấp (15p) | `lighthouse_agentic.py` đạt **`3/3`** trên cả Mobile & Desktop |
| **High** | Đổi `<h1>` trang chủ từ `"SẢN PHẨM"` sang tiêu đề giải pháp miền Nam; hạ 46 `<h1>` thừa trên `/pages/giai-phap-nha-xuong` xuống `<h2>/<h3>`; gắn `<h1>` cho 13 trang dự án/giới thiệu | Codebase/CMS | Thấp (2h) | `crawl_site.py` báo **100% trang có `h1_count == 1`** |
| **Medium** | Thống nhất email Footer từ `kinhdoanh@mecifactory.com` về `kinhdoanh@mecivietnam.com` khớp JSON-LD | Codebase/CMS | Thấp (10p) | HTML trang chủ & JSON-LD trùng khớp 100% email |
| **Medium** | Kiểm tra Cloudflare Security Events để cho phép `PerplexityBot` (`403`) và `Claude-SearchBot` (`429`) | Hosting/DNS | Thấp (30p) | `agentic_audit.py --ua-matrix` trả về `HTTP 200` |
| **Medium** | Tối ưu Title & gắn hộp CTA Đèn diệt côn trùng trong bài `/blogs/tin-tuc/con-thieu-than-la-gi` (5.781 hiển thị/28 ngày) | Codebase/CMS | Thấp (30p) | CTR GSC tăng từ `0,83%` → `> 2,0%` |

---

## Giai Đoạn 2: Tối Ưu Tốc Độ CrUX & Nhóm Từ Khóa Thương Mại (Tuần 2–3)

| Ưu tiên | Hạng mục hành động | Bề mặt | Công sức | Tiêu chí kiểm chứng (Verify) |
|---|---|---|---|---|
| **High** | Rà soát app/script Haravan cài trong 5 tháng qua gây tụt TTFB (`930ms` → `1,45s`) & LCP (`2,53s` → `3,86s`); thêm `fetchpriority="high"` + preload ảnh Hero; bổ sung `width/height` cho 15 ảnh trang chủ | Codebase/CMS | Trung bình | CrUX Origin LCP `< 2,5s` (`>75%` Tốt); Lighthouse Mobile Performance `>= 75` |
| **Medium** | Trì hoãn tải script bên thứ 3 (chat widget, pixel) để hạ CrUX Origin INP từ `349ms` về `<= 200ms` | Codebase/CMS | Trung bình | CrUX Origin INP `<= 200ms` (`>75%` Tốt) |
| **Medium** | Tăng cường nội dung thương mại, bảng giá/thông số & internal link cho 3 danh mục Quick Win: `/collections/rem-nhua-pvc` (pos `8,3`), `/collections/den-diet-con-trung` (pos `8,4`), `/products/quat-cat-gio` | Codebase/CMS | Trung bình | Vị trí GSC vào Top 3–5 và tăng phiên Organic trên GA4 |

---

## Giai Đoạn 3: Thẩm Quyền Thực Thể, Schema & Bảo Mật (Tháng 2)

| Ưu tiên | Hạng mục hành động | Bề mặt | Công sức | Tiêu chí kiểm chứng (Verify) |
|---|---|---|---|---|
| **Medium** | Đồng bộ link Website ngược về `https://mecivietnam.com/` trên Google Business Profile, Facebook, YouTube, LinkedIn để thu hồi SOV khỏi `meci.vn` | Off-Site Accounts | Trung bình | Truy vấn *"công ty cổ phần công nghiệp meci sài gòn"* từ `23,5` vào Top 3 |
| **Medium** | Thêm JSON-LD `FAQPage` cho 3 danh mục chủ lực & làm dày trang `/blogs/blog-new/dich-vu` (`> 800` từ) | Codebase/CMS | Thấp | Rich Results Test `0` lỗi; `thin_pages_under_300w == []` |
| **Low** | Nâng HSTS trên Cloudflare lên `max-age=31536000; includeSubDomains` và bổ sung `object-src 'none'; base-uri 'self'` cho CSP | Hosting/DNS | Thấp | `transport_check.py` xác nhận HSTS `>= 1 năm` |

---

## Giao Thức Tái Kiểm Tra 30 Ngày (Ngày Mục Tiêu: `06/01/2027`)

1. Chụp mốc `drift_baseline.py https://mecivietnam.com/` ngay sau khi hoàn tất Giai đoạn 1 để theo dõi biến động HTML/Schema sau mỗi lần sửa theme.
2. Quét lại toàn bộ site với `--max-pages 300` để bao phủ 100% 237 URL sitemap.
3. Đối chiếu lại **CrUX 28 ngày**, **GSC (Clicks/Impressions/CTR thương mại)**, **GA4 Organic** và dữ liệu backlink/chỉ mục mới đổ về trên **Bing Webmaster Tools**.
