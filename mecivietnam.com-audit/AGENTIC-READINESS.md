# Báo Cáo Đánh Giá Độ Sẵn Sàng Cho AI Agent (Agentic Readiness) — `mecivietnam.com`

**URL kiểm tra:** `https://mecivietnam.com/` (Haravan Theme `v=1892`)  
**Ngày kiểm tra:** `2026-12-07`  
**Cơ sở dữ liệu tiêu chuẩn:** Lighthouse `13.5.0` & Vendor Matrix xác minh ngày `2026-09-23`

---

## 1. Tóm Tắt Nhanh (Executive Summary)

- **Phân số Google Lighthouse Agentic Browsing (`X/N` — đo thật từ PSI v5, Lighthouse `13.6.0` ngày `2026-12-07`):**
  - **Mobile:** **`2/3`** (`llms-txt`: ✅ PASS, `cumulative-layout-shift`: ✅ PASS `0.011`, `agent-accessibility-tree`: ❌ FAIL).
  - **Desktop:** **`2/3`** (`llms-txt`: ✅ PASS, `cumulative-layout-shift`: ✅ PASS `0.008`, `agent-accessibility-tree`: ❌ FAIL).
  - **Nguyên nhân duy nhất làm trượt `3/3`:** Nút mũi tên Slick Slider `<button type="button" class="slick-prev slick-arrow">` trong `.home-bigbanner-items` thiếu văn bản truy cập (`Buttons must have discernible text`). Chỉ cần thêm `aria-label="Banner trước"` / `aria-label="Banner tiếp theo"` cho 2 nút này là lên **`3/3` tuyệt đối**!
- **Điểm Heuristic Cây Truy Cập Cho Agent (`agent_ux_check.py`):** **`80 / 100`** (`complete` — 654 nút trong Accessibility Tree, 63 nút tương tác, **0 nút tương tác vô danh**, nhưng bị trừ `-20` điểm do **7 ô `<input>` thiếu nhãn truy cập**).
- **Số lỗi P0 thất bại đo được (`agentic_check.py`):** **`0 / 3` P0 FAIL** (`server-rendered`, `robots-reachable`, `robots-ai-groups` đều `PASS`); toàn bộ nhóm P1 đạt **`3 PASS / 0 FAIL`** (bao gồm `/llms.txt` đạt `PASS`).
- **Rào cản lớn nhất với AI Agent hiện nay:** 7 ô nhập liệu (`<input>`) trong thanh tìm kiếm, form đăng ký nhận tin và form báo giá chỉ dùng `placeholder` mà **không có `<label>` hoặc `aria-label`**, khiến AI Agent (và quy tắc `label` trong mục P0 `agent-accessibility-tree` của Lighthouse) khó nhận diện chính xác trường cần điền.

---

## 2. Giải Thích Lighthouse Agentic Browsing (`X/N`) & Lộ Trình Đạt `3/3`

Theo đặc tả Lighthouse `13.5.0`, hạng mục **Agentic Browsing** hiển thị dưới dạng phân số **`X/N`** (tối đa `N = 6`, không quy đổi ra phần trăm; các mục `informative` hoặc `N/A` không tính vào mẫu số `N`).

Với hiện trạng của `mecivietnam.com` (chưa dùng WebMCP và chưa dùng `ai-catalog.json`, nhưng **đã có `/llms.txt` hợp lệ**), bộ đếm `N` chuẩn sẽ gồm **3 hạng mục (`N = 3`)**:

| Hạng mục Lighthouse (`agentic-browsing`) | Ưu tiên | Trạng thái ước tính từ dữ liệu đo trực tiếp | Ghi chú |
| :--- | :---: | :---: | :--- |
| **`llms-txt`** | P1 | **✅ PASS** (`12.959 bytes`, `0` lỗi) | Đã xác minh trực tiếp qua `agentic_check.py` (chuẩn Lighthouse `13.5.0`). |
| **`agent-accessibility-tree`** | **P0** | **⚠️ Nguy cơ FAIL** (7 `<input>` thiếu `label`) | Quy tắc axe `label` nằm trong 33 quy tắc bắt buộc của mục này — sửa 7 ô `<input>` bên dưới là đạt `PASS`. |
| **`cumulative-layout-shift` (CLS)** | **P0** | **⚠️ Cần đo lab** (35/56 ảnh thiếu `width/height`) | Cần bổ sung `width`/`height` cho ảnh trang chủ để bảo đảm `CLS <= 0.1` (điểm `>= 0.9`). |
| `webmcp-form-coverage` / `webmcp-schema-validity` | P2–P3 | *Tùy chọn (N/A)* | Chỉ tính thêm vào `N` nếu website chủ động đăng ký công cụ WebMCP. |
| `ard-schema` (`ai-catalog.json`) | P3 | *Tùy chọn (N/A)* | Chỉ tính thêm vào `N` nếu xuất bản `/.well-known/ai-catalog.json`. |

---

## 3. Các Phát Hiện Theo Mức Ưu Tiên (P0 → P1 → P2/P3)

### Nhóm P0 (Nền tảng bắt buộc — Xử lý trước)

