# Bộ Tài Liệu Thực Thi Bóc Tách Thực Thể & Thu Hồi SOV — `mecivietnam.com`

**Cập nhật:** 07/12/2026 · **Pháp nhân mục tiêu:** Công ty Cổ phần Công nghiệp MECI Sài Gòn (`MST: 0312569553`)  
**Mục đích:** Cung cấp sẵn toàn bộ **mã Schema cho `mecifactory.com`**, **bảng phân vai nội dung giữa 2 web cùng nhà**, **mẫu Bio NAP chuẩn đồng bộ Off-Site** và **mẫu đề nghị cập nhật link với `meci.vn`** để đội IT & Marketing triển khai ngay.

---

## 1. Bản Đồ 5 Thực Thể "MECI" Tại Việt Nam & Nguyên Tắc Khóa Định Danh

| # | Thực thể / Website | Mã số thuế (MST) | Địa bàn | Quan hệ & Rủi ro |
|---|---|---|---|---|
| 1 | **`mecivietnam.com`** *(Mục tiêu)* | **`0312569553`** | TP.HCM & Miền Nam | Website thương mại & pháp nhân chủ lực (**CTCP Công nghiệp MECI Sài Gòn**) |
| 2 | **`mecifactory.com`** | **`0312569553`** | TP.HCM & Miền Nam | **Cùng pháp nhân** — đang bị Google/AI nhận nhầm làm web chính đại diện MST `0312569553` |
| 3 | **`meci.vn`** | `0105273501` | Hà Nội & Miền Bắc | **Độc lập hoàn toàn** (CTCP Công nghiệp M.E.C.I) — đang hút 6/8 nguồn trích dẫn `"MECI rèm nhựa"` |
| 4 | **CTCP MECI Việt Nam** | `0105263905` | Tây Hồ, Hà Nội | **Khác công ty** — trùng đúng tên `"MECI Việt Nam"`, rất dễ gây nhiễu AI nếu thiếu MST `0312569553` |
| 5 | **MECI Đà Nẵng / TNHH MECI VN** | `0401743813` *(đã đóng)* / `0318868510` | Đà Nẵng / TP.HCM | Pháp nhân cũ đã ngừng / pháp nhân khác — không cùng hệ thống |

> **Quy tắc bất biến:** Mọi vị trí quan trọng (Footer, trang Giới thiệu, Google Business Profile, MXH, bài PR, danh bạ) của `mecivietnam.com` phải luôn xuất hiện **bộ 4 mỏ neo đồng bộ**:
> - **Tên pháp nhân:** Công ty Cổ phần Công nghiệp MECI Sài Gòn *(Thương hiệu miền Nam: MECI Sài Gòn / MECI Việt Nam)*
> - **Mã số thuế:** `0312569553`
> - **Hotline:** `0979 337 070`
> - **Website chính thức:** `https://mecivietnam.com/`

---

## 2. Mã JSON-LD Dán Lên `mecifactory.com` (WordPress) Để Trả Quyền Đại Diện Về `mecivietnam.com`

