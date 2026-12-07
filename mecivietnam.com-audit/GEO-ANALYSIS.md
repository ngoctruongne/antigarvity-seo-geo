# Báo Cáo Phân Tích GEO & AI Overviews — `mecivietnam.com`

**URL phân tích:** `https://mecivietnam.com/` (Haravan Theme `v=1894`)  
**Ngày cập nhật:** `2026-12-07` *(Lịch đo kiểm lại sau 30 ngày: `2027-01-06`)*  
**Điểm Sẵn Sàng GEO (GEO Readiness Score):** **70 / 100** *(Tăng +4 điểm so với mốc `66/100` ngày `2026-12-04`; đây là điểm ưu tiên checklist định tính, không phải tỷ lệ trích dẫn cam kết).*

---

## 1. Bảng Điểm Chi Tiết Theo 5 Tiêu Chí GEO

| Hạng mục đánh giá | Trọng số | Điểm cũ (04/12) | Điểm mới (07/12) | Ghi nhận thực tế trên bản `v=1894` |
| :--- | :---: | :---: | :---: | :--- |
| **1. Khả năng trích dẫn (Citability)** | 25% | 52 | **54 / 100** | 30% đầu trang chủ vẫn là banner ảnh + `<h1>SẢN PHẨM</h1>`; thiếu đoạn tóm tắt tự thân (140–160 từ) và bảng thông số/khoảng giá tham khảo ở đầu trang danh mục & bài tư vấn. |
| **2. Cấu trúc đọc máy (Structural Readability)** | 20% | 62 | **62 / 100** | Bảng thông số sản phẩm chi tiết (>3.400 từ), nhưng trang chủ vẫn để `<h1>SẢN PHẨM</h1>`, `/pages/giai-phap-nha-xuong` lặp `47` thẻ `<h1>`, và 10+ bài hồ sơ dự án thiếu `<h1>`. |
| **3. Đa phương thức (Multi-Modal Content)** | 15% | 70 | **70 / 100** | Có ảnh công trình thực tế tại KCN và kênh YouTube, nhưng `33,2%` ảnh trang con thiếu `alt` mô tả kỹ thuật và chưa khai báo `VideoObject` JSON-LD. |
| **4. Thẩm quyền & Thực thể (Authority & Brand)** | 20% | 65 | **78 / 100** | **Cải thiện mạnh (+13):** Đã triển khai `@graph` (`WebSite` + `Organization`/`LocalBusiness` gắn `legalName`, `taxID: 0312569553`, `foundingDate: 2013-12-02`, hotline `+84-979-337-070`, `subOrganization`, `15` link `sameAs`) và **gỡ bỏ hoàn toàn link Menu sang `mecifactory.com`**. |
| **5. Khả năng truy cập kỹ thuật (Technical Accessibility)** | 20% | 85 | **92 / 100** | **Cải thiện mạnh (+7):** `/llms.txt` chính thức đạt **`PASS` chuẩn Lighthouse 13.5.0** (`12.959 bytes`, `0` lỗi), SSR 566 từ không cần JS, toàn bộ bot AI Search được `Allow`. Cần kiểm tra WAF Logs cho `PerplexityBot` (`403`) & `Claude-SearchBot` (`429`). |
| **Tổng điểm GEO Readiness** | **100%** | **66 / 100** | **70 / 100** | **Nền tảng kỹ thuật & Schema đã hoàn thiện; điểm nghẽn chuyển sang Nội dung Answer-First & Đồng bộ Off-Site** |

---

## 2. Kiểm Tra Hiện Diện & Thực Thể Qua 6 Truy Vấn (Search & Entity Grounding Check — WebSearch Proxy)

> **Tuyên bố minh bạch:** Kết quả dưới đây thu thập qua **WebSearch Proxy** ngày **`2026-12-07`** (không phải công cụ cào LLM trả phí). Phản hồi của AI Search mang tính phi tất định, phụ thuộc vị trí và thời điểm; bảng này là bằng chứng định hướng để đối chiếu lại vào ngày **`2027-01-06`**.

