# Quy Tắc Vận Hành Claude SEO & GEO trên Antigravity (Windows & Việt Nam)

## 1. Ngôn Ngữ & Chuẩn Hóa Đầu Ra
- Luôn xuất toàn bộ báo cáo (`FULL-AUDIT-REPORT.md`, `ACTION-PLAN.md`, `GEO-ANALYSIS.md`, `COMPARISON-PAGE.md`, `fixes/*.md`, và phần mô tả trong `audit-data.json`) bằng **tiếng Việt tự nhiên, súc tích, đúng thuật ngữ chuyên ngành**.
- Giữ nguyên tên khóa JSON, enum kỹ thuật (`Critical`, `High`, `Medium`, `Low`, `Info`, `Codebase/CMS`, `Off-Site Accounts`, `Hosting/DNS`, `live_serp_paa`, `autocomplete_or_forum`, `inferred_question`), tên kiểu Schema.org và các nhãn nguồn đo lường theo quy định của `scripts/validate_audit_data.py`.

## 2. Chạy Runtime Trên Windows PowerShell
- Ưu tiên gọi các công cụ Python thông qua launcher đa nền tảng:
  - Windows CMD / PowerShell: `.\scripts\claude-seo.cmd run <script.py>` hoặc `powershell -ExecutionPolicy Bypass -File .\scripts\claude-seo.ps1 run <script.py>`
  - Unix / Git Bash: `./scripts/claude-seo run <script.py>`
- **Tránh lỗi mã hóa UTF-16 BOM của PowerShell 5.1:** Không dùng toán tử `>` trực tiếp trong Windows PowerShell 5.1 khi ghi file JSON. Hãy ưu tiên dùng cờ `--output <path>` của script hoặc ghi UTF-8 không BOM (`[System.IO.File]::WriteAllText(..., [System.Text.UTF8Encoding]::new($false))`).
- Luôn chạy kiểm tra cổng dữ liệu trước khi xuất báo cáo:
  `.\scripts\claude-seo.cmd run validate_audit_data.py <domain>-audit\audit-data.json --output-dir <domain>-audit --strict --json`

## 3. Cổng Trung Thực Dữ Liệu (Verified-Facts Gate)
- Tuyệt đối không bịa đặt lượng tìm kiếm (`search_volume`), độ khó (`difficulty_score`), thứ hạng số nguyên (`current_position`), giá tiền, đánh giá sao hay số liệu chưa kiểm chứng. Đặt `null` khi không có công cụ đo thực tế (GSC, DataForSEO, Ahrefs...) và ghi mọi thông tin chờ chủ doanh nghiệp xác nhận vào mục `TO CONFIRM` trong `fixes/README.md`.

## 4. Quy Trình Chuẩn Hóa Bắt Buộc Cho Mọi Lần Quét `/seo audit`
Mỗi khi chạy `/seo audit <url>` (cho website chính hoặc đối thủ), bắt buộc thực hiện đầy đủ 5 bước sau để báo cáo luôn kỹ càng, đồng nhất và có hình ảnh + bảng truy vấn đầy đủ:

1. **Chụp ảnh màn hình Desktop & Mobile mới nhất để nhúng vào HTML:**
   - Chạy `capture_screenshot.py <url> --viewport desktop` và `--viewport mobile`, sau đó đặt đúng tệp vào `{domain}-audit/screenshots/desktop.png` và `{domain}-audit/screenshots/mobile.png` (lưu ý `capture_screenshot.py --output` nhận thư mục, cần di chuyển tệp ảnh ra đúng tên `desktop.png` / `mobile.png`).
   - Khai báo `"artifacts": {"findings_dir": "findings/", "screenshots_dir": "screenshots/", "fixes_dir": "fixes/"}` trong `audit-data.json` để `google_report.py` tự động nhúng hình ảnh trực tiếp vào báo cáo HTML.
