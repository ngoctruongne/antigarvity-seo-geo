# Kế Hoạch Hành Động SEO — `mecifactory.com`

## Tuần 1 (Quick Wins)
1. **Sửa lỗi Soft-404 (Ưu tiên Critical):** Cấu hình lại WordPress/plugin redirect để các URL không tồn tại trả về đúng mã **HTTP 404** thay vì `HTTP 200`.
2. **Sửa 26 link nội bộ thiếu dấu `/` cuối URL:** Tránh tạo 26 chuỗi redirect 301 nội bộ khi Googlebot crawl.
3. **Bật HSTS trên Cloudflare** và thêm `aria-label` cho 4 link trống trên trang chủ.

## Tuần 2–4
1. **Giảm độ sâu DOM Elementor** (từ 35 tầng xuống ≤32) và gộp CSS/JS trong `<head>` (từ 126 xuống ≤60).
2. **Sửa 3 trang có nhiều `<h1>`** và bổ sung `alt` cho 67 ảnh còn thiếu ở các trang con.