1. **[P0 — `agent_ux_check.py` / `label`] 7 ô nhập liệu (`<input>`) thiếu nhãn truy cập (`aria-label` hoặc `<label>`):**
   - **Bằng chứng:** `inputs_without_label: 7`, `inputs_without_aria: 7` trên `https://mecivietnam.com/` (`score: 80/100`).
   - **7 dòng HTML chính xác cần thêm `aria-label` trong giao diện Haravan:**
     - Dòng `611` (Ô tìm kiếm Desktop): `<input type="text" name="q" placeholder="Tìm kiếm..." aria-label="Tìm kiếm sản phẩm MECI" autocomplete="off" required />`
     - Dòng `631` (Ô tìm kiếm Mobile): `<input type="text" id="mobile-nav-search-input" name="q" placeholder="Nhập từ khóa cần tìm..." aria-label="Tìm kiếm sản phẩm trên di động" autocomplete="off" required />`
     - Dòng `1568` (Form nhận bản tin): `<input type="email" name="contact[email]" placeholder="Nhập email..." aria-label="Địa chỉ email nhận bản tin">`
     - Dòng `1885` (Form báo giá — Họ tên): `<input style="color: #FFF;" type="text" name="entry.993142348" placeholder="Họ và tên (*)" aria-label="Họ và tên" required>`
     - Dòng `1886` (Form báo giá — SĐT): `<input style="color: #FFF;" pattern="[0-9]{10,12}" type="text" name="entry.1454906852" placeholder="Số điện thoại (*)" aria-label="Số điện thoại liên hệ" required>`
     - Dòng `1887` (Form báo giá — Địa chỉ): `<input style="color: #FFF;" type="text" name="entry.1228013867" placeholder="Địa chỉ" aria-label="Địa chỉ nhà xưởng hoặc công trình" required>`
     - Dòng `1888` (Form báo giá — Nội dung): `<input style="color: #FFF;" type="text" name="entry.96561430" placeholder="Nội dung" aria-label="Nội dung yêu cầu báo giá">`
   - **Mở khóa:** Nâng `agent_ux_check.py` từ `80/100` lên **`100/100`** và xử lý lỗi `label` của `agent-accessibility-tree`.

2. **[P0 — `waf-ua-matrix`] Cảnh báo phản hồi WAF của Cloudflare với User-Agent của Perplexity & Claude:**
   - **Bằng chứng thực nghiệm (`--ua-matrix` ngày `2026-12-07`):**
     - `browser`, `OAI-SearchBot`, `ChatGPT-User`, `Perplexity-User`: **`HTTP 200 OK`** (`184.074 bytes`, không bị chặn).
     - `GPTBot`, `ClaudeBot` (bot huấn luyện): **`HTTP 403`** (`challenged: true`, khớp chính sách không cho train).
     - `PerplexityBot`: **`HTTP 403`** (`challenged: true`, `25 bytes`).
     - `Claude-SearchBot`, `Claude-User`: **`HTTP 429`** (`challenged: true`, `533 bytes`).
   - **Lưu ý trung thực:** Bài test `--ua-matrix` gửi chuỗi User-Agent **không kèm chữ ký/IP xác thực (unverified traffic)** nên không phải bằng chứng tuyệt đối rằng bot thật bị chặn. Tuy nhiên anh nên mở **Cloudflare Dashboard -> Security -> Events (WAF Logs)** lọc theo `PerplexityBot`, `Claude-SearchBot`, `Claude-User` để chắc chắn Cloudflare Bot Fight Mode không chặn nhầm bot tìm kiếm đã xác thực!

3. **[P0 — `server-rendered`, `robots-reachable`, `robots-ai-groups`] Đều đạt `PASS` ✅:**
   - HTML render phía server đầy đủ (`566` từ không cần JS, `js_shell_marker: false`).
   - `robots.txt` trả `HTTP 200 OK` (`38` nhóm khai báo rõ ràng).

### Nhóm P1 (Lớp khám phá & chính sách)

