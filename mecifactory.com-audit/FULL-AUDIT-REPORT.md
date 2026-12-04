# Báo Cáo Audit SEO — `mecifactory.com`

**Ngày audit:** 2026-12-03  
**Nền tảng:** WordPress + Elementor + WooCommerce (Cloudflare)  
**Điểm Sức Khỏe SEO (SEO Health Score):** **79 / 100**

---

## 1. Bảng Điểm Theo Danh Mục

| Danh mục | Trọng số | Điểm | Nhận xét chính |
| :--- | :---: | :---: | :--- |
| **Technical SEO** | 22% | **68** | `/sitemap_index.xml` (649 URL) & `www` redirect chuẩn; bị trừ điểm nặng bởi **Soft-404** (URL rác trả về `200`), **26 link nội bộ bị 301 thiếu dấu `/`**, và thiếu HSTS/CSP. |
| **Content Quality** | 23% | **86** | `0` trùng lặp Title/Description, chỉ 1 trang mỏng (<300 từ), mật độ thông tin `1.0`. |
| **On-Page SEO** | 20% | **82** | Title (45 ký tự), Meta Description (152 ký tự), H1 trang chủ (`Chúng Tôi Là "Ô Sin" Nhà Xưởng`) rất chuẩn; còn 3 trang nhiều H1 và 4 link thiếu chữ. |
| **Schema / Structured Data** | 10% | **90** | **23/23 trang HTTP 200** đều có JSON-LD sạch lỗi (`Store`, `Corporation`, `VideoObject`, `SiteNavigationElement`). |
| **Performance (CWV)** | 10% | **68** | `preload_check` **75/100** (LCP preload, `bfcache` sạch); nhưng DOM Elementor nặng (**35 tầng**, `<head>` 126 thẻ con, HTML 407 KB). |
| **AI Search Readiness** | 10% | **80** | Tốt nhất trong nhóm đã audit: `/llms.txt` & `/llms-full.txt` đều **HTTP 200 (Pass)**, `agent_ux_check` **93/100**; bị trừ điểm do lỗi Soft-404. |
| **Images** | 5% | **80** | Trang chủ `0/45` thiếu `alt`; toàn site chỉ `10,6%` (67/630 ảnh) thiếu `alt`. |
| **Tổng điểm** | **100%** | **79 / 100** | — |
