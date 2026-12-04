# Báo Cáo Phân Tích AI Search & GEO — `https://mecivietnam.com/`

**Ngày kiểm tra:** `2026-12-04` (Theme `v=1886`)  
**Ngày kiểm tra lại (30-Day Recheck):** `2027-01-03`  
**Điểm Sẵn Sàng GEO (GEO Readiness Score):** **66 / 100** *(Điểm checklist định hướng theo trọng số 25/20/15/20/20 — không phải tỷ lệ dự báo trích dẫn của Google hay OpenAI).*

> **Quan điểm chính thống từ Google Search Central (AI Optimization Guide, cập nhật 07/2026):**  
> *"Từ góc độ của Google Search, tối ưu cho tìm kiếm AI tạo sinh chính là tối ưu cho trải nghiệm tìm kiếm — tức vẫn là **SEO nền tảng**."*  
> Google bác bỏ các quan niệm sai lầm như: bắt buộc phải có `/llms.txt` mới lên AI Overviews, cắt nhỏ văn bản (chunking) cho AI, hay đi spam nhắc tên thương hiệu hàng loạt. Yếu tố quyết định là: trang được Googlebot lập chỉ mục bình thường, bật quyền **"Search generative AI"** trong Search Console, nội dung có trải nghiệm thực tế (Who/How/Why) và thông tin thực thể nhất quán.

---

## 1. Tổng Hợp Điểm Thành Phần GEO

| Tiêu chí đánh giá | Trọng số | Điểm | Đánh giá thực tế trên `mecivietnam.com` |
| :--- | :---: | :---: | :--- |
| **1. Khả năng trích dẫn đoạn văn (Citability)** | 25% | **52 / 100** | 30% đầu trang chủ là banner ảnh + `<h1>SẢN PHẨM</h1>` + lưới sản phẩm, thiếu đoạn định nghĩa/tóm tắt độc lập (130–170 từ) có số liệu cụ thể để AI trích nguyên văn. |
| **2. Cấu trúc dễ đọc (Structural Readability)** | 20% | **62 / 100** | Trang sản phẩm & `/blogs/tu-van` có bảng thông số và câu hỏi rõ; trang chủ còn nhảy cấp heading, `<h3>` chứa con số rời (`03`, `21,791+`, `216`), trang Giải pháp có 47 thẻ `<h1>`. |
| **3. Nội dung đa phương tiện (Multi-Modal)** | 15% | **70 / 100** | Có ảnh công trình thực tế (Rohto, DKSH, CJ Food, Nutrifood) và kênh YouTube; thiếu `alt` trên nhiều ảnh sản phẩm và chưa có `VideoObject` Schema trên web. |
| **4. Tín hiệu Uy tín & Thương hiệu (Authority & Brand)** | 20% | **65 / 100** | Đã có `Organization`/`LocalBusiness` JSON-LD kèm **10 link `sameAs`** & `alternateName`; nhưng thực thể đang bị chia rẽ giữa `mecivietnam.com`, `meci.vn` và `mecifactory.com`; bài tư vấn thiếu tác giả/ngày cập nhật. |
| **5. Khả năng truy cập kỹ thuật (Technical Accessibility)** | 20% | **85 / 100** | HTML render từ server (`562` từ không cần JS), **toàn bộ bot tìm kiếm AI đều được phép** (`Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`). |
| **Tổng điểm GEO Readiness** | **100%** | **66 / 100** | — |

---

## 2. Đánh Giá Định Tính Theo Từng Nền Tảng AI Search
*(Lưu ý minh bạch: Không gán điểm số định lượng cho từng nền tảng do chưa kết nối công cụ đo trả phí như DataForSEO AI Optimization / SE Ranking / Profound).*

- **Google AI Overviews:** **Khá — Phụ thuộc thứ hạng SEO tự nhiên.** Kỹ thuật index (`Googlebot`, `/sitemap.xml` HTTP 200, canonical) đã chuẩn, nhưng `mecivietnam.com` chưa lọt top 10 ở nhiều truy vấn danh mục không chứa thương hiệu (đang nhường chỗ cho `meci.vn` và `mecifactory.com`).
- **Google AI Mode:** **Trung bình khá.** AI Mode lấy nguồn rộng hơn top 5 truyền thống và ưu tiên tính mới + thẩm quyền thực thể; việc vừa bổ sung 10 link `sameAs` ở `v=1886` là bước đệm rất tốt, nhưng cần thêm ngày cập nhật (`dateModified`) và tác giả kỹ thuật cho các bài `/blogs/tu-van`.
- **ChatGPT Search:** **Sẵn sàng kỹ thuật (`OAI-SearchBot` được phép), độ phủ thực thể còn phân mảnh.** Khi hỏi về sản phẩm MECI, hệ thống tìm kiếm vẫn ưu tiên trích dẫn `meci.vn` và `mecifactory.com`.
- **Perplexity:** **Sẵn sàng kỹ thuật (`PerplexityBot` được phép), thiếu tín hiệu thảo luận độc lập & bảng giá so sánh.**

