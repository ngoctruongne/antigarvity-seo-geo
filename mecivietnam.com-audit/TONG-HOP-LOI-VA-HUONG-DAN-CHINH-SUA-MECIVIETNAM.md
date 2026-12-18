# Tổng Hợp Toàn Bộ Lỗi Cần Chỉnh Sửa & Hướng Dẫn Thực Thi — `mecivietnam.com`

**Ngày tổng hợp:** 18/12/2026 *(căn cứ dữ liệu kiểm toán thực tế Haravan `v=2056` + Google APIs PSI/CrUX/GSC/GA4 + Image Probe 9 trang + SXO + SOV)*  
**Điểm hiện tại:** SEO Health **`87 / 100`** · SXO **`68 / 100`** · CrUX Origin LCP **`3,83s`** · Agentic **`2/3`**  
**Mục tiêu sau khi sửa hết file này:** SEO Health **`93+ / 100`** · SXO **`85+ / 100`** · CrUX Origin LCP **`< 2,5s`** · Agentic **`3/3` ổn định 100%**

---

## Tóm Tắt Nhanh Theo Bộ Phận Phụ Trách

| Nhóm việc | Phụ trách | Số lỗi / đầu việc | Mức ưu tiên | Tác động chính |
|---|---|---:|---|---|
| **Phần 1: Sửa Code Theme Haravan (Liquid / HTML / JS)** | IT / Dev Haravan | 6 đầu việc | **Cao nhất** | Đẩy Agentic `3/3`, sửa `<h1>`, sạch 15 `alt` dính `<strong>`, đồng bộ email |
| **Phần 2: Dọn Ảnh Nặng & Hotlink `mecifactory.com`** | Nội dung + IT | 2 đầu việc | **Cao nhất** | Hạ dung lượng trang SP từ `5,5 MB` → `< 1 MB`, kéo CrUX LCP `3,83s` → `< 2,5s` |
| **Phần 3: Chuẩn Hóa H1 & Tối Ưu SXO/CTR Nội Dung** | SEO / Nội dung | 4 đầu việc | **Cao** | Sửa 25 trang `H1 > 1` + 13 trang `H1 == 0`, kéo `rèm nhựa pvc` vào Top 3 |
| **Phần 4: Cấu Hình Cloudflare (WAF + Cache + HSTS)** | Quản trị Hosting/DNS | 3 đầu việc | **Trung bình** | Mở khóa bot AI (`PerplexityBot`, `Claude`), hết timeout `/llms.txt`, đạt chuẩn HSTS |
| **Phần 5: Đồng Bộ Off-Site & Thu Hồi SOV Pháp Nhân** | Marketing / Admin | 3 đầu việc | **Trung bình** | Kéo truy vấn tên pháp nhân & chiếm Knowledge Panel đầu tiên của họ MECI |

---

## PHẦN 1: LỖI CODE THEME HARAVAN (ĐỘI IT / DEV — LÀM TRƯỚC TRONG 1–2 GIỜ)

### [1.1] Đổi `<title>` và `<h1>` Trang Chủ (Đang lệch ý định tìm kiếm B2B)
- **Hiện trạng lỗi:**
  - `<title>` trang chủ đang là: `MECI Việt Nam - Chúng tôi là "Ô Sin" nhà xưởng` *(khẩu hiệu nội bộ, không chứa từ khóa sản phẩm & khu vực miền Nam)*.
  - `<h1>` trang chủ đang là: `<h1>SẢN PHẨM</h1>` *(vô nghĩa về mặt SEO & SXO)*.
- **Cách sửa:**
  1. Trong Haravan Admin → **Website → Cấu hình chung** (hoặc `theme.liquid`), đổi `<title>` trang chủ thành:
     ```html
     <title>Rèm Nhựa PVC, Cửa Cuốn Nhanh & Thiết Bị Nhà Xưởng Miền Nam | MECI Sài Gòn</title>
     ```
  2. Trong template trang chủ (`index.liquid`), đổi `<h1>SẢN PHẨM</h1>` thành `<h2 class="section-title">SẢN PHẨM</h2>` và đặt **đúng 1 thẻ `<h1>`** ở khối đầu trang (dưới Hero Banner):
     ```html
     <h1 class="home-main-heading">Rèm Nhựa PVC, Cửa Cuốn Nhanh &amp; Giải Pháp Nhà Xưởng Công Nghiệp — MECI Sài Gòn</h1>
     ```