| # | Truy vấn thực thi | Loại | Nhắc MECI? | Gắn link `mecivietnam.com`? | Các nguồn được trích dẫn | Nhận xét / Độ lệch thực thể |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- |
| 1 | `"MECI Việt Nam" OR site:mecivietnam.com` | Brand | **Có** | *Nhắc tên domain* | `meci.vn`, `mecifactory.com`, `zalo.me`, `netlify.app` | AI vẫn đang ghi *"Website chính: `meci.vn` hoặc kênh hỗ trợ `mecivietnam.com`"* (cần 2–4 tuần Google recrawl `@graph` + đồng bộ Off-Site). |
| 2 | `"MECI Sài Gòn" "0312569553" OR "0979 33 70 70"` | Brand (Pháp nhân) | **Có** | **Không** | `dulieuphapluat.vn`, `thuvienphapluat.vn`, `yellowpages.vn`, `meci.vn`, `mecifactory.com` | `mecivietnam.com` **đã hiển thị MST `0312569553` + Công Ty CP Công Nghiệp MECI Sài Gòn trên Footer toàn trang** (dòng 1719 trang chủ & dòng 1042 `/pages/trang-ve-chung-toi`), nhưng Google vẫn đang ưu tiên các trang danh bạ cũ ghi địa chỉ `1767/42 Quốc lộ 1A` và cần thêm thời gian recrawl bản `@graph` mới. |
| 3 | `rèm nhựa PVC ngăn lạnh nhà xưởng công nghiệp Việt Nam` | Category | **Có** | **Không** | `thegioiremcua.vn`, `remankhanh.com`, `remnhuapvc.com.vn`, `mecifactory.com` | Nhắc đúng tên *"MECI Việt Nam"* trong danh sách uy tín nhưng link trích dẫn lại gắn cho `mecifactory.com`. |
| 4 | `cửa cuốn nhanh PVC kho lạnh nhà xưởng TP.HCM Bình Dương` | Category (Local) | **Có** | **Không** | `cuacuonnhanhpvc.vn`, `meci.vn`, `mecifactory.com`, `cuacuonnhanhdta.com` | Xếp **"MECI Sài Gòn"** ở vị trí #2 đơn vị uy tín TP.HCM & Bình Dương, nhưng dẫn nguồn sang `meci.vn` và `mecifactory.com`. |
| 5 | `cách giảm thất thoát hơi lạnh kho đông -25 độ C nhà xưởng` | Use-Case | **Không** | **Không** | `chuyengiakholanh.com`, `deair.com.vn`, `mannhuapvc.net`, `hiepthanh.net` | Bỏ trống hoàn toàn mảng hướng dẫn kỹ thuật kho đông sâu `-25°C`. |
| 6 | `tiêu chuẩn rèm nhựa PVC ngăn côn trùng nhà máy thực phẩm HACCP GMP` | Use-Case | **Không** | **Không** | `euromax.vn`, `pestman.vn`, `remnhuapvc.com.vn`, `lanhcongnghiep.com.vn` | Các trang đối thủ ăn trích dẫn nhờ liệt kê rõ chuẩn Non-DOP/DEHP, Inox 304, CO/CQ, SGS/RoHS/REACH. |

---

## 3. Phân Tích Phân Mảnh Đa Tên Miền & Share of Voice (Multi-Domain Entity Split & SOV)

*(Theo quy chuẩn `skills/seo-geo/references/multi-domain-entity-sov.md`)*

| Tên miền | Vai trò pháp lý / vận hành | Phạm vi địa lý (`areaServed`) | Trạng thái trên AI Search hiện tại |
| :--- | :--- | :--- | :--- |
| **`mecivietnam.com`** | **Website thương mại chính** của CTCP Công Nghiệp MECI Sài Gòn (MST `0312569553`) | TP.HCM, Bình Dương, Đồng Nai, Long An, Tây Ninh, BR-VT | Đã khóa chuẩn `@graph` + `/llms.txt` (`PASS`) + gỡ link Menu rò rỉ. |
| **`mecifactory.com`** | Chuyên trang dịch vụ kỹ thuật / nhà xưởng miền Nam | Phía Nam / Toàn quốc | Đang hút trích dẫn của `MECI Sài Gòn` do chưa gắn `parentOrganization` ngược về `mecivietnam.com` và được `meci.vn` trỏ tới. |
| **`meci.vn`** | Pháp nhân độc lập tại Hà Nội (CTCP Công Nghiệp M.E.C.I — MST `0104523834`) | Miền Bắc / Toàn quốc | Giữ trọn Google Site Name & tuổi domain nên hút phần lớn truy vấn chứa chữ `"MECI"`. |