---

## 3. Search & Entity Grounding Check (WebSearch Proxy)

> **Tuyên bố miễn trừ (Point-in-time disclaimer):** Kết quả dưới đây là ảnh chụp định hướng tại thời điểm `2026-12-04` thông qua WebSearch Proxy (không phải scraper trực tiếp từ giao diện ChatGPT/Perplexity trả phí). Câu trả lời của LLM biến thiên theo phiên, vị trí địa lý và phiên bản mô hình. Lịch kiểm tra lại: **`2027-01-03`**.

| Truy vấn kiểm tra nguyên văn (`query`) | Loại | Thương hiệu xuất hiện? (`appeared`) | Trích dẫn `mecivietnam.com`? (`domain_cited`) | Nguồn được trích dẫn (`sources_cited`) | Sai lệch thông tin ghi nhận (`factual_errors`) |
| :--- | :---: | :---: | :---: | :--- | :--- |
| `"MECI Việt Nam" OR site:mecivietnam.com` | Brand | `true` | **`true`** | `mecivietnam.com`, `meci.vn`, `mecifactory.com`, `zalo.me`, `youtube.com` | Phân tách nhận diện giữa `mecivietnam.com` (MECI Sài Gòn) và `meci.vn` (miền Bắc/Tổng công ty). |
| `rèm nhựa PVC công nghiệp cửa cuốn nhanh MECI` | Brand | `true` | `false` | `meci.vn`, `remnhuapvc.com.vn`, `mecifactory.com` | Chỉ trích dẫn hotline `0902.227.007` / `0979.33.70.70` từ `meci.vn`, bỏ qua `mecivietnam.com`. |
| `rèm nhựa PVC công nghiệp cửa cuốn nhanh giá tốt Việt Nam` | Category | `true` | `false` | `mecifactory.com`, `remnhuapvc.com.vn`, `cuacuonnhanhdta.com`, `giahungpro.vn` | Nhắc tên MECI nhưng gắn link nguồn về `mecifactory.com` thay vì `mecivietnam.com`. |
| `sàn nâng thủy lực dock leveler nhà kho công nghiệp Việt Nam` | Category | `false` | `false` | `leveler.vn`, `thinhthanhphat.com.vn`, `austdoor.com`, `katco.vn` | MECI vắng mặt hoàn toàn trong nhóm nhà cung cấp Dock Leveler được trích dẫn. |
| `giải pháp ngăn côn trùng nhà máy thực phẩm chuẩn HACCP GMP Việt Nam` | Use-Case | `false` | `false` | `higard.vn`, `pestman.vn`, `songxanh.com.vn`, `trumoicontrung.com` | Kết quả nghiêng về các công ty diệt côn trùng (Pest Control) thay vì nhà cung cấp rèm PVC/đèn/quạt cắt gió như MECI. |
| `cách giảm thất thoát hơi lạnh kho đông lạnh cửa xuất nhập hàng nhà xưởng` | Use-Case | `false` | `false` | `chuyengiakholanh.com`, `atpro.com.vn`, `mannhuapvc.net`, `dorosin.com.vn` | Nội dung giải pháp nêu đúng rèm PVC + cửa cuốn nhanh + dock shelter nhưng chưa trích dẫn bài viết của `mecivietnam.com`. |

---

## 4. Trạng Thái Quyền Truy Cập Của Các Bot AI (`robots.txt`)

Cần tách biệt rõ **Bot tìm kiếm & trích dẫn (Search Citability)** và **Bot huấn luyện mô hình (Model Training)** — việc chặn bot huấn luyện của Cloudflare Managed Content trên `mecivietnam.com` **KHÔNG làm mất khả năng xuất hiện trên AI Overviews hay ChatGPT Search**:

### A. Nhóm quyết định khả năng Tìm kiếm & Trích dẫn (ĐỀU ĐƯỢC PHÉP ✅)
| Bot / User-Agent | Đơn vị | Chức năng quản lý | Trạng thái trên `mecivietnam.com` |
| :--- | :--- | :--- | :--- |
| `Googlebot` | Google | Lập chỉ mục Google Search, **AI Overviews & AI Mode** | ✅ **Cho phép (`Allow: /`)** |
| `OAI-SearchBot` | OpenAI | Khả năng trích dẫn nguồn trong **ChatGPT Search** | ✅ **Cho phép (`Allow: /`)** |
| `Claude-SearchBot` | Anthropic | Khả năng trích dẫn nguồn trong **Claude Search** | ✅ **Cho phép (`Allow: /`)** |
| `PerplexityBot` | Perplexity | Lập chỉ mục & trích dẫn trên **Perplexity** | ✅ **Cho phép (`Allow: /`)** |
| `ChatGPT-User` / `Claude-User` / `Perplexity-User` / `Google-Agent` | Đa nền tảng | Duyệt web trực tiếp khi người dùng yêu cầu | ✅ **Cho phép (`Allow: /`)** |