### [1.2] Xóa thẻ HTML rác `<strong>...</strong>` trong `alt` của 15 ảnh danh mục trang chủ
- **Hiện trạng lỗi:** `15` ảnh danh mục (`home_col_image_*.jpg`) đang xuất mã `alt="<strong>ĐÈN DIỆT CÔN TRÙNG</strong>"` do quên lọc HTML trong Liquid.
- **Cách sửa:** Tìm đoạn render `alt=` ở khối danh mục trang chủ, thêm bộ lọc `| strip_html | escape`:
  ```liquid
  alt="{{ settings[col_title] | strip_html | escape }}"
  ```

### [1.3] Sửa 4 ảnh Banner Mobile thiếu `alt` / `alt="/"` và lỗi Lazy-Loading ngược chiều (LCP)
- **Hiện trạng lỗi:**
  - `home_bbi2_desktop.png` (`111,2 KB`, Hero Desktop) đang bị gắn `loading="lazy"` *(sai — làm chậm LCP!)* và thiếu `fetchpriority="high"`.
  - `home_bbi_mobile_1.png` & `home_bbi_mobile_2.png` đang ghi `alt="/"`; `home_bbi_mobile_3.png` & `home_bbi_mobile_4.png` bị bỏ trống `alt=""`; cả 4 slide mobile đều tải eager (`lazy=none`) cùng lúc.
  - `home_count.png` ghi `alt="20 years experience"` (tiếng Anh) và `20` logo đối tác (`home_partner_img_*.png`) đều lặp chung `alt="20 năm kinh nghiệm"`.
- **Cách sửa:**
  - **Slide 1 (Desktop & Mobile — ảnh LCP):** Bỏ `loading="lazy"`, thêm `fetchpriority="high"` và `alt` mô tả tiếng Việt:
    ```html
    <img src="..." width="1200" height="450" fetchpriority="high" alt="Rèm nhựa PVC, cửa cuốn nhanh và giải pháp nhà xưởng MECI Sài Gòn">
    ```
  - **Slide 2, 3, 4 và toàn bộ ảnh dưới màn hình đầu:** Dùng `loading="lazy" decoding="async"` và điền `alt` mô tả rõ nội dung ảnh.
  - **Logo đối tác & dự án:** Đổi `alt` lặp `"20 năm kinh nghiệm"` thành tên từng đối tác; bổ sung `alt` cho `1` ảnh còn thiếu trên `/pages/ve-chung-toi`.

### [1.4] Khóa cứng lỗi Slick Slider `aria-hidden="true" tabindex="0"` & CLS nhẹ trên Mobile (Giữ Agentic `3/3`)
- **Hiện trạng lỗi:** Trên mobile, Slick Slider đôi khi gắn đồng thời `aria-hidden="true"` và `tabindex="0"` lên các slide ẩn `.home-bigbanner-item.slick-slide` (gây rớt `agent-accessibility-tree` trên Lighthouse `13.8.0`).
- **Cách sửa:** Thêm đoạn JS sau ngay sau phần khởi tạo `.home-bigbanner-items`:
  ```javascript
  function fixSlickHiddenTabindex($slider) {
    $slider.find('.slick-slide[aria-hidden="true"]').attr('tabindex', '-1').find('a, button').attr('tabindex', '-1');
    $slider.find('.slick-slide[aria-hidden="false"]').attr('tabindex', '0').find('a, button').removeAttr('tabindex');
  }
  $('.home-bigbanner-items').on('init afterChange', function () {
    fixSlickHiddenTabindex($(this));
  });
  ```

### [1.5] Thống nhất Email Footer khớp tuyệt đối với Schema JSON-LD
- **Hiện trạng lỗi:** Footer trang chủ hiện vẫn hiển thị `mailto:kinhdoanh@mecifactory.com` trong khi khối JSON-LD khai báo `kinhdoanh@mecivietnam.com`.
- **Cách sửa:** Trong `footer.liquid` / Theme Settings Haravan, đổi `mailto:kinhdoanh@mecifactory.com` và chữ hiển thị thành **`kinhdoanh@mecivietnam.com`**.

