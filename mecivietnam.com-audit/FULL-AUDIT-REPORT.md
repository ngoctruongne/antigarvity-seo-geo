# Báo Cáo Audit SEO Toàn Diện — `mecivietnam.com`

**Ngày audit:** 2026-12-01  
**Loại hình doanh nghiệp:** Thương mại điện tử & Giải pháp công nghiệp B2B (nền tảng Haravan)  
**Điểm Sức Khỏe SEO (SEO Health Score):** **55 / 100**

---

## 1. Kết Luận Nhanh (Executive Verdict)

`mecivietnam.com` có nền tảng nội dung sản phẩm kỹ thuật tốt (3.100–4.779 từ trên các trang sản phẩm chủ lực, hồ sơ dự án thực tế tại các nhà máy lớn như Rohto, DKSH, CJ Food, Nutrifood) và bảo mật HTTPS/TLSv1.3 ổn định. Tuy nhiên, hiệu quả SEO và khả năng hiển thị trên AI Search đang bị kìm hãm nghiêm trọng bởi **3 điểm nghẽn cốt lõi**: (1) `/sitemap.xml` trả về lỗi **HTTP 404** dù được khai báo 3 lần trong `robots.txt`; (2) **0/100 trang có dữ liệu có cấu trúc JSON-LD** (`Organization`, `LocalBusiness`, `Product`); và (3) cấu trúc On-Page/Entity bị phân mảnh (trang chủ thiếu thẻ `<h1>`, `/pages/giai-phap-nha-xuong` có 47 thẻ `<h1>`, bản `www` chưa redirect 301, và thực thể thương hiệu bị chia rẽ giữa `mecivietnam.com`, `meci.vn`, `mecifactory.com`).

**Đòn bẩy lớn nhất (Single Biggest Lever):** Khôi phục `/sitemap.xml` (HTTP 200) + triển khai đồng bộ JSON-LD (`Organization` & `Product`) + sửa cấu trúc `<h1>` và redirect `www` — bộ 3 thay đổi này xử lý trực tiếp khả năng index, hiển thị Rich Results và nhận diện thực thể cho AI Search.

---

## 2. Phạm Vi Dữ Liệu & Giới Hạn (Coverage & Data Limitations)

| Hạng mục | Trạng thái / Số liệu | Ghi chú |
| :--- | :--- | :--- |
| **Số trang đã crawl** | 100 trang (100 HTML, HTTP 200) | Dừng ở mức giới hạn mặc định 100 trang (`truncated: true`). Phân bổ: 29 sản phẩm, 14 danh mục, 53 bài blog, 3 trang tĩnh, 1 trang chủ. |
| **XML Sitemap** | `0` URL (`HTTP 404`) | `/sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml` đều trả về 404. |
| **Công cụ đã chạy** | `render_page`, `crawl_site`, `transport_check`, `page_checks`, `parse_html`, `sitemap_discovery`, `agentic_check`, `agent_ux_check`, `preload_check`, `content_quality`, `keyword_discover`, `capture_screenshot`, `WebSearch` | Đã chụp ảnh desktop & mobile tại `screenshots/`. |
| **Dữ liệu chưa có** | `GSC`, `GA4`, `CrUX`, `PSI`, `DataForSEO`, `Moz`, `Bing Webmaster`, `Common Crawl Graph` | Chưa cấu hình Google API key / OAuth hoặc API SEO trả phí; lưu lượng tìm kiếm, lượng tìm kiếm từ khóa và Core Web Vitals thực tế chưa đo được. |

---

## 3. Bảng Điểm Theo Danh Mục (Weighted Score Breakdown)

