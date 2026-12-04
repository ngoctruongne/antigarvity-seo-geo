# Báo Cáo Audit SEO — `saigonnamphat.vn` *(kiểm tra từ yêu cầu `saigonnamphat.com`)*

**Ngày audit:** 2026-12-02  
**Nền tảng:** WordPress + WooCommerce  
**Điểm Sức Khỏe SEO (SEO Health Score):** **74 / 100**

> **Lưu ý tên miền:** `https://saigonnamphat.com/` hiện bị ngắt kết nối TLS (`ConnectionResetError 10054`). Website chính thức đang hoạt động là **`https://saigonnamphat.vn/`** (HTTP 200, 783 URL trong `sitemap_index.xml`).

---

## 1. Bảng Điểm Theo Danh Mục

| Danh mục | Trọng số | Điểm | Nhận xét chính |
| :--- | :---: | :---: | :--- |
| **Technical SEO** | 22% | **92** | `sitemap_index.xml` (783 URL), `www` redirect chuẩn, HSTS preload-ready, `Referrer-Policy` & `Permissions-Policy` đầy đủ. |
| **Content Quality** | 23% | **64** | Trang chủ 1.011 từ, mật độ thông tin 1.0; nhưng **15/50 trang crawl (30%) bị mỏng (<300 từ)**. |
| **On-Page SEO** | 20% | **65** | `0` trang thiếu H1, nhưng trang chủ đang để Title `"Trang Chủ \| Sài Gòn Nam Phát"` (28 ký tự) và `<h1>` là `"Trang Chủ"`; **11/50 trang có nhiều `<h1>`**. |
| **Schema / Structured Data** | 10% | **88** | **50/50 trang** có JSON-LD hợp lệ (`Organization`, `Place`, `WebSite`, `WebPage`, `ImageObject`). |
| **Performance (CWV)** | 10% | **82** | `preload_check` đạt **100/100** (có Speculation Rules prefetch, không bị `unload` chặn `bfcache`, LCP preload). |
| **AI Search Readiness** | 10% | **74** | `agent_ux_check` đạt **91/100**; thiếu `/llms.txt` (404) và 3 link icon/logo thiếu nhãn truy cập. |
| **Images** | 5% | **42** | Trang chủ `0` ảnh thiếu alt, nhưng **766/1.326 ảnh (57,8%)** ở các trang bên trong thiếu `alt`. |
| **Tổng điểm** | **100%** | **74 / 100** | — |

---

## 2. Điểm Mạnh & Điểm Yếu Chính (So với mặt bằng ngành)
- **Điểm mạnh của `saigonnamphat.vn`:** Hạ tầng Technical & Speed tối ưu rất tốt (`preload_check 100/100`, `HSTS preload`, `sitemap_index.xml` sạch, `50/50` trang có JSON-LD).
- **Điểm yếu lớn nhất (cơ hội cho đối thủ hoặc cần sửa nếu quản trị site):**
  1. Tên miền `.com` (`saigonnamphat.com`) bị lỗi kết nối thay vì redirect 301 về `.vn`.
  2. Trang chủ tối ưu từ khóa kém (`Title: "Trang Chủ | Sài Gòn Nam Phát"`, `H1: "Trang Chủ"`).
  3. **30% trang bên trong bị mỏng nội dung (<300 từ)** và **57,8% ảnh trang trong thiếu `alt`**.
