# Báo Cáo Audit SEO — `thinhthanhphat.com.vn`

**Ngày audit:** 2026-12-02  
**Nền tảng:** PHP Custom (`PHPSESSID`)  
**Điểm Sức Khỏe SEO (SEO Health Score):** **64 / 100**

---

## 1. Bảng Điểm Theo Danh Mục

| Danh mục | Trọng số | Điểm | Nhận xét chính |
| :--- | :---: | :---: | :--- |
| **Technical SEO** | 22% | **72** | `/sitemap.xml` sống (674 URL), `www` redirect chuẩn; nhưng thiếu khai báo Sitemap trong `robots.txt` và thiếu toàn bộ security headers (HSTS, CSP, nosniff...). |
| **Content Quality** | 23% | **68** | `0/50` trang mỏng (<300 từ); nhưng mật độ thông tin trang chủ thấp (`0.385`), lặp từ khóa (`repetition_score: 46`) và meta description nhồi từ khóa không dấu. |
| **On-Page SEO** | 20% | **58** | `0` trang thiếu H1, nhưng **29/50 trang (58%) có nhiều `<h1>`**, Title trang chủ chỉ 23 ký tự, trang chủ chứa 308 link. |
| **Schema / Structured Data** | 10% | **68** | 44/50 trang con có JSON-LD, nhưng **trang chủ có 0 JSON-LD**. |
| **Performance (CWV)** | 10% | **40** | `preload_check` chỉ **25/100** (`Cache-Control: no-store` chặn `bfcache`, không preload LCP, **142/142 ảnh trang chủ thiếu `width`/`height`**). |
| **AI Search Readiness** | 10% | **62** | `agent_ux_check` **76/100** (8 nút/link thiếu tên truy cập, 0 thẻ `<button>`); thiếu `/llms.txt`. |
| **Images** | 5% | **70** | Tỷ lệ có `alt` rất tốt (chỉ 32/2.630 ảnh = 1,2% thiếu `alt`), nhưng 100% ảnh trang chủ thiếu `width`/`height`. |
| **Tổng điểm** | **100%** | **64 / 100** | — |