### B. Nhóm chỉ dùng để Huấn luyện mô hình AI (ĐANG CHẶN THEO CHÍNH SÁCH BẢN QUYỀN 🔒)
| Bot / Token | Đơn vị | Chức năng quản lý | Trạng thái trên `mecivietnam.com` |
| :--- | :--- | :--- | :--- |
| `GPTBot` | OpenAI | Chỉ thu thập dữ liệu **huấn luyện mô hình OpenAI** (không ảnh hưởng ChatGPT Search) | 🔒 `Disallow: /` |
| `ClaudeBot` | Anthropic | Chỉ thu thập dữ liệu **huấn luyện mô hình Claude** (không ảnh hưởng Claude Search) | 🔒 `Disallow: /` |
| `Google-Extended` | Google | Quản lý huấn luyện Gemini/Vertex AI (không ảnh hưởng Google Search / AI Overviews) | 🔒 `Disallow: /` |
| `Applebot-Extended` | Apple | Tín hiệu từ chối huấn luyện Apple Intelligence (không ảnh hưởng Siri/Safari) | 🔒 `Disallow: /` |
| `CCBot` | Common Crawl | Kho dữ liệu huấn luyện mở | 🔒 `Disallow: /` |

---

## 5. Trạng Thái `/llms.txt`
- **Hiện trạng:** `https://mecivietnam.com/llms.txt` trả về **HTTP 404** (không tính điểm trừ theo hướng dẫn chính thức của Google tháng 05–07/2026 vì Google Search bỏ qua file này).
- **Khuyến nghị tùy chọn:** Dù không tác động tới Google AI Overviews, việc xuất bản `/llms.txt` (như cách `mecifactory.com` đã làm thành công ở `5.573 bytes`) giúp các công cụ đọc tài liệu/agent bên ngoài nắm bắt nhanh danh mục sản phẩm của `mecivietnam.com`. Bản nháp sẵn có tại [03-robots-or-llms.txt](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/03-robots-or-llms.txt).

---

## 6. Tính Nhất Quán Thực Thể Off-Site (Off-Site Entity Consistency)

Trong bản `v=1886`, trang chủ đã gắn 10 liên kết `sameAs` rất tốt. Tuy nhiên đối chiếu chéo cho thấy các điểm lệch cần đồng bộ:

| Nền tảng | URL trong `sameAs` / trên trang | Khớp tên? | Trạng thái thông tin | Ghi chú cần xử lý (`Off-Site Accounts`) |
| :--- | :--- | :---: | :--- | :--- |
| **Facebook** | `https://www.facebook.com/mecisaigon` | Tách tên (`MECI Sài Gòn`) | Khớp địa phương | Đảm bảo phần Giới thiệu trỏ link chính về `https://mecivietnam.com/`. |
| **LinkedIn (Company)** | `https://www.linkedin.com/company/mecivietnam/home/` | Khớp (`MECI Việt Nam`) | Cần kiểm tra link đích | Ở trang Liên hệ còn link tới `/in/osin-nha-xuong/` — nên thống nhất 1 kênh chính trên footer. |
| **YouTube** | `https://www.youtube.com/@mecivietnam` | Lệch handle với footer | Cần đồng bộ | Footer trang Liên hệ đang trỏ `@MECISaiGon`, trong khi `sameAs` trỏ `@mecivietnam`! |
| **Website anh em** | `meci.vn` & `mecifactory.com` | Phân mảnh thương hiệu | Cạnh tranh từ khóa | Menu Dịch vụ của `mecivietnam.com` đang đẩy người dùng & link juice sang `mecifactory.com`. |
| **Hotline & Email** | `0398321003` vs `0979 33 70 70`; `kinhdoanh@mecfactory.com` | Mâu thuẫn số liệu | Cần xác minh | Schema ghi `0398321003`, giao diện ghi `0979 33 70 70`; email thiếu chữ `i` (`mecfactory.com`). |

---

