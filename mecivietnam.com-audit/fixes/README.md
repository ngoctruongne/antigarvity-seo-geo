# Ready-to-Paste Fix Kit — `mecivietnam.com`

## Danh sách file triển khai
1. `01-organization-schema.jsonld` — Schema `Organization` + `LocalBusiness` gắn vào `<head>` trang chủ (`theme.liquid` trên Haravan).
2. `02-product-schema-template.jsonld` — Template `Product` + `BreadcrumbList` Liquid gắn vào `product.liquid` trên Haravan.
3. `03-robots-or-llms.txt` — Nội dung mẫu `/llms.txt` và hướng dẫn sửa lỗi 404 `sitemap.xml` / trùng lặp `robots.txt`.
4. `04-titles-and-descriptions.csv` — Bảng cập nhật Title & Meta Description cho trang chủ, các trang bị trùng mô tả `"MECI Việt Nam"`, và sản phẩm chủ lực.
5. `05-copy-and-offsite.md` — Nội dung Hero `<h1>` trang chủ, sửa 47 thẻ `<h1>` trên trang Giải pháp, sửa lỗi mobile UI và đồng bộ thực thể thương hiệu.

## TO CONFIRM (Thông tin cần xác minh trước khi điền vào Schema/Copy chính thức)
- **TO CONFIRM:** Địa chỉ chi tiết từng chi nhánh (TP.HCM, Bình Dương, Đồng Nai, Tây Ninh, Long An) tương ứng với 3 link Google Maps ở footer để bổ sung `PostalAddress` vào `LocalBusiness` JSON-LD.
- **TO CONFIRM:** Email `kinhdoanh@mecfactory.com` trên trang web có phải lỗi gõ nhầm của `kinhdoanh@mecifactory.com` hay không.
- **TO CONFIRM:** Mối quan hệ chính thức giữa `mecivietnam.com`, `meci.vn`, và `mecifactory.com` (để quyết định chiến lược canonical/entity `sameAs` và hợp nhất nội dung dịch vụ).
- **TO CONFIRM:** Giá bán B2B: Hiện `og:price:amount` đang là `"0"` VND. Nếu bán theo báo giá dự án (không niêm yết giá cố định), giữ nguyên việc không xuất `offers.price = 0` trong Product JSON-LD để tránh lỗi Merchant Listings trên Google Search Console.

## Lệnh kiểm tra sau khi triển khai
- Kiểm tra `sitemap.xml`: `curl -I https://mecivietnam.com/sitemap.xml` (phải trả về `HTTP 200` và `application/xml` hoặc `text/xml`).
- Kiểm tra Rich Results: dán URL trang chủ và URL sản phẩm vào [Google Rich Results Test](https://search.google.com/test/rich-results).
- Kiểm tra `www` redirect: `curl -I https://www.mecivietnam.com/` (phải trả về `301` về `https://mecivietnam.com/`).
