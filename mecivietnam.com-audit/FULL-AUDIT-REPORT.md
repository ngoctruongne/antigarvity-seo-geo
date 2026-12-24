# Báo Cáo Kiểm Toán SEO & GEO Toàn Diện — `mecivietnam.com`

**Ngày kiểm toán:** 24/12/2026 (15:50 GMT+7 · Haravan theme **`v=2088`** · Quét sâu **`199 / 258` URL** với `--max-pages 300`)  
**Tên miền:** `https://mecivietnam.com/`  
**Đơn vị pháp nhân:** Công ty Cổ phần Công nghiệp MECI Sài Gòn (`MST: 0312569553` · Hotline `0979 337 070`)  
**Điểm Sức Khỏe SEO (Thang Chấm Nghiêm Ngặt — Strict Rubric):** **`78 / 100`** *(`77,76` — áp dụng Trần cứng định lượng: Technical `87`, Content `79`, On-Page `76`, Schema `80`, CWV `67`, AI `74`, Images `63`)*

---

## 1. Kết Luận Điều Hành (Executive Verdict)

- **Phạm vi quét & tình trạng hạ tầng (`crawl_site.py --max-pages 300`):** Quét thành công **`199 / 258` URL sitemap** (`depth_limited: true` ở độ sâu `max-depth=4`, `0` lỗi crawl, `0` link nội bộ 404, `0` trang mỏng `< 300` từ, `99,98%` phủ `alt` — chỉ còn `1 / 5.765` ảnh thiếu `alt` tại `/pages/ve-chung-toi`).
- **Trang chủ cực sạch nhưng trang trong kéo trần điểm:** Trang chủ đạt Lighthouse **Desktop 97 / Mobile 78 / Accessibility 98 / SEO 100**, CrUX URL LCP **`1,73s`** (Tốt), `56/56` ảnh có `alt` + `width/height` và `0` ảnh `> 200 KB`. Tuy nhiên, toàn site bị kéo trần điểm bởi **3 điểm nghẽn định lượng**:
  1. **Images (`63 / 100` — Hard Cap `70`):** Toàn bộ `27/27` trang sản phẩm vẫn hotlink `366` ảnh từ `mecifactory.com` + `2` banner sidebar PNG `824 KB` lặp toàn site.
  2. **Performance / CrUX (`67 / 100` — Hard Cap `75`):** CrUX Origin 28 ngày ở mức **LCP `3,65s`** (`52,3%` Tốt), **INP `342ms`** (`56,3%` Tốt), **TTFB `1,41s`** (`40,8%` Tốt), xu hướng 25 tuần LCP tăng `+36,4%` (`2,80s → 3,82s`); điểm sáng là **CLS `0,00` (`98,2%` Tốt)**.
  3. **On-Page (`76 / 100` — Hard Cap `82`):** Quét sâu 199 trang lộ **`93 / 199` trang (`46,7%`) có `H1 > 1`** (cao nhất `/pages/giai-phap-nha-xuong` `40` H1), **`2` trang `H1 == 0`** (`/blogs/du-an-tieu-bieu`, `/pages/ve-chung-toi`) và **`5` nhóm trùng Title/Meta Description** do URL phân trang `?page=1`.
