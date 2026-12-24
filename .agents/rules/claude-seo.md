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
   - **Crawl & On-Page:** `render_page.py`, `crawl_site.py --max-pages 100`, `page_checks.py`, `content_quality.py`, `drift_compare.py` (nếu đã có baseline).
   - **Hình ảnh & Hotlink:** `parse_html.py <homepage.html> --url <url> --probe-images --json` (đo đúng `served_format` & `served_bytes`) + kiểm tra ảnh nặng (`> 200 KB`) và ảnh hotlink chéo domain (ví dụ ảnh trên `mecivietnam.com` trỏ sang `mecifactory.com`) ở các trang sản phẩm/danh mục chủ lực.
   - **Hạ tầng & Bảo mật:** `transport_check.py` (TLS, HSTS, CSP), `sitemap_discovery.py`.
   - **Hiệu năng & AI Agentic:** `pagespeed_check.py`, `crux_history.py` (25 tuần), `lighthouse_agentic.py`.
   - **Dữ liệu nội bộ (nếu có quyền):** `ga4_report.py` (organic + top-pages), `bing_webmaster.py`.
4. **Nguyên tắc chấm điểm trung thực (Không nới tay):**
   - Bắt buộc chấm **Performance (CWV)** dựa trên **cả CrUX thực tế 28 ngày/25 tuần** lẫn Lighthouse Lab (không chỉ lấy điểm Lab cao nhất).
   - Không chấm `100/100` Schema khi còn thiếu `FAQPage`/`Product Offer` hoặc lệch email/NAP; không chấm `95+` On-Page khi còn trang `H1 == 0` hoặc `H1 > 1`; trừ điểm `Images` sát thực tế nếu còn hotlink ảnh nặng ở các trang sản phẩm/danh mục.
5. **Kiểm định & Xuất đủ bộ sản phẩm:**
   - Chạy `validate_audit_data.py` đạt `PASS` (`0` errors) trước khi xuất báo cáo.
   - Xuất đủ: `FULL-AUDIT-REPORT.md`, `SEO-Audit-Report-<domain>-full.html` (xác minh trong HTML có ảnh nhúng `data:image/png;base64,` và Mục 4.1 hiển thị đúng `row_count` + `Average CTR`), và file Excel `.xlsx` mới nhất.

## 5. Quy Tắc Git & Bảo Mật Tự Động Sau Mỗi Task
- **Tự động đẩy lên `myrepo/main` ngay sau khi hoàn thành mỗi task:** Không cần chờ người dùng nhắc lại. (Với file `.xlsx` mới nhất bị `.gitignore` bỏ qua, dùng `git add -f` để đồng bộ cho team tải trực tiếp trên GitHub).
- **Tuyệt đối không đẩy lên `origin`** (`AgriciDaniel/claude-seo`). Chỉ push vào remote cá nhân `myrepo` nhánh `main`.
- **Quét bảo mật bắt buộc trước mỗi lần commit:** Kiểm tra không có tệp bí mật (`google-api.json`, `service_account.json`, `backlinks-api.json`, `gen-lang-client*.json`, `.env`) và không có chuỗi khóa API Google, khóa riêng tư Service Account hay khóa Bing trong `git diff --cached`. Tất cả file cấu hình khóa chỉ lưu ngoài repo tại `~/.config/claude-seo/`.
