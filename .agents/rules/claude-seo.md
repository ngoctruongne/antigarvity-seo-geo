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
