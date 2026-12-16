# Báo Cáo Kiểm Toán Đối Thủ SEO & GEO — `saigonnamphat.vn`

**Ngày kiểm toán:** 16/12/2026 *(kết hợp dữ liệu Google PSI v5, CrUX 25 tuần & Lighthouse `13.8.0` Agentic đo trực tiếp)*  
**Tên miền chính thức:** `https://saigonnamphat.vn/` *(lưu ý: `saigonnamphat.com` hiện đang 301 sang `thanhnguyencorp.com`)*  
**Nền tảng:** WordPress / WooCommerce (Thương hiệu phụ: **Naviflex**, **Navidock**)  
**Điểm Sức Khỏe SEO:** **`73 / 100`** *(so với **`mecivietnam.com`: `87 / 100`** — MECI đang dẫn trước **`+14 điểm`**!)*

---

## 1. So Sánh Trực Diện: `mecivietnam.com` (`87/100`) vs `saigonnamphat.vn` (`73/100`)

| Tiêu chí đối chiếu (Đo thực tế ngày `16/12/2026`) | **`mecivietnam.com`** *(MECI Sài Gòn)* | **`saigonnamphat.vn`** *(Đối thủ)* | Ai đang thắng? |
|---|---:|---:|---|
| **SEO Health Score tổng** | **`87 / 100`** | `73 / 100` | **MECI thắng đậm (`+14`)** |
| **Technical SEO (22%)** | **`93`** | `90` | **MECI thắng (`+3`)** |
| **Content Quality (23%)** | **`90`** (`0` trang mỏng) | `64` (`30%` trang mỏng) | **MECI thắng rất đậm (`+26`)** |
| **On-Page SEO (20%)** | **`83`** (`0` lỗi Med) | `65` (`<h1>Trang Chủ</h1>`, `4` Med) | **MECI thắng đậm (`+18`)** |
| **Schema / Structured Data (10%)** | **`86`** (`@graph` pháp nhân + MST) | `78` (`@graph` cơ bản WP) | **MECI thắng (`+8`)** |
| **AI Search & Agentic (10%)** | **`84`** (`/llms.txt` PASS, `2/3`–`3/3`) | `52` (không `/llms.txt`, `1/2`, FAIL tree) | **MECI thắng rất đậm (`+32`)** |
| **Images (5%)** | **`89`** (`99,92%` phủ `alt`) | `58` (`57,8%` thiếu `alt`) | **MECI thắng đậm (`+31`)** |
| **Performance / CrUX thực tế (10%)** | `80` *(M `74`, D `97`, Origin LCP `3,83s`)* | **`96`** *(M `96`, D `97`, Origin LCP `1,02s`!)* | **Sài Gòn Nam Phát thắng (`+16`)** |
| **Quy mô Sitemap** | `255` URL | **`783` URL** | **Sài Gòn Nam Phát lớn gấp 3 lần** |

---

## 2. Phân Tích Chiến Lược: Học Gì & Đánh Vào Đâu Để Vượt `saigonnamphat.vn`?

### 2.1. 2 Điểm Mạnh Đáng Gờm Của `saigonnamphat.vn` (MECI Cần Thu Hẹp Ngay)
1. **Tốc độ thực tế toàn site (CrUX Origin) siêu nhanh:** Origin LCP chỉ **`1,02s` (`89,2%` Tốt)**, TTFB **`513ms` (`82,0%` Tốt)**, Mobile Performance **`96/100`**, Desktop **`97/100` (Lab LCP `0,4s`)**, Best Practices **`92/100`**.
   → *Bài học cho MECI:* Trang chủ MECI đã đạt Desktop `97`, nhưng cần dọn ngay **15 ảnh hotlink `mecifactory.com`** & **2 ảnh sidebar `824 KB`** ở trang danh mục/sản phẩm để kéo Origin LCP từ `3,83s` xuống `< 2,0s`!
2. **Độ phủ chỉ mục lớn (`783` URL sitemap vs `255` của MECI) & thương hiệu con rõ (`Naviflex`, `Navidock`):** Giúp họ bao phủ nhiều ngách thiết bị kho vận công nghiệp hơn.

### 2.2. 4 Điểm Yếu Chí Mạng Của `saigonnamphat.vn` (Cửa Thắng Lớn Cho MECI!)
1. **Bỏ ngỏ hoàn toàn AI Search & Agentic (`52/100`):** Không có `/llms.txt`, rớt `agent-accessibility-tree` (`Lighthouse 13.8.0 Agentic: 1/2`), Accessibility chỉ `91` (so với `98` của MECI). Đây là cơ hội để MECI **chiếm trọn trích dẫn AI (ChatGPT, Perplexity, Google AI Overviews)** trong ngành rèm nhựa PVC & cửa cuốn nhanh miền Nam!
2. **On-Page trang chủ yếu (`<title>Trang Chủ | Sài Gòn Nam Phát</title>`, `<h1>Trang Chủ</h1>`):** Nếu `mecivietnam.com` đổi ngay Title & `<h1>` trang chủ sang từ khóa sản phẩm + khu vực miền Nam, MECI sẽ vượt hẳn về tín hiệu ngữ nghĩa trang chủ.
3. **30% trang mỏng `< 300` từ & `57,8%` ảnh thiếu `alt`:** MECI đang có `0` trang mỏng và `99,92%` ảnh có `alt` — lợi thế vượt trội về E-E-A-T và Google Images.
4. **Rò rỉ tên miền `.com`:** `saigonnamphat.com` hiện đang 301 sang `thanhnguyencorp.com`!

---

## 3. Phạm Vi & Giới Hạn Dữ Liệu

- Vì là tên miền đối thủ, kiểm toán sử dụng các nguồn công khai và Google Public APIs (`PSI v5`, `CrUX 25 tuần`, `Lighthouse 13.8.0 Agentic`), không có GSC/GA4 nội bộ.
- Lượt `crawl_site.py` ngày `16/12/2026` gặp `ConnectTimeoutError` khi đọc `/robots.txt` do tường lửa của `saigonnamphat.vn` giới hạn crawl trực tiếp; các thống kê cấp toàn site (`50/783` trang) kế thừa từ corpus crawl ngày `02/12/2026`, kết hợp 100% dữ liệu đo trực tiếp ngày `16/12/2026` cho trang chủ, hiệu năng, CrUX và Agentic.