2. **Kéo đầy đủ toàn bộ bảng truy vấn GSC (không cắt 50 dòng & không lệch khóa JSON):**
   - Với website có quyền GSC, luôn chạy:
     - `gsc_query.py --domain <domain> --dimensions query --limit 1000 --json`
     - `gsc_query.py --domain <domain> --dimensions page --limit 500 --json`
     - `gsc_inspect.py <url> --domain <domain> --json`
   - **Bắt buộc giữ nguyên cấu trúc khóa gốc của `gsc_query.py`** khi đưa vào `audit-data.json["gsc"]`: gồm `totals` (`clicks`, `impressions`, `ctr`, `position`), `totals_complete`, `row_count`, `rows`, `quick_wins`, `pages`, `sitemaps`. Tuyệt đối không tự đổi tên thành `top_queries` hay `avg_ctr_pct` (gây lỗi hiển thị `0 unique search queries` và `Average CTR 0%` ở Mục 4.1).
3. **Thu thập đủ 5 lớp dữ liệu thực tế:**
   - **Crawl & On-Page:** `render_page.py`, `crawl_site.py --max-pages 300` (quét tối đa 300 trang để bao phủ 100% các site `<= 300` URL như `mecivietnam.com` mà vẫn đảm bảo tốc độ), `page_checks.py`, `content_quality.py`, `drift_compare.py` (nếu đã có baseline).
   - **Hình ảnh & Hotlink:** `parse_html.py <homepage.html> --url <url> --probe-images --json` (đo đúng `served_format` & `served_bytes`) + kiểm tra ảnh nặng (`> 200 KB`) và ảnh hotlink chéo domain (ví dụ ảnh trên `mecivietnam.com` trỏ sang `mecifactory.com`) ở các trang sản phẩm/danh mục chủ lực.
   - **Hạ tầng & Bảo mật:** `transport_check.py` (TLS, HSTS, CSP), `sitemap_discovery.py`.
   - **Hiệu năng & AI Agentic:** `pagespeed_check.py`, `crux_history.py` (25 tuần), `lighthouse_agentic.py`.
   - **Dữ liệu nội bộ (nếu có quyền):** `ga4_report.py` (organic + top-pages), `bing_webmaster.py traffic <url> --json` (kéo lượt click/hiển thị/từ khóa Bing sống) và tự động đọc `{domain}-audit/raw/bing-backlinks.csv` qua `bing_webmaster.py import-csv` nếu người dùng đã tải file CSV từ nút `Download all` trên Bing Webmaster Tools (không cần đăng ký Moz).