Dán đoạn mã sau vào phần `<head>` của `mecifactory.com` (qua WPCode / Rank Math / Yoast Custom Schema) để khai báo rõ với Google và AI rằng `mecifactory.com` là **chuyên trang dịch vụ kỹ thuật trực thuộc `mecivietnam.com`**:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://mecifactory.com/#organization",
  "name": "MECI Factory — Trung tâm Dịch vụ Kỹ thuật Nhà xưởng Miền Nam",
  "url": "https://mecifactory.com/",
  "description": "Chuyên trang dịch vụ kỹ thuật, bảo trì và giải pháp nhà xưởng trực thuộc Công ty Cổ phần Công nghiệp MECI Sài Gòn (https://mecivietnam.com/).",
  "telephone": "+84-979-337-070",
  "parentOrganization": {
    "@type": "Organization",
    "@id": "https://mecivietnam.com/#organization",
    "name": "Công ty Cổ phần Công nghiệp MECI Sài Gòn",
    "alternateName": ["MECI Sài Gòn", "MECI Việt Nam"],
    "taxID": "0312569553",
    "url": "https://mecivietnam.com/"
  }
}
</script>
```

**Dòng văn bản đặt ở Footer của `mecifactory.com`:**
> *MECI Factory là chuyên trang giải pháp & dịch vụ kỹ thuật nhà xưởng trực thuộc **Công ty Cổ phần Công nghiệp MECI Sài Gòn (MST: 0312569553)** — Website sản phẩm chính thức: [https://mecivietnam.com/](https://mecivietnam.com/).*

**Lưu ý đồng bộ ngược trên `mecivietnam.com`:**
- Đổi email dưới Footer của `mecivietnam.com` từ `kinhdoanh@mecifactory.com` sang `kinhdoanh@mecivietnam.com` để khớp 100% với JSON-LD đã cài ở bản `v=1925`.

---

## 3. Ma Trận Phân Vai Nội Dung (Chống Tự Ăn Thịt Từ Khóa Giữa 2 Web Cùng Nhà)

| Tiêu chí | **`mecivietnam.com` (Web Chính — Thương Mại & Pháp Nhân)** | **`mecifactory.com` (Web Vệ Tinh — Kỹ Thuật & Bảo Trì)** |
|---|---|---|
| **Vai trò thực thể** | Thực thể đại diện chính thức của **CTCP CN MECI Sài Gòn (`0312569553`)** | Trung tâm dịch vụ kỹ thuật / giải pháp tổng thể nhà xưởng |
| **Nhóm từ khóa sở hữu** | Tên pháp nhân (`MECI Sài Gòn`, `0312569553`), thương hiệu (`MECI Việt Nam`), toàn bộ danh mục & báo giá sản phẩm (`rèm nhựa PVC`, `cửa cuốn nhanh`, `quạt cắt gió`, `đèn diệt côn trùng`, `dock leveler`) | Dịch vụ khảo sát, sửa chữa, bảo trì định kỳ cửa cuốn nhanh, tư vấn thiết kế phân khu nhà xưởng, giải pháp kiểm soát côn trùng tổng thể |
| **Liên kết nội bộ giữa 2 web** | **Không** trỏ link Menu chính hay từ khóa sản phẩm sang `mecifactory.com` | Các bài giải pháp/dịch vụ trên `mecifactory.com` đặt link tham chiếu sản phẩm về đúng danh mục trên `mecivietnam.com` |
| **Kênh Off-Site trỏ về** | **100%** Google Business Profile, Facebook, YouTube, LinkedIn, Zalo OA, YellowPages, TrangVang | Chỉ nhận referral chuyên biệt từ bài viết kỹ thuật hoặc chiến dịch landing page dịch vụ |

---

## 4. Mẫu Bio & Thông Tin NAP Chuẩn Để Đồng Bộ Hàng Loạt Off-Site

Sao chép nguyên văn mẫu dưới đây để cập nhật đồng nhất trên **Google Business Profile (3 cơ sở miền Nam)**, **Facebook (`mecisaigon`)**, **YouTube (`@MECISaiGon` & `@mecivietnam`)**, **LinkedIn (`/company/mecivietnam/`)**, **Zalo OA**, **YellowPages / TrangVang**:

- **Tên hiển thị đề xuất:** `MECI Sài Gòn — Rèm Nhựa PVC & Cửa Cuốn Nhanh (MECI Việt Nam)`
- **Website (Bắt buộc):** `https://mecivietnam.com/`
- **Hotline:** `0979 337 070`
- **Email:** `kinhdoanh@mecivietnam.com`
- **Địa chỉ hợp nhất (nối khớp ĐKKD cũ & tên đường mới):** `1764/52 Đường Đỗ Mười (1767/42 Quốc lộ 1A cũ), Khu phố 1, Phường Tân Thới Hiệp, Quận 12, TP. Hồ Chí Minh`
- **Mô tả chuẩn (Bio 280 ký tự):**
  > Công ty Cổ phần Công nghiệp MECI Sài Gòn (MST: 0312569553) — Đơn vị độc lập phụ trách sản xuất, cung cấp và lắp đặt rèm nhựa PVC, cửa cuốn nhanh, quạt cắt gió, đèn diệt côn trùng và thiết bị kho vận tại TP.HCM, Bình Dương, Đồng Nai & các tỉnh phía Nam. Website chính thức: https://mecivietnam.com/ | Hotline: 0979 337 070.

---

## 5. Mẫu Tin Nhắn Đề Nghị Cập Nhật 1 Dòng Link Trên `meci.vn` (Nếu Có Liên Hệ)

> *Chào anh/chị bộ phận quản trị website `meci.vn`,*  
> *Hiện tại trên bài thông báo phân tách đơn vị phía Nam của `meci.vn` đang ghi Website của Công ty Cổ phần Công nghiệp MECI Sài Gòn (Hotline `0979 33 70 70`) là `https://mecifactory.com/`. Bên em đã chuyển đổi website thương mại chính thức của MECI Sài Gòn sang **`https://mecivietnam.com/`**. Nhờ anh/chị hỗ trợ cập nhật lại đường dẫn này giúp hai đơn vị tách bạch thông tin chính xác cho khách hàng hai miền ạ. Em cảm ơn anh/chị!*

---

## 6. Tiêu Chí Nghiệm Thu Sau 30 Ngày (`06/01/2027`)

1. **Google Search Console (`sc-domain:mecivietnam.com`):** Truy vấn `"công ty cổ phần công nghiệp meci sài gòn"` tăng từ vị trí **`23,5`** vào **Top 1–3**.
2. **Google AI Grounding:** Tìm `"Công ty Cổ phần Công nghiệp MECI Sài Gòn" "0312569553"` trả về nguồn trích dẫn trực tiếp là **`mecivietnam.com`** thay vì `mecifactory.com`.
3. **Google Knowledge Graph API:** Kiểm tra xem Google đã cấp thực thể riêng (`MID`) cho `Công ty Cổ phần Công nghiệp MECI Sài Gòn` gắn với `https://mecivietnam.com/` hay chưa.