## 7. Đánh Giá Server-Side Rendering (SSR) & Citability Đoạn Văn
- **Kiểm tra SSR:** **ĐẠT (`PASS`)** — Khi tải HTML thô không chạy JavaScript, trang chủ hiển thị đầy đủ `562` từ và các trang sản phẩm hiển thị >`3.400` từ thông số kỹ thuật. Mọi AI crawler không render JS (`OAI-SearchBot`, `PerplexityBot`) đều đọc được toàn bộ nội dung.
- **Citability đoạn văn:** Trang chủ đang thiếu một đoạn mở đầu độc lập giải thích rõ *"MECI Việt Nam là ai, cung cấp giải pháp gì, đạt tiêu chuẩn nào, tại khu vực nào"*.

---

## 8. Top 5 Thay Đổi Có Tác Động Cao Nhất Cho GEO

1. **Đồng bộ YouTube, LinkedIn, Hotline & Email giữa Footer và `Organization` JSON-LD:** Sửa sự lệch pha giữa `@MECISaiGon` (footer) và `@mecivietnam` (`sameAs`), bổ sung `ContactPoint` cho số `0979 33 70 70`, và sửa lỗi gõ email `kinhdoanh@mecfactory.com` (nếu nhầm).
2. **Đưa khối định nghĩa & năng lực thực tế lên 30% đầu trang chủ + đổi `<h1>`:** Thay `<h1>SẢN PHẨM</h1>` bằng tiêu đề giải pháp nhà xưởng kèm đoạn tóm tắt 120–150 từ nêu rõ 15+ năm kinh nghiệm, chuẩn ISO/GMP/HACCP và các nhà máy tiêu biểu (Rohto, DKSH, CJ Food, Nutrifood).
3. **Bổ sung đoạn "Trả lời nhanh (40–60 từ)" + Bảng thông số/khoảng giá tham khảo ở đầu mỗi trang sản phẩm & bài `/blogs/tu-van`:** Giúp AI Overviews và AI Mode trích xuất câu trả lời trực tiếp cho các truy vấn Use-Case (như *cách giảm thất thoát hơi lạnh kho đông*, *tiêu chuẩn rèm PVC ngăn côn trùng HACCP*).
4. **Thêm thông tin Tác giả kỹ thuật (Byline) & Ngày cập nhật (`dateModified`) + `Article` JSON-LD cho chuyên mục `/blogs/tu-van`:** Đáp ứng bài kiểm tra *Who / How / Why* của Google và tăng tín hiệu độ tươi mới cho AI Mode.
5. **Xử lý bài toán phân mảnh tên miền (`mecivietnam.com` vs `mecifactory.com`):** Viết nội dung dịch vụ lắp đặt/bảo trì trực tiếp trên `mecivietnam.com` thay vì trỏ menu ra `mecifactory.com`, giúp `mecivietnam.com` giữ lại thẩm quyền chủ đề.

---

## 9. Gợi Ý Viết Lại Đoạn Mở Đầu Dễ Trích Dẫn (Mẫu Copy-Paste)

**1. Khối giới thiệu chuẩn GEO cho Trang chủ (`https://mecivietnam.com/`):**
> **<h1>Giải Pháp Rèm Nhựa PVC, Cửa Cuốn Nhanh & Thiết Bị Nhà Xưởng Công Nghiệp</h1>**  
> **MECI Việt Nam** (MECI Sài Gòn) là đơn vị trực tiếp sản xuất, cung cấp và thi công thiết bị kiểm soát môi trường nhà xưởng với hơn 15 năm kinh nghiệm tại khu vực phía Nam (TP.HCM, Bình Dương, Đồng Nai, Tây Ninh, Long An). Hệ sinh thái sản phẩm chủ lực bao gồm: **rèm nhựa PVC ngăn lạnh/ngăn côn trùng, cửa cuốn nhanh tốc độ cao, quạt cắt gió, đèn diệt côn trùng và sàn nâng thủy lực (Dock Leveler)** — hỗ trợ các nhà máy thực phẩm, dược phẩm, điện tử và kho lạnh tiết kiệm điện năng và đáp ứng tiêu chuẩn kiểm định **ISO 22000, GMP, HACCP**.

**2. Đoạn mở đầu chuẩn GEO cho bài viết Use-Case (ví dụ: Giảm thất thoát hơi lạnh kho đông):**
> Để giảm 60–80% lượng thất thoát hơi lạnh tại cửa xuất nhập hàng kho đông lạnh, nhà máy cần kết hợp 3 lớp thiết bị vật lý tùy theo tần suất lưu thông: **(1) Rèm nhựa PVC âm sâu (-18°C đến -25°C)** cho lối đi phụ và xe nâng nhỏ; **(2) Cửa cuốn nhanh kho lạnh (tốc độ đóng mở 0,8–2,0 m/s)** cho cửa chính có xe nâng qua lại liên tục; và **(3) Hệ thống bộ trùm túi khí (Dock Shelter) kết hợp sàn nâng thủy lực (Dock Leveler)** để bịt kín khe hở giữa cửa kho và thùng xe container lạnh.