4. **Thang Chấm Điểm Nghiêm Ngặt & Định Lượng Bắt Buộc (Strict Rubric — Chống lệch điểm giữa các máy/phiên):**
   Mọi hạng mục bắt đầu từ `100`, trừ điểm cố định theo lỗi quan sát thực tế và tuân thủ **Trần cứng (Hard Cap)** sau để mọi phiên AI chấm ra điểm đồng nhất (`±1`) và không bao giờ bị "ảo điểm":
   - **Technical SEO (22%):** Link nội bộ 404 (`-3`/link, tối đa `-15`); redirect chain (`-3`/chuỗi); thiếu HSTS `>= 1 năm` hoặc `includeSubDomains` (`-4`); CSP thiếu `script-src`/`object-src`/`base-uri` (`-4`); WAF chặn bot AI hợp lệ (`-3`); crawl một phần chưa đủ 100% sitemap (`-2`); lỗi timeout server `> 10%` trang (`-20`, **Hard Cap `65`**).
   - **Content Quality (23%):** Tỷ lệ trang mỏng `< 300` từ (`-1` mỗi `1%`, tối đa `-25`); trùng Meta Description (`-3`/nhóm); lệch NAP/email giữa giao diện và Schema (`-4`); `> 30%` hiển thị GSC dồn vào 1 bài blog thông tin CTR `< 1%` (`-5`); trang chủ thiếu bảng thông số/khung giá chuẩn SXO B2B (`-5`); thiếu tín hiệu tác giả/`dateModified` trên trang tiền mặt (`-4`); có bài lạc đề đứng top GA4 (`-15`).
   - **On-Page SEO (20%):** Title/H1 trang chủ thiếu từ khóa sản phẩm (`-10`); thiếu địa danh mục tiêu ở Title (`-3`); mỗi trang `H1 == 0` (`-2`, tối đa `-12`); trang `H1 > 1` (`-5` nếu `1–9` trang, `-10` nếu `>= 10` trang); Lighthouse SEO `< 100` (`-4`); **Hard Cap:** nếu còn trang `H1 == 0` hoặc `>= 10` trang `H1 > 1` → **tối đa `82/100`**.
   - **Schema / Structured Data (10%):** Không có JSON-LD (`20/100`); có lỗi cú pháp JSON parse error (`-25`, **Hard Cap `65`**); thiếu `FAQPage` ở danh mục chủ lực (`-8`); thiếu `Product`/`Offer` chi tiết (`-8`); lệch email/NAP trong JSON-LD (`-4`). Tuyệt đối không chấm `100/100` khi còn bất kỳ khoảng trống nào trên.
   - **Performance / CWV (10% — Bắt buộc chấm theo CrUX thực tế nếu có):**
     - **Hard Cap:** CrUX Origin LCP `> 4,0s` (Poor) → **tối đa `55/100`**; Origin LCP `2,5s – 4,0s` (Needs Improvement) → **tối đa `75/100`**; Origin INP `> 200ms` → trừ `-10`; Origin TTFB `> 800ms` → trừ `-7`; Mobile Lab LCP `> 3,0s` → trừ `-3`; thưởng tối đa `+5` nếu CLS thật `<= 0,05` (`>95%` Tốt) và URL LCP `< 2,0s`.
   - **AI Search Readiness (10%):** Không có `/llms.txt` (`-25`, **Hard Cap `60`**); rớt `agent-accessibility-tree` (`-15`); Lighthouse Agentic chưa ổn định `3/3` (`-6`); WAF chặn/429 bot tìm kiếm AI (`PerplexityBot`/`Claude-SearchBot`, `-10`); thực thể Off-Site còn bị chia sẻ/nhầm lẫn với domain khác (`-10`).
   - **Images (5%):** Ảnh trang chủ thiếu `alt` hoặc dính thẻ HTML trong `alt` (`-2`/ảnh, tối đa `-15`); ảnh nặng `> 500 KB` lặp toàn site (`-5`/tệp); hotlink ảnh từ domain ngoài trên `>= 50%` trang sản phẩm (`-22`, **Hard Cap `70/100`**); thiếu `fetchpriority="high"`/`srcset` trang chủ (`-4`); thiếu `width/height` trang chủ (`-1`/ảnh, tối đa `-20`).
5. **Kiểm định & Xuất đủ bộ sản phẩm:**
   - Chạy `validate_audit_data.py` đạt `PASS` (`0` errors) trước khi xuất báo cáo.
   - Xuất đủ: `FULL-AUDIT-REPORT.md`, `SEO-Audit-Report-<domain>-full.html` (xác minh trong HTML có ảnh nhúng `data:image/png;base64,` và Mục 4.1 hiển thị đúng `row_count` + `Average CTR`), và file Excel `.xlsx` mới nhất.

## 5. Quy Tắc Git & Bảo Mật Tự Động Sau Mỗi Task
- **Tự động đẩy lên `myrepo/main` ngay sau khi hoàn thành mỗi task:** Không cần chờ người dùng nhắc lại. (Với file `.xlsx` mới nhất bị `.gitignore` bỏ qua, dùng `git add -f` để đồng bộ cho team tải trực tiếp trên GitHub).
- **Tuyệt đối không đẩy lên `origin`** (`AgriciDaniel/claude-seo`). Chỉ push vào remote cá nhân `myrepo` nhánh `main`.
- **Quét bảo mật bắt buộc trước mỗi lần commit:** Kiểm tra không có tệp bí mật (`google-api.json`, `service_account.json`, `backlinks-api.json`, `gen-lang-client*.json`, `.env`) và không có chuỗi khóa API Google, khóa riêng tư Service Account hay khóa Bing trong `git diff --cached`. Tất cả file cấu hình khóa chỉ lưu ngoài repo tại `~/.config/claude-seo/`.
