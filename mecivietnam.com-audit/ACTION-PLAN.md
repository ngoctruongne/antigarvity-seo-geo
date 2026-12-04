# Kế Hoạch Hành Động SEO — `mecivietnam.com`

## A. Quick Wins (Ngày 1–7)

| Ưu tiên | Hạng mục | Bề mặt (Surface) | Công sức | Mở khóa / Phụ thuộc | Kiểm chứng (Verify / Falsify) | Chỉ số dẫn dắt (Leading Indicator) |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| **Critical** | Khôi phục `/sitemap.xml` (HTTP 200) & xóa dòng Sitemap lặp 3 lần trong `robots.txt` | Hosting/DNS | Low | Mở khóa Google/Bing index toàn bộ sản phẩm & blog | `curl -I https://mecivietnam.com/sitemap.xml` trả về `200` | Số lượng URL hợp lệ trong GSC Sitemaps |
| **Critical** | Triển khai `Organization` + `LocalBusiness` JSON-LD (trang chủ) & `Product` + `BreadcrumbList` JSON-LD (`product.liquid`) | Codebase/CMS | Low | Phụ thuộc xác nhận địa chỉ chi nhánh (`TO CONFIRM`) | Kiểm tra qua Google Rich Results Test (0 lỗi) | Xuất hiện Rich Snippets & Knowledge Graph |
| **High** | Chuyển hướng 301 `www.mecivietnam.com` → `https://mecivietnam.com/` | Hosting/DNS | Low | Tránh chia rẽ tín hiệu index giữa 2 host | `curl -I https://www.mecivietnam.com/` trả về `301` | Giảm URL trùng lặp `www` trên GSC |
| **High** | Thêm `<h1>` HTML + CTA vào Hero trang chủ; sửa **47 thẻ `<h1>`** trên `/pages/giai-phap-nha-xuong` | Codebase/CMS | Low | Cải thiện ngay tín hiệu từ khóa chính & UX trên desktop/mobile | `page_checks.py` báo `h1_count == 1` | Cải thiện CTR và thứ hạng từ khóa trang chủ |
| **High** | Thay thế meta description trùng `"MECI Việt Nam"` trên 14 trang blog/collection/about | Codebase/CMS | Low | Dùng file `fixes/04-titles-and-descriptions.csv` | `crawl_site.py` báo `duplicate_descriptions == []` | Tăng CTR tự nhiên trên SERP cho trang danh mục |

---

## B. Đầu Tư Chiến Lược (Tuần 2–8)

| Ưu tiên | Hạng mục | Bề mặt (Surface) | Công sức | Mở khóa / Phụ thuộc | Kiểm chứng (Verify / Falsify) | Chỉ số dẫn dắt (Leading Indicator) |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| **High** | Đưa các trang dịch vụ (sửa chữa, bảo trì cửa cuốn & nhà xưởng) về `mecivietnam.com` thay vì trỏ ra `mecifactory.com` | Codebase/CMS | Medium | Chấm dứt thất thoát link equity và chuẩn hóa thực thể | Link menu Dịch vụ trỏ nội bộ HTTP 200, >600 từ | Tăng traffic tìm kiếm cho nhóm từ khóa dịch vụ |
| **High** | Sửa lỗi nút nổi Zalo/Gọi điện che thẻ sản phẩm trên mobile (`390x844`) | Codebase/CMS | Low | Cải thiện trải nghiệm chuyển đổi trên di động | Chụp lại screenshot mobile xác nhận không bị đè | Tăng tỷ lệ click Zalo/Hotline từ mobile |
| **High** | Bổ sung `alt` text cho **1.256 ảnh thiếu alt** (ưu tiên 29 trang `/products/`) | Codebase/CMS | Medium | Tăng traffic từ Google Hình ảnh & đạt chuẩn Accessibility | Tỷ lệ thiếu alt trên sản phẩm giảm < 5% | Lượt hiển thị trên Google Image Search |
| **Medium** | Công bố `/llms.txt`, gắn `aria-label` cho 7 input và bỏ `unload` listener chặn bfcache | Codebase/CMS | Low | Sẵn sàng cho AI Agent & tăng tốc điều hướng back/forward | `agentic_check.py` & `preload_check.py` đạt >80 | `bfcache` pass & AI bot crawl `/llms.txt` |
| **Medium** | Xuất bản bảng giá tham khảo rèm nhựa PVC (theo mét/cuộn) & landing page khu vực (Bình Dương, Đồng Nai, Long An) | Codebase/CMS | Medium | Bắt nhóm từ khóa có ý định mua cao (BOFU) | Xuất hiện top 10 cho truy vấn `báo giá rèm nhựa pvc` | Lượt gửi form báo giá từ organic |
| **Medium** | Đồng bộ tên thương hiệu, hotline (`0979 33 70 70`), email (`mecfactory.com`?) trên Facebook, YouTube, LinkedIn, GBP | Off-Site Accounts | Medium | Giải quyết phân mảnh thực thể với `meci.vn` / `mecifactory.com` | Tỷ lệ trích dẫn `mecivietnam.com` tăng khi kiểm tra lại | AI Search trích dẫn đúng `mecivietnam.com` |

---

## C. Quy Trình Kiểm Tra Lại Sau 30 Ngày (30-Day Recheck Protocol)

- **Ngày kiểm tra lại:** `2026-12-31`
- **Kiểm tra kỹ thuật:**
  1. `https://mecivietnam.com/sitemap.xml` trả về `HTTP 200` và liệt kê đầy đủ sản phẩm/bài viết.
  2. `https://www.mecivietnam.com/` chuyển hướng `301` về `https://mecivietnam.com/`.
  3. Google Rich Results Test xác nhận hợp lệ `Organization`, `LocalBusiness`, `Product`, `BreadcrumbList`.
- **Kiểm tra AI Search Grounding (chạy lại 5 truy vấn):**
  1. `"MECI Việt Nam" OR site:mecivietnam.com`
  2. `rèm nhựa PVC công nghiệp cửa cuốn nhanh MECI`
  3. `rèm nhựa PVC công nghiệp cửa cuốn nhanh giá tốt Việt Nam`
  4. `quạt cắt gió công nghiệp đèn diệt côn trùng nhà xưởng Việt Nam`
  5. `sàn nâng thủy lực dock leveler nhà kho công nghiệp Việt Nam`
  - **Mục tiêu đạt:** `mecivietnam.com` được trích dẫn ít nhất **3/5 truy vấn** (tăng từ 1/5 hiện tại).