- **Hiệu suất tìm kiếm thực tế (Google + Bing):**
  - **Google Search Console (28 ngày):** **`271` clicks** · **`15.579` impressions** · **CTR `1,74%`** · vị trí TB **`7,1`** · **`405` truy vấn duy nhất** · **`206` trang** · **`12` Quick Wins** (vị trí 4–10). URL Inspection trang chủ đạt **`PASS`**.
  - **GA4 Organic (28 ngày):** **`676` phiên** (`24,1` phiên/ngày) · **`434` người dùng** · **`1.983` lượt xem trang** · tỷ lệ tương tác trang chủ đạt **`88,0%`**.
  - **Bing Webmaster Tools Traffic API (`2026-12-10 → 2026-12-21`, 12 ngày):** **`9` clicks** · **`481` impressions** · **CTR `1,87%`** · **`38` truy vấn Bing** (nổi bật: `meci` #4.0, `cửa cuốn dạng lưới` #1.0, `catalog rèm ngăn bụi pvc` #6.0, `công ty cổ phần công nghiệp meci sài gòn` #10.0). Backlinks trên Bing Web UI ghi nhận **`36` referring domains / `57` pages / `22` anchor texts**.
- **AI Search Readiness (`74 / 100`):** `agent-accessibility-tree` đạt **`PASS`**, `/llms.txt` đã có nhưng **Lighthouse 13.9.0 Agentic tụt xuống `1/3`** trong phiên quét đồng thời do `/llms.txt` bị timeout (chưa bật Cloudflare Edge Cache Rule) và lab CLS `0,204` trên Slick Slider; Cloudflare WAF vẫn chặn `PerplexityBot` (`403`) / `Claude-SearchBot` (`429`).

---

## 2. Phạm Vi Đo & Giới Hạn Dữ Liệu (Coverage & Limitations)

| Hạng mục | Nguồn đo trực tiếp | Trạng thái / Ghi chú |
|---|---|---|
| **Crawl toàn site** | `crawl_site.py --max-pages 300 --max-depth 4` | `199 / 258` URL sitemap (`depth_limited: true`, `0` lỗi crawl; 59 URL ở độ sâu >4). |
| **Hiệu năng & CWV** | PSI v5 + CrUX + CrUX History 25 tuần | Đầy đủ dữ liệu lab (Mobile/Desktop) và field người dùng thật (URL + Origin). |
| **GSC & GA4** | GSC Search Analytics (`--limit 1000`), URL Inspection, GA4 Data API | `totals_complete: true`, đầy đủ `405` từ khóa & `206` trang. |
| **Bing & Backlinks** | `bing_webmaster.py traffic` + Bing Web UI | Traffic API sống (`12` ngày, `38` từ khóa); để phân tích chi tiết Backlinks, lưu file CSV từ nút `Download all` vào `mecivietnam.com-audit/raw/bing-backlinks.csv`. |
| **Volume / KD** | DataForSEO (chưa kết nối) | Để `null` theo cổng trung thực dữ liệu (Verified-Facts Gate). |

---

## 3. Bảng Điểm Trọng Số — Strict Rubric (`78 / 100`)

| Hạng mục | Trọng số | Điểm | Trần cứng (Hard Cap) | Lý do trừ điểm chính |
|---|---:|---:|---:|---|
| **Technical SEO** | 22% | **87** | — | HSTS `max-age=604800` thiếu `includeSubDomains` (`-4`), CSP thiếu `script-src/object-src/base-uri` (`-4`), WAF chặn bot AI (`-3`), crawl 199/258 (`-2`). |
| **Content Quality** | 23% | **79** | — | Trùng Meta Description `?page=1` (`-3`), lệch email Footer `mecifactory.com` (`-4`), >30% hiển thị GSC dồn vào 1 bài blog CTR thấp (`-5`), thiếu bảng thông số/khung giá SXO trang chủ (`-5`), thiếu `dateModified`/tác giả trên trang sản phẩm (`-4`). |
| **On-Page SEO** | 20% | **76** | **`<= 82`** | `93/199` trang `H1 > 1` (`-10`), `2` trang `H1 == 0` (`-4`), `5` nhóm trùng Title `?page=1` (`-3`), Title trang chủ thiếu địa danh mục tiêu (`-3`). |
| **Schema / Structured Data** | 10% | **80** | — | 0 lỗi JSON-LD; thiếu `FAQPage` danh mục chủ lực (`-8`), thiếu `Product`/`Offer` chi tiết (`-8`), lệch email Footer/Schema (`-4`). |
| **Performance (CWV)** | 10% | **67** | **`<= 75`** | CrUX Origin LCP `3,65s` (NI), INP `342ms` (`-10`), TTFB `1,41s` (`-7`), Mobile Lab LCP `3,8s` (`-3`); thưởng `+5` nhờ CLS `0,00` & URL LCP `1,73s`. |
| **AI Search Readiness** | 10% | **74** | — | Lighthouse 13.9.0 Agentic `1/3` (`/llms.txt` timeout chưa cache Edge + lab CLS `0,204`, `-6`), WAF chặn `PerplexityBot`/`Claude-SearchBot` (`-10`), Off-Site còn nhầm lẫn thực thể (`-10`). |
| **Images** | 5% | **63** | **`<= 70`** | Hotlink `366` ảnh `mecifactory.com` trên `27/27` trang sản phẩm (`-22`), `2` banner sidebar PNG `824 KB` (`-10`), thiếu `fetchpriority="high"`/`srcset` (`-4`). |
| **TỔNG ĐIỂM TRỌNG SỐ** | **100%** | **78 / 100** | **`77,76`** | **Phản ánh đúng cả mặt mạnh (trang chủ, GSC, GA4) lẫn nợ kỹ thuật trang trong.** |

---

## 4. Ưu Tiên Hành Động Ngay Để Phá 3 Trần Cứng (Lên `88–92 / 100`)

*(Chi tiết mã copy-paste xem tại [TONG-HOP-LOI-VA-HUONG-DAN-CHINH-SUA-MECIVIETNAM.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/TONG-HOP-LOI-VA-HUONG-DAN-CHINH-SUA-MECIVIETNAM.md))*

1. **Phá trần Images (`63 → 88+`) & CrUX Origin (`67 → 80+`):** Tải và upload lại `366` ảnh sản phẩm đang hotlink `mecifactory.com` lên Haravan CDN + nén 2 banner sidebar PNG (`824 KB → < 60 KB`).
2. **Phá trần On-Page (`76 → 90+`):** Gỡ thẻ `<h1>` trùng trong nội dung 93 trang (ưu tiên `/pages/giai-phap-nha-xuong` 40 H1), gắn `<h1>` cho 2 trang `/blogs/du-an-tieu-bieu` & `/pages/ve-chung-toi`, và thêm số trang vào Title/Meta Description các URL `?page=1`.
3. **Khóa cứng AI Search (`74 → 90+`):** Bật Cloudflare Edge Cache Rule cho `/llms.txt` & `/pages/llms-txt` (chống timeout khi bot AI quét), mở WAF cho `PerplexityBot` & `Claude-SearchBot`, và cố định chiều cao Slick Slider để triệt tiêu lab CLS `0,204`.
4. **Đồng bộ thực thể & Bảo mật:** Đổi email Footer về `kinhdoanh@mecivietnam.com`, bổ sung `FAQPage` cho 3 danh mục chủ lực, nâng HSTS lên `max-age=31536000; includeSubDomains` và bổ sung `object-src 'none'; base-uri 'self'` cho CSP.

---

## 5. Hồ Sơ Đầu Ra Đính Kèm

- Báo cáo tương tác HTML (có ảnh chụp Desktop/Mobile & 405 truy vấn GSC): [SEO-Audit-Report-mecivietnam.com-full.html](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/SEO-Audit-Report-mecivietnam.com-full.html)
- Bảng tính Excel đa sheet: [SEO-Audit-Report-mecivietnam.com-20261224-1550.xlsx](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/SEO-Audit-Report-mecivietnam.com-20261224-1550.xlsx)
- Dữ liệu JSON đã qua cổng kiểm định `--strict PASS`: [audit-data.json](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/audit-data.json)
- Dữ liệu Bing Traffic API sống: [bing-traffic-20261224.json](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/raw/bing-traffic-20261224.json)
