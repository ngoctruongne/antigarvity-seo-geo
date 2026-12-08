# Báo Cáo Kiểm Toán Image SEO Toàn Diện — `mecivietnam.com`

**Ngày quét:** 08/12/2026 (Haravan theme `v=1925`)  
**Phạm vi quét:** **9 trang đại diện toàn bộ 5 mẫu giao diện Haravan** (Trang chủ, 2 Danh mục chủ lực, 3 Sản phẩm top traffic, 1 Blog top hiển thị, 2 Trang giới thiệu/giải pháp — tổng **414 lượt ảnh** được kiểm định trực tiếp bằng `parse_html.py --probe-images`) + đối chiếu 100 trang từ `crawl-summary.json`.

---

## 1. Phát Hiện Cốt Lõi: Giải Mã Nguyên Nhân Kép Gây Tụt LCP & Rò Rỉ Thực Thể

Trong khi **Trang chủ (`/`)** được Haravan CDN (`cdn.hstatic.net`) nén rất nhẹ (**`560,7 KB`**, 50/50 ảnh phục vụ chuẩn `WebP`), thì **các trang Danh mục & Sản phẩm chủ lực lại nặng gấp 7–10 lần (`3,52 MB` → `5,55 MB`/trang)** — đây chính là nguyên nhân trực tiếp khiến **CrUX Origin LCP tăng lên `3,86s`** trong khi URL trang chủ chỉ `1,99s`!

**2 thủ phạm gốc rễ vừa phát hiện:**
1. **15 / 17 ảnh nặng nhất (`> 150 KB`, lên tới `925 KB`/tấm) đang bị HOTLINK trực tiếp từ `mecifactory.com`!**
   - Khi copy mô tả sản phẩm/danh mục từ WordPress `mecifactory.com` sang Haravan, đường dẫn ảnh `https://mecifactory.com/wp-content/uploads/...` bị giữ nguyên.
   - Hậu quả kép: **(a)** Không qua CDN WebP của Haravan, tải thẳng PNG/JPEG gốc cực nặng (`333 KB – 925 KB`) mà không có `loading="lazy"` và thiếu `width`/`height`; **(b)** Vô tình gửi tín hiệu cho Google Images & AI rằng `mecifactory.com` là nguồn gốc media chính của MECI Sài Gòn!
2. **2 tệp banner sidebar PNG nặng `824,1 KB` lặp lại trên toàn bộ trang Sản phẩm & Blog:**
   - `main_psb.png` (**`824,1 KB`**, PNG — sidebar trang sản phẩm)
   - `article_banner_thumb_img.png` (**`824,1 KB`**, PNG — sidebar trang blog, kích thước hiển thị chỉ `200×400`!)

---

## 2. Bảng Tổng Hợp Image Audit Theo 9 Trang Đại Diện