*(Xem biểu đồ SOV và kế hoạch 5 bước tách thực thể dành cho Ban Giám đốc tại [BAO-CAO-SOV-VA-TACH-THUC-THE-MECI.html](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/BAO-CAO-SOV-VA-TACH-THUC-THE-MECI.html)).*

---

## 4. Trạng Thái Bot AI, WAF Cloudflare & `/llms.txt`

- **Bot tìm kiếm / trích dẫn AI (`robots.txt`):** `Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User` đều ở trạng thái **`Allow: /`**.
- **Bot huấn luyện (`robots.txt`):** `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot` bị `Disallow: /` bởi Cloudflare Managed Content — theo tài liệu gốc của Google, OpenAI và Anthropic, việc chặn bot train **không ngăn cản** trích dẫn trên Google AI Overviews, AI Mode hay ChatGPT Search.
- **Lưu ý Cloudflare WAF (`--ua-matrix` ngày `2026-12-07`):** Trong bài test không chữ ký (unverified), `OAI-SearchBot`, `ChatGPT-User` và `Perplexity-User` đạt `HTTP 200`, nhưng `PerplexityBot` trả `403` và `Claude-SearchBot`/`Claude-User` trả `429` -> cần rà soát **Cloudflare Security -> Events** để chắc chắn Verified Bot không bị chặn nhầm.
- **File `/llms.txt`:** Chính thức đạt **`PASS` chuẩn Google Lighthouse 13.5.0** (`HTTP 200 OK`, `12.959 bytes`, `0` lỗi, `0` cảnh báo). *(Theo Google AI Optimization Guide 05–07/2026, Google Search không dùng `llms.txt` làm tín hiệu xếp hạng, nhưng file này hữu ích cho Lighthouse Agentic Browsing và các công cụ đọc ngữ cảnh ngoài Google).*

---

## 5. Top 5 Hành Động Ưu Tiên Cao Nhất Để Nâng Điểm GEO Lên > 85/100

1. **Bổ sung chú thích địa chỉ cũ cạnh địa chỉ mới dưới Footer & sửa lỗi gõ `mailto:kinhdoanh@mecfactory.com`:** Footer đã hiển thị rất tốt `Công Ty Cổ Phần Công Nghiệp MECI Sài Gòn — MST: 0312569553` cùng logo Bộ Công Thương; anh chỉ cần ghi thêm mở ngoặc `(1767/42 Quốc lộ 1A cũ)` cạnh `1764/52 Đường Đỗ Mười` để khớp dữ liệu trên các trang tra cứu MST, đồng thời sửa lỗi gõ email `mailto:kinhdoanh@mecfactory.com` (dòng 566 & 575).
2. **Đặt khối định nghĩa Answer-First (140–160 từ) + đổi `<h1>SẢN PHẨM</h1>` lên 30% đầu trang chủ:** Khẳng định rõ năng lực sản xuất, dải sản phẩm và địa bàn phục vụ phía Nam ngay trên màn hình đầu tiên.
3. **Xuất bản 2 bài Pillar kỹ thuật chuẩn GEO ăn trọn truy vấn Use-Case đang bỏ trống:**
   - Bài 1: *Giải pháp chống thất thoát hơi lạnh kho đông `-25°C` (Kết hợp Rèm PVC âm sâu + Cửa cuốn nhanh kho lạnh + Dock Shelter) kèm bảng thông số nhiệt độ & tiết kiệm điện*.
   - Bài 2: *Tiêu chuẩn rèm nhựa PVC ngăn côn trùng đạt Audit HACCP / GMP cho nhà máy thực phẩm (Non-DOP/DEHP, Inox 304, CO/CQ, SGS/RoHS/REACH)*.
4. **Hoàn tất liên kết ngược 2 chiều (Off-Site Reciprocity):** Gắn `parentOrganization` trên `mecifactory.com` trỏ ngược về `https://mecivietnam.com/#organization`, chuẩn hóa link Website trên 3 ghim Google Maps + MXH về `https://mecivietnam.com/`, và đề nghị cập nhật 1 dòng link trên thông báo của `meci.vn`.
5. **Bổ sung `aria-label` cho 7 ô `<input>` và `author` / `dateModified` (`Article` JSON-LD) cho chuyên mục `/blogs/tu-van`:** Tăng điểm truy cập cho AI Agent lên `100/100` và củng cố tín hiệu độ tươi mới (Freshness) cho Google AI Mode.