### [1.6] Bổ sung Schema `FAQPage` cho 3 danh mục thương mại chủ lực
- **Hiện trạng lỗi:** Đã có `@graph` `WebSite + Organization + LocalBusiness` rất tốt, nhưng 3 danh mục tiền mặt (`/collections/rem-nhua-pvc`, `/collections/den-diet-con-trung`, `/products/quat-cat-gio`) chưa có `FAQPage` để tăng tỷ lệ hiển thị và trích dẫn AI.
- **Cách sửa:** Chèn 4–5 câu hỏi kỹ thuật thực tế (dải nhiệt độ kho lạnh, độ dày `1.5–3.0mm`, xuất VAT & CO-CQ, thời gian khảo sát lắp đặt 24–48h tại TP.HCM/Bình Dương/Đồng Nai) kèm JSON-LD `FAQPage` khớp nội dung hiển thị.

---

## PHẦN 2: DỌN ẢNH NẶNG & CẮT HOTLINK `mecifactory.com` (ƯU TIÊN #1 CHO TỐC ĐỘ CRUX)

> **Tại sao cực kỳ quan trọng?** Trang chủ chỉ nặng `520 KB` (Desktop `97/100`), nhưng các trang Danh mục & Sản phẩm lại nặng tới **`3,5 – 5,55 MB`/trang** — kéo CrUX Origin LCP toàn site lên **`3,83s`** (trong khi đối thủ `saigonnamphat.vn` chỉ `1,02s`)!

### [2.1] Nén ngay 2 tệp banner sidebar PNG nặng `824,1 KB` (Lặp lại trên hàng trăm trang!)
| Tệp ảnh trên Theme Haravan | Dung lượng hiện tại | Vị trí xuất hiện | Mục tiêu sau nén |
|---|---:|---|---:|
| `main_psb.png` | **`824,1 KB`** (PNG) | Sidebar **mọi trang Sản phẩm** | Nén WebP/JPG **`< 60 KB`** *(giảm 93%)* |
| `article_banner_thumb_img.png` | **`824,1 KB`** (PNG) | Sidebar **mọi bài Blog** *(hiển thị chỉ `200×400`)* | Resize `400×800` & nén **`< 50 KB`** *(giảm 95%)* |

### [2.2] Thay toàn bộ `15` ảnh nặng đang bị HOTLINK từ `mecifactory.com` (Server đích có TTFB `3,39s`!)
Do copy mô tả từ WordPress `mecifactory.com` sang Haravan, ảnh không đi qua CDN WebP của Haravan (`cdn.hstatic.net`) và gây rò rỉ tín hiệu thực thể sang `mecifactory.com`. Tải về, nén `< 100 KB` và **upload thẳng lên Haravan Files** cho các trang sau:
1. **`/collections/den-diet-con-trung`** *(đang nặng `5,39 MB`, `24` ảnh thiếu `w/h`, `34` ảnh không lazy)*:
   - `Den-diet-con-trung-MECI-2.png` (**`925,2 KB`**), `Den-diet-con-trung-MECI-4.png` (**`875,9 KB`**), `Den-diet-con-trung-MECI-1.png` (**`603,9 KB`**), `Den-diet-con-trung-MECI-3.png` (**`598,4 KB`**), `Den-diet-con-trung-MECI-7.png` (**`374,3 KB`**), `Den-diet-con-trung-MECI-6.png` (**`333,1 KB`**).
2. **`/products/quat-cat-gio`** *(đang nặng `5,55 MB`, nhiều ảnh bị nhúng lặp ×2 lần)*:
   - `Nguyen-ly-hoat-dong-quat-cat-gio-MECI-2.png` (**`386,5 KB` ×2**), `Nguyen-ly-hoat-dong-quat-cat-gio-MECI.png` (**`276,8 KB` ×2**), `Quat-cat-gio-MECI-23.webp` (`195,3 KB` ×2).
3. **`/collections/rem-nhua-pvc`** *(đang nặng `1,83 MB`)*:
   - `Ky-thuat-MECI-2.png` (**`405,6 KB`**).
4. **`/products/cua-truot-tran-panel`** *(đang nặng `3,52 MB`, `27` ảnh JPEG gốc)*:
   - `cua-truot-tran-panel-meci-3.jpg` (`152,1 KB` ×2) và các ảnh JPEG khác đang trỏ `mecifactory.com`.
5. **`/products/den-diet-con-trung-bang-keo-dinh`** *(đang nặng `4,05 MB`, `39` ảnh không lazy)*.

---

## PHẦN 3: CHUẨN HÓA CẤU TRÚC `<h1>` & NÂNG ĐIỂM SXO (`68` → `85+`)

