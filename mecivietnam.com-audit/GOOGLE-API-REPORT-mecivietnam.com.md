# Báo Cáo Dữ Liệu Google SEO APIs — `mecivietnam.com`

**Cấp xác thực (Credential Tier):** **Tier 2 — Full** (`PageSpeed Insights v5`, `CrUX`, `CrUX History 25 tuần`, `Google Search Console`, `URL Inspection`, `Indexing API v3`, `GA4 Data API v1beta`)  
**Độ tươi dữ liệu (Data Freshness):** GSC & GA4 đo cửa sổ 28 ngày `09/11/2026 – 06/12/2026` *(lưu ý độ trễ chuẩn GSC 2–3 ngày)*; PSI v5, CrUX 25 tuần & URL Inspection đo trực tiếp ngày `07/12/2026` (`Lighthouse 13.6.0`).

---

## 1. Core Web Vitals Thực Tế (CrUX 25 Tuần & PageSpeed Insights v5)

| Chỉ số | URL Trang chủ (CrUX) | Toàn Origin (CrUX p75) | Xu hướng 25 tuần | Tỷ lệ Tốt | Đánh giá (Traffic-Light) |
|---|---:|---:|---|---:|---|
| **LCP** *(Largest Contentful Paint)* | `1,99s` | **`3,86s`** | `2,53s` → `3,86s` *(suy giảm)* | `49,1%` | **Cần cải thiện** *(Vàng)* |
| **INP** *(Interaction to Next Paint)* | `243ms` | **`349ms`** | `251ms` → `349ms` *(suy giảm)* | `54,7%` | **Cần cải thiện** *(Vàng)* |
| **CLS** *(Cumulative Layout Shift)* | `0,00` | **`0,00`** | `0,01` → `0,00` *(cải thiện)* | **`98,2%`** | **Tốt** *(Xanh)* |
| **FCP** *(First Contentful Paint)* | `1,21s` | **`2,93s`** | `1,76s` → `2,93s` *(suy giảm)* | `46,0%` | **Cần cải thiện** *(Vàng)* |
| **TTFB** *(Time to First Byte)* | — | **`1,45s`** | `930ms` → `1,45s` *(suy giảm)* | `40,9%` | **Cần cải thiện** *(Vàng)* |

- **Lighthouse `13.6.0` Lab (Trang chủ):** SEO **`100/100`** (Mobile & Desktop) · Accessibility **`93/100`** · Best Practices `73` (M) / `77` (D) · Performance `61` (M) / `69` (D) · Agentic Browsing **`2/3`**.
- **Nguyên nhân gốc rễ đã đối chiếu:** Trong khi trang chủ chỉ nặng `560 KB`, các trang danh mục & sản phẩm chủ lực nặng tới **`3,5–5,55 MB`** do `15` ảnh PNG/JPG hotlink từ `mecifactory.com` (`333–925 KB`/tấm) và `2` banner sidebar PNG `824 KB` lặp toàn site (xem [IMAGES-AUDIT.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/IMAGES-AUDIT.md)).

---

## 2. Hiệu Suất Google Search Console (`sc-domain:mecivietnam.com` — 28 Ngày)

- **Tổng quan:** **`251` Click** · **`13.855` Hiển thị** · **CTR `1,81%`** · **Vị trí TB `7,4`**.
- **URL Inspection (`https://mecivietnam.com/`):** **`PASS`** (`Submitted and indexed` · Googlebot Mobile thu thập `06/12/2026` · Canonical trùng khớp `100%`).
- **Sitemaps đã nộp:** `4` tệp sitemap con (`0` lỗi, `0` cảnh báo).

### Nhóm Truy Vấn & Quick Wins Nổi Bật (Vị Trí 4–10)

| Truy vấn / Trang đích | Click | Hiển thị | CTR | Vị trí TB | Hành động ưu tiên |
|---|---:|---:|---:|---:|---|
| `meci` | **17** | 195 | 8,72% | **5,5** | Tách thực thể Off-Site để bứt khỏi bóng `meci.vn` |
| `con thiêu thân` (`/blogs/tin-tuc/con-thieu-than-la-gi`) | 12 *(48 toàn trang)* | **1.807** *(5.781)* | 0,66% *(0,83%)* | **3,5** *(4,1)* | Tối ưu Title tăng CTR & gắn hộp CTA Đèn diệt côn trùng |
| `rèm nhựa pvc` | 4 | 182 | 2,20% | **8,3** | **Quick Win thương mại #1** — tối ưu Title/H1/nội dung vào Top 3 |
| `/collections/den-diet-con-trung` | 13 | 231 | **5,63%** | **8,4** | **Quick Win thương mại #2** — gỡ 6 ảnh PNG `>330 KB` + thêm FAQPage |
| `công ty cổ phần công nghiệp meci sài gòn` | 1 | 81 | 1,23% | **23,5** | Đồng bộ link ngược Google Maps/MXH & Schema `mecifactory.com` |

---

## 3. Lưu Lượng Organic Thực Tế Từ GA4 (`properties/519346565` — 28 Ngày)

- **Tổng quan Organic Search:** **`565` Phiên** · **`382` Người dùng** · **`1.551` Lượt xem trang** *(trung bình `20,2` phiên/ngày)*.
- **Top Landing Pages Organic:**
  1. `/` *(Trang chủ)*: **`103` phiên** · `662` pageviews · **Engagement Rate `82,5%`** (Bounce `17,5%`)
  2. `/products/cua-truot-tran-panel`: **`55` phiên** · Engagement `49,1%`
  3. `/blogs/tin-tuc/con-thieu-than-la-gi`: **`52` phiên** · Engagement `63,5%`
  4. `/products/quat-cat-gio`: **`43` phiên** · **Engagement `74,4%`**

---

## 4. Bộ File Báo Cáo Xuất Trực Tiếp Từ `google_report.py`

- **Báo cáo CWV chuyên sâu (HTML):** [Google-SEO-Report-mecivietnam.com-cwv-audit.html](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/Google-SEO-Report-mecivietnam.com-cwv-audit.html)
- **Báo cáo GSC Performance (HTML):** [Google-SEO-Report-mecivietnam.com-gsc-performance.html](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/Google-SEO-Report-mecivietnam.com-gsc-performance.html)
- **Báo cáo Full Audit Workbench (HTML):** [SEO-Audit-Report-mecivietnam.com-full.html](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/SEO-Audit-Report-mecivietnam.com-full.html)

*(Ghi chú kỹ thuật: Xuất PDF trực tiếp bằng WeasyPrint trên Windows hiện thiếu thư viện GTK/Pango hệ thống — anh chỉ cần mở file HTML trên Chrome/Edge rồi bấm `Ctrl + P` → **Save as PDF (A4)** là có bản PDF sắc nét 100%.)*