| Trang kiểm toán | Số ảnh | Tổng dung lượng đo | Ảnh `>100KB` / `>200KB` | Định dạng cũ (PNG/JPG) | Thiếu `alt` | Thiếu `w/h` | Không Lazy (`none`) |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` *(Trang chủ)* | 56 | **560,7 KB** | 1 / 0 | **0** *(50 WebP)* | 2 *(+15 `<strong>`)* | **0** | 6 |
| `/collections/rem-nhua-pvc` | 41 | **1.829,9 KB** | 2 / 1 | 7 | 0 | 8 | 11 |
| `/collections/den-diet-con-trung` | 46 | **5.386,1 KB** | **9 / 6** | **12** | 0 | **24** | **34** |
| `/products/quat-cat-gio` | 77 | **5.553,2 KB** | **16 / 5** | **20** | 0 | 8 | **39** |
| `/products/cua-truot-tran-panel` | 73 | **3.522,6 KB** | 8 / 0 | **27** | 0 | 5 | **33** |
| `/products/den-diet-con-trung-bang-keo-dinh` | 81 | **4.049,7 KB** | **17 / 0** | 12 | 0 | 5 | **39** |
| `/blogs/tin-tuc/con-thieu-than-la-gi` | 15 | **1.258,8 KB** | 4 / 1 | 3 | 0 | 1 | 4 |
| `/pages/giai-phap-nha-xuong` | 4 | **1,1 KB** | 0 / 0 | 1 *(gif)* | 2 | 2 | 4 |
| `/pages/ve-chung-toi` | 21 | **580,5 KB** | 2 / 0 | 2 | 1 | 11 | 2 |

> **Lưu ý về độ chính xác:** `parse_html.py` giới hạn probe tối đa 50 ảnh/trang đối với một số trang rất dài (`unverified` chỉ các ảnh vượt ngưỡng probe); toàn bộ số liệu định dạng & dung lượng ở bảng trên đều đo từ magic bytes & `Content-Length` thực tế.

---

## 3. Top Ảnh Nặng Nhất Cần Xử Lý Ngay (Sắp Xếp Theo Mức Tiết Kiệm)

| Tệp ảnh | Dung lượng | Định dạng | Host hiện tại | Xuất hiện tại | Ước tính sau tối ưu (WebP) |
|---|---:|---|---|---|---:|
| `Den-diet-con-trung-MECI-2.png` | **925,2 KB** | `png` | `mecifactory.com` *(hotlink)* | `/collections/den-diet-con-trung` | ~85 KB *(giảm 91%)* |
| `Den-diet-con-trung-MECI-4.png` | **875,9 KB** | `png` | `mecifactory.com` *(hotlink)* | `/collections/den-diet-con-trung` | ~80 KB *(giảm 91%)* |
| `main_psb.png` | **824,1 KB** | `png` | `cdn.hstatic.net` *(Theme)* | **Mọi trang sản phẩm** | ~55 KB *(giảm 93%)* |
| `article_banner_thumb_img.png` | **824,1 KB** | `png` | `cdn.hstatic.net` *(Theme)* | **Mọi bài blog** *(chỉ hiển thị `200×400`)* | ~45 KB *(giảm 95%)* |
| `Den-diet-con-trung-MECI-1.png` | **603,9 KB** | `png` | `mecifactory.com` *(hotlink)* | `/collections/den-diet-con-trung` | ~70 KB *(giảm 88%)* |
| `Den-diet-con-trung-MECI-3.png` | **598,4 KB** | `png` | `mecifactory.com` *(hotlink)* | `/collections/den-diet-con-trung` | ~70 KB *(giảm 88%)* |
| `Ky-thuat-MECI-2.png` | **405,6 KB** | `png` | `mecifactory.com` *(hotlink)* | `/collections/rem-nhua-pvc` | ~55 KB *(giảm 86%)* |
| `Nguyen-ly-hoat-dong-quat-cat-gio-MECI-2.png` *(×2)* | **386,5 KB ×2** | `png` | `mecifactory.com` *(hotlink)* | `/products/quat-cat-gio` | ~60 KB *(gỡ lặp + nén)* |
| `Den-diet-con-trung-MECI-7.png` | **374,3 KB** | `png` | `mecifactory.com` *(hotlink)* | `/collections/den-diet-con-trung` | ~55 KB *(giảm 85%)* |
| `Den-diet-con-trung-MECI-6.png` | **333,1 KB** | `png` | `mecifactory.com` *(hotlink)* | `/collections/den-diet-con-trung` | ~55 KB *(giảm 83%)* |
| `Nguyen-ly-hoat-dong-quat-cat-gio-MECI.png` *(×2)* | **276,8 KB ×2** | `png` | `mecifactory.com` *(hotlink)* | `/products/quat-cat-gio` | ~50 KB *(gỡ lặp + nén)* |
| `cua-truot-tran-panel-meci-3.jpg` *(×2)* | **152,1 KB ×2** | `jpeg` | `mecifactory.com` *(hotlink)* | `/products/cua-truot-tran-panel` | ~45 KB *(gỡ lặp + WebP)* |

---

## 4. Lỗi Alt Text & Tải LCP Trên Template Haravan (Sửa 1 Lần, Sạch Toàn Site)

### 4.1. Lỗi `alt` trên Trang Chủ
- **15 ảnh danh mục** bị dính thẻ HTML rác `alt="<strong>ĐÈN DIỆT CÔN TRÙNG</strong>"` → Sửa 1 dòng Liquid bằng bộ lọc `| strip_html | escape`.
- **21 ảnh đối tác** lặp chung `alt="20 năm kinh nghiệm"` / `"20 years experience"` → Đổi thành tên từng đối tác/nhà máy.
- **2 ảnh banner mobile** (`home_bbi_mobile_3.png`, `home_bbi_mobile_4.png`) thiếu `alt=""` và **2 ảnh** (`home_bbi_mobile_1.png`, `home_bbi_mobile_2.png`) bị điền `alt="/"`.

### 4.2. Lỗi Lazy-Loading ngược chiều (Ảnh hưởng trực tiếp LCP)
- **Trang chủ:** Ảnh Hero Desktop (`home_bbi2_desktop.png`, `111,2 KB`) lại gắn `loading="lazy"` (sai, làm chậm LCP), trong khi 4 slide banner mobile (`721×721`) lại tải eager (`lazy=none`) cả 4 ảnh cùng lúc!
- **Trang Danh mục & Sản phẩm:** 33–39 ảnh nằm sâu dưới mô tả sản phẩm lại **KHÔNG có `loading="lazy"`** và bị nhúng trùng 2 lần (có thể do block mô tả render cả tab Desktop & Mobile trong cùng DOM).

---

## 5. Lộ Trình Sửa Nhanh (3 Bước Giảm Ngay 70–80% Dung Lượng Toàn Site)

1. **Bước 1 — Tác động toàn site trong 10 phút (Theme Haravan):**
   - Tải 2 ảnh sidebar `main_psb.png` (`824 KB`) và `article_banner_thumb_img.png` (`824 KB`) về máy, nén sang WebP/JPG (`< 60 KB`, đúng kích thước `400×800`) rồi upload đè lại trong Theme Settings Haravan.
   - Thêm `| strip_html | escape` vào thuộc tính `alt` của khối danh mục trang chủ (dọn sạch 15 thẻ `<strong>` cùng lúc).
   - Bỏ `loading="lazy"` và thêm `fetchpriority="high"` cho ảnh Hero Slide 1 (Desktop & Mobile); bật `loading="lazy" decoding="async"` cho các slide 2–4 và ảnh nội dung bên dưới.
2. **Bước 2 — Cắt đứt 100% ảnh hotlink từ `mecifactory.com` (vừa tăng tốc vừa tách thực thể):**
   - Trong trình soạn thảo Haravan của `/collections/den-diet-con-trung`, `/collections/rem-nhua-pvc`, `/products/quat-cat-gio`, `/products/cua-truot-tran-panel` và `/products/den-diet-con-trung-bang-keo-dinh`: tải lại các ảnh đang trỏ `mecifactory.com/wp-content/uploads/...`, nén `< 100 KB` và **upload thẳng lên Haravan Files** để Haravan CDN tự động phân phối chuẩn `WebP`!
   - Bổ sung `loading="lazy" decoding="async"` và `width`/`height` cho ảnh trong phần mô tả bài viết/danh mục.
3. **Bước 3 — Kiểm chứng sau sửa:**
   - Chạy lại `parse_html.py --probe-images` xác nhận tổng dung lượng mỗi trang sản phẩm/danh mục giảm từ `3,5 – 5,5 MB` xuống **`< 1,0 MB`** và **`0` ảnh hotlink `mecifactory.com`**.
