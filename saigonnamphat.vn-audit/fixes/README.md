# Ready-to-Paste Fix Kit — saigonnamphat.vn

Ngày tạo: 2026-12-02  
Thư mục chứa các file sửa lỗi sẵn sàng triển khai cho **https://saigonnamphat.vn/**.

## Danh sách file & vị trí triển khai

| File | Loại | Vị trí áp dụng | Mức độ | Trạng thái |
|---|---|---|---|---|
| `01-organization-schema.jsonld` | JSON-LD | Homepage `<head>` (qua Rank Math / WPCode, thay thế graph Organization/Place mặc định) | High | Cần xác nhận `TO CONFIRM` bên dưới |
| `02-product-schema-template.jsonld` | JSON-LD | Trang sản phẩm chủ lực (`/cua-cuon-nhanh-hsd01-nf/`, `/san-nang-thuy-luc/`, v.v.) | High | Cần xác nhận `TO CONFIRM` bên dưới |
| `03-robots-or-llms.txt` | TXT | Thư mục gốc web root (`/robots.txt` và `/llms.txt`) | Medium | Sẵn sàng (review mục optional) |
| `04-titles-and-descriptions.csv` | CSV | Rank Math SEO Meta Title & Description cho 12 URL trọng tâm | Critical/High | Cần review copy trước khi import |
| `05-copy-and-offsite.md` | Guide | Elementor Hero, CSS mobile, PHP JSON-LD fix, Sitemap & GBP/LinkedIn | Critical/High | Hướng dẫn triển khai từng bước |

## TO CONFIRM (Thông tin cần chủ doanh nghiệp / kỹ thuật xác nhận trước khi đưa vào Schema chính thức)

1. **TO CONFIRM — Địa chỉ hành chính chuẩn của Chi nhánh Hà Nội**: Trang `/lien-he/` hiện ghi hai phiên bản khác nhau (`Số 15 liền kề 11A khu Đô thị Mỗ Lao, Phường Mộ Lao, Quận Hà Đông` và `Số 15 liền kề 11A, Phường Đại Mỗ, Thành phố Hà Nội`). Cần chốt 1 địa chỉ chính xác theo giấy phép/địa giới hiện hành trước khi điền vào `01-organization-schema.jsonld` và Google Business Profile.
2. **TO CONFIRM — Số điện thoại riêng của Nhà máy KCN Tân Tạo, CN Hà Nội, CN Đà Nẵng**: Hiện trang chủ chỉ ghi chung hotline `0938 828 242` và `028 7306 2776`; nếu mỗi chi nhánh có số máy bàn/hotline riêng, cần bổ sung vào từng node `Place` / `LocalBusiness`.
3. **TO CONFIRM — Email chuẩn trong `Organization` schema**: Xác nhận dùng `Sales@saigonnamphat.vn` hay `marketing@saigonnamphat.vn` làm email đại diện chính.
4. **TO CONFIRM — Chính sách giá & bảo hành trong `Product` schema (`02-product-schema-template.jsonld`)**: Sản phẩm công nghiệp B2B thường báo giá theo kích thước công trình (không nên hardcode giá `76000000.00` như hiện tại trên `/dock-houses/`). Nếu có khoảng giá niêm yết hoặc SKU/MPN chuẩn cho từng model (`HSD01-NF`, `Navidock`, v.v.), hãy bổ sung `AggregateOffer` (`lowPrice`, `highPrice`) và `warranty` đã được xác thực thay vì giữ nguyên `Offer` không giá.
5. **TO CONFIRM — Chính sách training AI crawler trong `robots.txt`**: Hiện file giữ `GPTBot` / `ClaudeBot` ở trạng thái comment (`#`); xác nhận xem doanh nghiệp muốn **cho phép** hay **chặn** crawl huấn luyện mô hình AI (trong khi vẫn giữ mở cho `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` phục vụ AI Search).
6. **TO CONFIRM — Đường dẫn font `SVN-Gilroy.woff`**: Xác nhận file font thực tế nằm ở `/wp-content/uploads/2024/06/SVN-Gilroy.woff` hay đã đổi tên/xóa trên host.

## Lệnh kiểm tra sau khi triển khai

```powershell
# 1. Kiểm tra lại JSON-LD sau khi sửa trên các trang blog & sản phẩm
python scripts\runtime.py run parse_html.py --url https://saigonnamphat.vn/ --json
python scripts\runtime.py run parse_html.py --url https://saigonnamphat.vn/review-den-diet-con-trung-nao-tot-nhat/ --json

# 2. Kiểm tra lại robots.txt, llms.txt và khả năng truy cập AI
python scripts\runtime.py run agentic_check.py https://saigonnamphat.vn/ --json

# 3. Kiểm tra lại các trang đã sửa <h1>, <title>, <meta description> và canonical
python scripts\runtime.py run page_checks.py --url https://saigonnamphat.vn/ --json
python scripts\runtime.py run page_checks.py --url https://saigonnamphat.vn/cua-cuon-phuc-hoi-hsd02-nf/ --json
```