| Danh mục | Trọng số | Điểm thô | Điểm quy đổi | Điểm nhấn chính |
| :--- | :---: | :---: | :---: | :--- |
| **Technical SEO** | 22% | 58 / 100 | 12.76 | HTTPS/TLSv1.3 tốt; lỗi Critical `/sitemap.xml` 404 và chưa redirect `www`. |
| **Content Quality** | 23% | 70 / 100 | 16.10 | Nội dung sản phẩm sâu, mật độ thông tin cao (`0.999`); link dịch vụ trỏ ra `mecifactory.com`, 14 trang trùng meta description `"MECI Việt Nam"`. |
| **On-Page SEO** | 20% | 52 / 100 | 10.40 | 16 trang thiếu `<h1>` (kể cả trang chủ), 1 trang có 47 `<h1>`, 58 trang bị cắt meta description ở 320 ký tự. |
| **Schema / Structured Data** | 10% | 15 / 100 | 1.50 | **0 / 100 trang** có JSON-LD (`Organization`, `LocalBusiness`, `Product`, `BreadcrumbList` đều thiếu). |
| **Performance (CWV)** | 10% | 60 / 100 | 6.00 | Có preload ảnh LCP & critical CSS; bị `unload` listener chặn bfcache và 35/56 ảnh trang chủ thiếu `width/height`. |
| **AI Search Readiness** | 10% | 55 / 100 | 5.50 | HTML render từ server, bot AI Search được phép; thiếu `/llms.txt`, 7 input thiếu label, AI đang trích dẫn `meci.vn` thay vì `mecivietnam.com`. |
| **Images** | 5% | 48 / 100 | 2.40 | 1.256 / 3.666 ảnh (34,3%) trên toàn site thiếu thuộc tính `alt`. |
| **Tổng điểm (SEO Health Score)** | **100%** | — | **55 / 100** | — |

---

## 4. Cơ Hội Từ Khóa & Câu Hỏi Người Dùng (Zero-Paid-Tool Fallback)

> *Lưu ý: Do chưa kết nối GSC / DataForSEO / Ahrefs, các chỉ số `search_volume`, `difficulty_score`, `current_position` được giữ `null` theo quy tắc minh bạch dữ liệu.*

| Từ khóa mục tiêu | Cụm chủ đề | Ý định | Cơ hội (Suy luận SERP) | Thứ hạng quan sát | Hành động đề xuất |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `rèm nhựa pvc ngăn lạnh` | Rèm nhựa PVC | Commercial | Cao | Not in top 10 (WebSearch) | Tối ưu H1, Schema & meta description cho `/products/rem-nhua-pvc-ngan-lanh` |
| `rèm nhựa pvc ngăn côn trùng` | Rèm nhựa PVC | Commercial | Cao | Not in top 10 (WebSearch) | Tối ưu alt ảnh (60/93 thiếu alt) & Product Schema |
| `cửa cuốn nhanh pvc công nghiệp` | Cửa cuốn nhanh | Commercial | Cao | Not in top 10 (WebSearch) | Tối ưu `/products/cua-cuon-nhanh-tieu-chuan-meci` |
| `cửa cuốn nhanh tự phục hồi` | Cửa cuốn nhanh | Commercial | Cao | Not in top 10 (WebSearch) | Sửa lỗi 3 thẻ `<h1>` trên `/products/cua-cuon-nhanh-tu-phuc-hoi` |
| `báo giá rèm nhựa pvc` | Rèm nhựa PVC | Transactional | Cao | Not in top 10 (WebSearch) | Tạo trang/bảng giá tham khảo theo mét & cuộn |
| `đèn diệt côn trùng công nghiệp haccp` | Kiểm soát môi trường | Commercial | Cao | Not in top 10 (WebSearch) | Tối ưu mô tả danh mục `/collections/den-diet-con-trung` |
| `sửa chữa bảo trì cửa cuốn nhanh nhà xưởng` | Dịch vụ bảo trì | Transactional | Cao | Not in top 10 (WebSearch) | Đưa trang dịch vụ về `mecivietnam.com` thay vì trỏ ra `mecifactory.com` |
| `thi công rèm nhựa pvc bình dương đồng nai` | Local B2B | Transactional | Cao | Not in top 10 (WebSearch) | Tạo landing page khu vực + LocalBusiness Schema |

**Câu hỏi trọng tâm (Question-Mining Fallback):**
- *Rèm nhựa PVC ngăn lạnh giá bao nhiêu 1m hoặc 1 cuộn?* (BOFU — **Chưa trả lời trên site** → Cần bổ sung bảng giá tham khảo).
- *Quạt cắt gió và rèm nhựa PVC loại nào tiết kiệm điện hơn cho kho lạnh?* (MOFU — **Chưa trả lời trên site** → Bổ sung bảng so sánh tại `/collections/san-pham-ngan-lanh`).
- *Nên chọn rèm nhựa PVC độ dày 1.5mm, 2.0mm hay 3.0mm?* (MOFU — Đã có bài trên `/blogs/tu-van`).