- **`llms-txt` (`PASS` ✅):** `HTTP 200 OK`, `12.959 bytes`, chuẩn Lighthouse `13.5.0` (`0` lỗi, `0` cảnh báo). *(Ghi chú định dạng mức `info`: trả header `text/html` do chạy qua template Haravan — không ảnh hưởng kết quả `PASS`).*
- **`http-404` (`PASS` ✅):** URL không tồn tại trả đúng `HTTP 404` (`catch_all_200: false`).
- **`robots-user-agents` (`PASS` ✅):** Không chặn các user-triggered agent ở thư mục gốc.
- **`content-signal` (`WARN` ⚠️):** Dòng `Content-Signal: search=yes,ai-train=no,use=reference` hiện chỉ đặt trong nhóm `User-agent: *`. Theo RFC 9309, bot khớp tên nhóm riêng (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`) chỉ đọc nhóm của riêng nó. *(Tùy chọn cải thiện nếu muốn sạch cảnh báo: lặp lại dòng `Content-Signal` vào 5 nhóm trên nếu anh kiểm soát trực tiếp `robots.txt` ngoài khối Managed của Cloudflare).*
- **`markdown-delivery` (`INFO`):** Chưa hỗ trợ `Accept: text/markdown` hoặc `.md` (không bắt buộc; chưa có consumer agent nào được xác nhận yêu cầu bắt buộc).

### Nhóm P2 / P3 (Tùy chọn nâng cao — Không bắt buộc khi P0 chưa xong)

- **`webmcp-tools` / `webmcp-form-annotations` (`INFO`):** Trang chủ có 4 biểu mẫu (`2` form `/search`, `1` form `/account/contact`, `1` form báo giá Google Form) hiện chưa gắn WebMCP. Theo đánh giá hệ sinh thái (WebKit phản đối, Mozilla trung lập, chỉ ChatGPT desktop gọi mặc định), **chưa cần ưu tiên WebMCP trước khi hoàn tất P0**.
- **`/.well-known/*` (`api-catalog`, `oauth-*`, `agent-card.json`, `ucp`, `ai-catalog.json`):** Tất cả trả `404` (`N/A`) — hoàn toàn bình thường với website B2B Haravan không mở Public API.

---

## 4. Ma Trận Chính Sách Truy Cập AI (Tách Riêng 3 Mục Đích)

| Mục đích sử dụng của Agent | Đại diện User-Agent | Chính sách `robots.txt` | Phản hồi WAF (Unverified test) | Đánh giá |
| :--- | :--- | :---: | :---: | :--- |
| **1. Huấn luyện mô hình (Training)** | `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot` | `Disallow: /` (Cloudflare Managed) | `403` (Chặn) | Khớp mục tiêu bảo vệ dữ liệu huấn luyện (không ảnh hưởng Google Search). |
| **2. Tìm kiếm & Trích dẫn (Search)** | `Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` | `Allow: /` (Mở hoàn toàn) | `OAI-SearchBot`: `200`; `Claude-SearchBot`: `429`; `PerplexityBot`: `403` | Cần kiểm tra WAF Logs Cloudflare cho `PerplexityBot` và `Claude-SearchBot`. |
| **3. Agent duyệt theo lệnh người dùng (User-triggered)** | `ChatGPT-User`, `Claude-User`, `Perplexity-User`, `Google-Agent` | `Allow: /` (Mở hoàn toàn) | `ChatGPT-User` & `Perplexity-User`: `200`; `Claude-User`: `429` | Bảo vệ trang quản trị/nội bộ bằng đăng nhập (không dựa vào `robots.txt`). |

---

## 5. Trạng Thái Tiêu Chuẩn (Standards Status — Xác minh `2026-09-23`)

- **`llms.txt` (`llmstxt.org` v2):** *Đề xuất cộng đồng (Community proposal)* — Lighthouse kiểm tra hình thức; Google Search không sử dụng làm tín hiệu xếp hạng hay trích dẫn.
- **`Content-Signal`:** *Bản nháp IETF + Cloudflare CC0* — Tín hiệu bày tỏ mong muốn, không phải cơ chế cưỡng chế; Google xác nhận không hành động theo dòng này.
- **WebMCP (`document.modelContext` / `toolname`):** *Bản nháp đang thử nghiệm (Origin Trial Chrome M149–M156)* — Tùy chọn nâng cao, không phải nền tảng bắt buộc.
- **ARD (`ai-catalog.json`), A2A (`agent-card.json`), UCP (`/.well-known/ucp`):** *Đề xuất/bản nháp mới nổi* — Chỉ triển khai khi doanh nghiệp thực sự vận hành API/tác tử giao dịch tự động.

---

## 6. Khuyến Nghị Hành Động & Lệnh Xác Minh Lại

1. **[Ưu tiên P0 — Làm ngay, 5 phút]:** Thêm `aria-label` cho **7 thẻ `<input>`** đã liệt kê ở Mục 3 trên giao diện Haravan.
   - *Kiểm chứng lại:* Chạy `.\scripts\claude-seo.cmd run agent_ux_check.py https://mecivietnam.com/ --json` -> xác nhận `inputs_without_label == 0` và `score == 100`.
2. **[Ưu tiên P0 — 5 phút]:** Kiểm tra **Cloudflare Security -> Events** xem `PerplexityBot` (`403`) và `Claude-SearchBot`/`Claude-User` (`429`) có bị rule chặn nhầm với Verified Bot không; nếu có, tạo WAF Skip Rule cho `Verified Bot` thuộc nhóm Search/AI Search.
   - *Kiểm chứng lại:* Chạy `.\scripts\claude-seo.cmd run agentic_check.py https://mecivietnam.com/ --ua-matrix --json`.
3. **[Ưu tiên P0 — Trung hạn]:** Bổ sung thuộc tính `width` và `height` cho `35/56` ảnh trên trang chủ để giữ `CLS <= 0.1` trong Lighthouse.
   - *Kiểm chứng lại:* Cấu hình khóa API (`/seo google setup`) và chạy `.\scripts\claude-seo.cmd run lighthouse_agentic.py https://mecivietnam.com/ --strategy both --json` -> mục tiêu đạt **`3/3`**.