### [3.1] Bổ sung thẻ `<h1>` cho đúng `13` trang đang có `h1_count == 0`
*(Đa số do template bài viết dự án trên Haravan không bọc tiêu đề bài bằng `<h1>` — Dev sửa 1 lần ở template `article.liquid` là xong toàn bộ bài dự án!)*
1. `/blogs/blog-new/dich-vu`
2. `/blogs/du-an-tieu-bieu`
3. `/blogs/duoc-pham-thiet-bi-y-te/du-an-nanogen`
4. `/blogs/duoc-pham-thiet-bi-y-te/du-an-nha-may-rohto-mentholatum`
5. `/blogs/linh-kien-dien-tu/du-an-lap-dat-bo-giai-phap-ngan-con-trung-tai-nha-may-fc-viet-nam`
6. `/blogs/linh-kien-dien-tu/du-an-spartronics`
7. `/blogs/logistics/du-an-dksh`
8. `/blogs/luong-thuc-thuc-pham/du-an-cj-food`
9. `/blogs/luong-thuc-thuc-pham/du-an-nutrifood`
10. `/blogs/luong-thuc-thuc-pham/du-an-olam-group`
11. `/blogs/nhua-va-bao-bi/du-an-nha-may-thuan-loi`
12. `/blogs/nhua-va-bao-bi/du-an-ojitex`
13. `/pages/ve-chung-toi`

### [3.2] Hạ thẻ `<h1>` thừa xuống `<h2>`/`<h3>` trên `25` trang đang có `h1_count > 1`
- **Nặng nhất:** `/pages/giai-phap-nha-xuong` (**`40` thẻ `<h1>`** — hạ `39` thẻ phụ xuống `<h2>`/`<h3>`).
- **Tuyển dụng (`9` trang):** `/blogs/tuyen-dung/tuyen-dung-ky-thuat-binh-duong-dong-nai-tphcm` (`5` H1), cùng 8 bài tuyển dụng khác (`2` H1 mỗi bài: `ke-toan-tong-hop`, `ky-su-co-dien-tu-dong-hoa`, `ky-su-xay-dung`, `leader-content`, `nhan-vien-kinh-doanh-khao-sat-cong-trinh`, `sale-admin`, `tho-ho-xay-dung`, `thuc-tap-sinh`).
- **Tư vấn & Tin tức (`12` trang — `2` H1 mỗi bài):** `/blogs/tin-tuc/con-thieu-than-la-gi`, `/blogs/tin-tuc/5-buoc-xay-dung-nha-xuong-dat-chuan`, và 10 bài trong `/blogs/tu-van/` (`3-ly-do-nen-lap-dat-cua-truot-tran-cong-nghiep`, `bao-gia-cua-cuon-nhanh-pvc`, `bao-gia-den-diet-con-trung-cong-nghiep-meci-moi-nhat`, `cau-tao-rem-nhua-nam-cham-meci`, `cua-cuon-nha-xuong-va-cua-cuon-gia-dung`, `ly-do-nen-chon-cua-cuon-nhanh-pvc-viet-nam`, `meci-thi-cong-loading-bay`, `rem-nhua-tu-tinh-cong-dung-va-ung-dung`, `tuoi-tho-cua-den-diet-con-trung-keo-dai-bao-lau`, `vi-sao-can-bao-tri-dinh-ky-cua-cuon-nhanh-trong-moi-truong-nha-xuong`).
- **Danh mục (`3` trang — `2` H1 mỗi trang):** `/collections/cua-cong-nghiep-meci-viet-nam`, `/collections/san-pham-ngan-bui`, `/collections/san-pham-ngan-lanh`.

### [3.3] Nâng cấp SXO Trang Chủ (Khắc phục điểm SXO `68/100`)
- Thêm đoạn mở đầu **Answer-First (140–160 từ)** + **Ma trận 4 môi trường nhà xưởng** (Kho lạnh `-25°C`, Nhà máy thực phẩm HACCP/GMP, Xưởng cơ khí/hàn, Phòng sạch điện tử) ngay trên lưới sản phẩm.
- Thêm thanh **Cam kết B2B & Khung giá tham khảo 2026** (*Xưởng trực tiếp Q.12 TP.HCM · Xuất VAT & CO-CQ · Khảo sát miễn phí 24–48h Bình Dương, Đồng Nai, Long An*) + tách 2 nút CTA: **Nhận báo giá dự án B2B** & **Đặt cắt rèm theo kích thước**.

