# Báo Cáo Kiểm Toán SEO & GEO Toàn Diện — `mecifactory.com`

**Ngày kiểm toán:** 16/12/2026 *(kết hợp dữ liệu thật Google PSI v5, CrUX 25 tuần, Lighthouse `13.8.0` Agentic & **GA4 `properties/336521861`**)*  
**Tên miền:** `https://mecifactory.com/` (WordPress — Chuyên trang dịch vụ kỹ thuật trực thuộc **CTCP Công nghiệp MECI Sài Gòn**)  
**Điểm Sức Khỏe SEO:** **`63 / 100`** *(đo bằng dữ liệu thực tế CrUX & GA4; so với **`mecivietnam.com`: `87 / 100`** và **`saigonnamphat.vn`: `73 / 100`**)*

---

## 1. Kết Luận Điều Hành (Executive Verdict)

**Điểm sáng quan trọng:** Đội ngũ đã gắn thành công **`parentOrganization` trỏ về `mecivietnam.com`** kèm `MST 0312569553` trên Schema `#1`, và **`/llms.txt` đạt `PASS`** trên Lighthouse `13.8.0`!

**Tuy nhiên, dữ liệu thực tế từ CrUX 25 tuần, crawl và GA4 vừa bóc tách 5 vấn đề nghiêm trọng cần xử lý ngay trên `mecifactory.com`:**
1. **Hạ tầng Hosting & Tốc độ CrUX ở mức KÉM (`42/100` — CRITICAL):** Origin **TTFB lên tới `3,39s`**, **LCP `4,76s`**, **FCP `4,33s`**, **CLS `0,19`**, Mobile Field LCP tới **`7,24s`** (Mobile Perf `58/100`). Đây cũng là nguyên nhân khiến `23/40` trang crawl bị timeout ở ngưỡng 10s và làm chậm luôn `mecivietnam.com` ở những trang hotlink ảnh từ `mecifactory.com`!
2. **Lỗi cú pháp JSON-LD (`Schema #2: parse error`):** Khối JSON-LD thứ 2 trên trang chủ bị lỗi cú pháp JSON khiến Google/AI không đọc được.
3. **Trùng khẩu hiệu Title & `<h1>` với `mecivietnam.com`:** Title đang là `Chúng Tôi Là "Ô Sin" Nhà Xưởng - MECI Sài Gòn` và `<h1>` là `Chúng Tôi Là "Ô Sin" Nhà Xưởng` → tự ăn thịt từ khóa thương hiệu với trang chủ `mecivietnam.com`.
4. **Traffic GA4 (`747` phiên Organic / 28 ngày) bị loãng bởi bài blog lạc đề:** Các trang hút traffic hàng đầu trên GA4 lại là bài ngoài ngành (`/quan-he-san-xuat-va-luc-luong-san-xuat` `46` phiên, `/nhuoc-diem-cua-thu-dien-tu` `20` phiên), làm giảm mạnh độ uy tín chủ đề (Topical Authority) B2B.
5. **Lighthouse `13.8.0` Agentic đạt `2/4` (`50%`):** Rớt `agent-accessibility-tree` và `ard-schema` (`ai-catalog.json` chưa đúng chuẩn).

---

## 2. Bảng So Sánh 3 Website Hệ Sinh Thái & Đối Thủ (`16/12/2026`)

| Hạng mục | **`mecivietnam.com`** *(Web chính)* | **`saigonnamphat.vn`** *(Đối thủ)* | **`mecifactory.com`** *(Web vệ tinh)* |
|---|---:|---:|---:|
| **SEO Health Score** | **`87 / 100`** | `73 / 100` | **`63 / 100`** |
| **Technical SEO (22%)** | **`93`** | `90` | `58` *(23/40 timeout, 14 link lỗi, thiếu HSTS/CSP)* |
| **Content Quality (23%)** | **`90`** | `64` | `68` *(bài blog lạc đề đứng top GA4)* |
| **On-Page SEO (20%)** | **`83`** | `65` | `72` *(trùng khẩu hiệu "Ô Sin" với mecivietnam)* |
| **Schema (10%)** | **`86`** | `78` | `62` *(có `parentOrganization`, nhưng Schema #2 lỗi cú pháp)* |
| **Performance / CrUX (10%)** | `80` *(LCP `3,83s`, D `97`)* | **`96`** *(LCP `1,02s`, M `96`)* | **`42`** *(TTFB `3,39s`, LCP `4,76s`, Mobile Field `7,24s`!)* |
| **AI Search & Agentic (10%)** | **`84`** | `52` | `65` (`/llms.txt` PASS, `2/4`, rớt tree & ARD) |
| **Images (5%)** | **`89`** | `58` | `72` (`11,1%` thiếu `alt`, PNG gốc rất nặng) |
| **GA4 Organic (28 ngày)** | **`634` phiên / `2.064` PV** | *(Đối thủ)* | **`747` phiên / `1.265` PV** *(lẫn nhiều bài ngoài ngành)* |

---

## 3. Lộ Trình 5 Việc Sửa Ngay Cho `mecifactory.com`

1. **Sửa tốc độ server & bật bảo mật (Ưu tiên #1 — Critical):** Kích hoạt Cloudflare APO / LiteSpeed Cache, tối ưu DB WordPress & nén ảnh WebP để kéo TTFB từ `3,39s` → `< 0,8s`; bật HSTS & CSP trên Cloudflare.
2. **Sửa lỗi cú pháp JSON-LD ở khối Schema #2** và chỉnh đúng chuẩn (hoặc gỡ nếu chưa dùng) `/.well-known/ai-catalog.json` (`ard-schema`) + lỗi `agent-accessibility-tree`.
3. **Đổi Title & `<h1>` trang chủ:** Bỏ khẩu hiệu *"Ô Sin Nhà Xưởng"* trùng với `mecivietnam.com`, đổi sang định vị chuyên trang kỹ thuật: *"MECI Factory — Dịch Vụ Kỹ Thuật, Lắp Đặt & Bảo Trì Nhà Xưởng Miền Nam"*.
4. **Dọn bài viết lạc đề (Topical Hygiene):** Gắn `noindex` hoặc gỡ các bài ngoài ngành (triết học, thư điện tử...) và giữ lại 100% bài chuyên sâu về kỹ thuật, khảo sát, bảo trì nhà xưởng có link sản phẩm trỏ về `mecivietnam.com`.
5. **Sửa `14` liên kết nội bộ lỗi** và cấp thêm quyền GSC (`sc-domain:mecifactory.com`) cho Service Account nếu anh muốn theo dõi song song GSC cả 2 website!