---

## 5. Đối Thủ SERP & Khoảng Trống Nội Dung (Competitor Snapshot)

Đối thủ trực tiếp trên các truy vấn thương mại qua WebSearch: `saigonnamphat.vn`, `cuacuonnhanhdta.com`, `giahungpro.vn`.

| Tiêu chí | `mecivietnam.com` | Đối thủ SERP | Bên thắng |
| :--- | :--- | :--- | :--- |
| **Sitemap & Canonical** | `/sitemap.xml` lỗi 404, `www` chưa redirect | Sitemap đầy đủ, canonical thống nhất | Đối thủ |
| **Structured Data** | 0 JSON-LD trên 100 trang | Có Organization / Product / LocalBusiness | Đối thủ |
| **Độ sâu thông số kỹ thuật** | 3.100–4.779 từ + Case study nhà máy lớn | Mô tả sản phẩm ngắn hơn (800–2.000 từ) | **mecivietnam.com** |
| **Minh bạch giá tham khảo** | Hiển thị `0đ` / Chỉ báo giá | Có bảng giá tham khảo theo mét/cuộn | Đối thủ |

---

## 6. AI/Agentic Readiness & Kiểm Tra Thực Thể (WebSearch Proxy)

- **Bot AI Search:** `OAI-SearchBot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User` đều được phép (`Allow: /`); bot training (`GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`) bị chặn theo Cloudflare Managed Content.
- **Agentic Check:** Nội dung chính render trực tiếp từ HTML (`562` từ không cần JS). Tuy nhiên `/llms.txt` trả về **404**, 4 biểu mẫu chưa gắn thuộc tính WebMCP và **7 ô nhập liệu thiếu label truy cập (`agent_ux_check: 80/100`)**.

**Search & Entity Grounding Check (WebSearch Proxy — ngày kiểm tra 2026-12-01, kiểm tra lại 2026-12-31):**

| Truy vấn kiểm tra | Loại | Xuất hiện? | Trích dẫn `mecivietnam.com`? | Nguồn được trích dẫn |
| :--- | :--- | :---: | :---: | :--- |
| `"MECI Việt Nam" OR site:mecivietnam.com` | Brand | Có | **Có** | `mecivietnam.com`, `meci.vn`, `zalo.me`, `youtube.com` |
| `rèm nhựa PVC công nghiệp cửa cuốn nhanh MECI` | Brand | Có | **Không** | `meci.vn`, `remnhuapvc.com.vn`, `mecifactory.com` |
| `rèm nhựa PVC công nghiệp cửa cuốn nhanh giá tốt Việt Nam` | Category | Có | **Không** | `mecifactory.com`, `remnhuapvc.com.vn`, `cuacuonnhanhdta.com` |
| `quạt cắt gió công nghiệp đèn diệt côn trùng nhà xưởng Việt Nam` | Category | Có | **Không** | `saigonnamphat.vn`, `airtechthelong.com.vn`, `mecifactory.com` |
| `sàn nâng thủy lực dock leveler nhà kho công nghiệp Việt Nam` | Category | Không | **Không** | `leveler.vn`, `thinhthanhphat.com.vn`, `austdoor.com` |

---

## 7. Bộ File Sửa Lỗi Sẵn Sàng Triển Khai (`mecivietnam.com-audit/fixes/`)

- [01-organization-schema.jsonld](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/01-organization-schema.jsonld) — Schema `Organization` + `LocalBusiness` cho trang chủ.
- [02-product-schema-template.jsonld](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/02-product-schema-template.jsonld) — Template Liquid `Product` + `BreadcrumbList` cho Haravan.
- [03-robots-or-llms.txt](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/03-robots-or-llms.txt) — File mẫu `/llms.txt` và hướng dẫn sửa `robots.txt` / `/sitemap.xml`.
- [04-titles-and-descriptions.csv](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/04-titles-and-descriptions.csv) — Title & Meta Description viết lại cho các trang trọng yếu.
- [05-copy-and-offsite.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/05-copy-and-offsite.md) — Nội dung `<h1>` trang chủ, sửa 47 thẻ `<h1>`, sửa lỗi mobile UI và đồng bộ thực thể.
- [README.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/README.md) — Hướng dẫn triển khai & danh sách thông tin cần xác minh (`TO CONFIRM`).