### [3.4] Khai thác Quick Win trên GSC (Đẩy lưu lượng có sẵn thành đơn hàng)
- Bài **`/blogs/tin-tuc/con-thieu-than-la-gi`** đang mang về **`6.000` hiển thị/28 ngày** (`~40%` toàn site) nhưng CTR chỉ `0,77%` → viết lại Title hấp dẫn hơn để đẩy CTR `> 2%` và chèn **hộp CTA nổi bật** dẫn thẳng về `/collections/den-diet-con-trung` (vị trí `8,4`) & `/products/den-diet-con-trung-bang-keo-dinh`.
- Tập trung tối ưu nội dung & internal link cho **`/collections/rem-nhua-pvc`** (đang leo đều `8,3 → 7,3`, `307` hiển thị) để bứt vào **Top 3**.

---

## PHẦN 4: CẤU HÌNH CLOUDFLARE (QUẢN TRỊ HOSTING / DNS — 30 PHÚT)

1. **Bật Cache Rule cho `/pages/llms-txt`:** Tạo Cache Rule (`Cache Everything`, Edge TTL `1 day`) cho URI Path `/pages/llms-txt` để loại bỏ hoàn toàn tình trạng PSI/AI bot bị timeout khi đọc `/llms.txt`.
2. **Mở khóa bot tìm kiếm AI trên WAF:** Vào **Cloudflare → Security → Events**, kiểm tra rule đang trả `HTTP 403` cho `PerplexityBot` và `HTTP 429` cho `Claude-SearchBot`/`Claude-User`, tạo ngoại lệ (Skip/Allow) cho các Verified AI Search Crawlers.
3. **Tăng cường Security Headers:**
   - Nâng **HSTS** từ `max-age=604800` (7 ngày) lên `max-age=31536000; includeSubDomains` (1 năm).
   - Bổ sung giới hạn `object-src 'none'; base-uri 'self'` trong **Content-Security-Policy (CSP)**.

---

## PHẦN 5: ĐỒNG BỘ OFF-SITE & TÁCH THỰC THỂ KHỎI CÁC "MECI" KHÁC

*(Chi tiết mẫu copy-paste xem tại [KE-HOACH-BOC-TACH-THUC-THE-MECI.md](file:///d:/New%20folder/claude%20SEO%20GEO/mecivietnam.com-audit/fixes/KE-HOACH-BOC-TACH-THUC-THE-MECI.md))*

1. **Đồng bộ 100% trường Website = `https://mecivietnam.com/`** kèm cặp mỏ neo **CTCP Công nghiệp MECI Sài Gòn — MST `0312569553` — Hotline `0979 337 070`** trên 3 ghim Google Maps miền Nam, Facebook `mecisaigon`, YouTube `@MECISaiGon` & `@mecivietnam`, LinkedIn, Zalo OA, YellowPages/TrangVang *(tránh AI trộn nhầm sang `meci.vn` `0105273501`, `CTCP MECI Việt Nam` Hà Nội `0105263905` hoặc `mecifactory.com`)*.
2. **Cập nhật Favicon có dấu hiệu phân biệt nhẹ** so với icon tròn đỏ của `meci.vn` và đề nghị quản trị `meci.vn` đổi 1 dòng link thông báo MECI Sài Gòn từ `mecifactory.com` → `https://mecivietnam.com/`.
3. **Chỉnh song song trên `mecifactory.com`** (đã gắn `parentOrganization` rất tốt, nhưng cần sửa ngay **lỗi cú pháp Schema `#2`**, đổi Title bỏ khẩu hiệu *"Ô Sin nhà xưởng"* trùng với `mecivietnam.com`, và tăng tốc server từ `TTFB 3,39s` xuống `< 0,8s`).

---

## Kiểm Chứng Sau Khi Sửa Xong (Verification Checklist)

Sau khi đội ngũ hoàn tất các mục trên, chỉ cần chạy lại 3 lệnh để nghiệm thu:
1. `/seo drift compare https://mecivietnam.com/` — xác nhận Title, H1, Schema mới hợp lệ và CWV tăng.
2. `/seo images https://mecivietnam.com/` — xác nhận `0` thẻ `<strong>` trong `alt`, `0` ảnh hotlink `mecifactory.com` và dung lượng trang sản phẩm `< 1 MB`.
3. `/seo audit mecivietnam.com` — xác nhận SEO Health vượt **`93+ / 100`** và Lighthouse Agentic khóa cứng **`3/3`**.
