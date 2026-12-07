/**
 * Cloudflare Worker phục vụ file https://mecivietnam.com/llms.txt trên nền Haravan
 * Hướng dẫn gắn trong 2 phút (Gói Free của Cloudflare):
 * 1. Vào Cloudflare Dashboard -> Workers & Pages -> Create Worker -> đặt tên `meci-llms-txt` -> Deploy.
 * 2. Bấm "Edit Code", dán toàn bộ nội dung file này đè vào `worker.js` rồi bấm "Deploy".
 * 3. Vào tên miền `mecivietnam.com` trên Cloudflare -> Workers Routes -> Add Route:
 *    - Route: `mecivietnam.com/llms.txt` (thêm 1 route nữa `www.mecivietnam.com/llms.txt` nếu muốn)
 *    - Worker: chọn `meci-llms-txt` -> Save.
 * -> Mọi trang khác của Haravan giữ nguyên 100%, riêng `/llms.txt` trả HTTP 200 text/plain chuẩn!
 */

const LLMS_TXT = `# MECI Việt Nam
> Đơn vị trực tiếp sản xuất, cung cấp và thi công giải pháp, thiết bị phụ trợ công nghiệp cho nhà máy, kho xưởng và cơ sở sản xuất tại Việt Nam: rèm nhựa PVC, rèm nhựa nam châm, cửa cuốn nhanh, cửa trượt trần, quạt cắt gió, sàn nâng thủy lực, thiết bị Loading Dock, đèn diệt côn trùng và giải pháp kiểm soát môi trường, ngăn bụi, ngăn lạnh, ngăn côn trùng.

- Tên thương hiệu: MECI Việt Nam (MECI Sài Gòn).
- Định vị thương hiệu: MECI – Ô-sin nhà xưởng.
- Website chính thức: https://mecivietnam.com/
- Tên doanh nghiệp: Công Ty Cổ Phần Công Nghiệp MECI Sài Gòn (hoạt động độc lập về pháp lý, tài chính và quản lý tại khu vực phía Nam).
- Mã số thuế: 0312569553.
- Địa chỉ trụ sở & xưởng: 1764/52 Đường Đỗ Mười (1767/42 Quốc lộ 1A cũ), Khu phố 1, Phường Tân Thới Hiệp, Quận 12, TP. Hồ Chí Minh.
- Hotline kinh doanh: 0979 337 070.
- Chăm sóc khách hàng: 0975 998 317.
- Khu vực phục vụ trọng điểm: TP.HCM, Bình Dương, Đồng Nai, Tây Ninh, Long An và Bà Rịa - Vũng Tàu.
- Lĩnh vực trọng tâm: Thiết bị kiểm soát cửa ra vào, giữ nhiệt, ngăn lạnh, ngăn bụi, ngăn côn trùng, kiểm soát luồng khí, phân chia không gian và hỗ trợ logistics nhà xưởng.
- Nhóm khách hàng chính: Nhà máy thực phẩm, thủy sản, dược phẩm, điện tử, phòng sạch, kho lạnh, trung tâm logistics và khu công nghiệp (tiêu chuẩn ISO 22000, GMP, HACCP).
- Năng lực triển khai: Tư vấn, khảo sát, thiết kế, sản xuất, gia công, cung cấp, lắp đặt, sửa chữa và bảo trì thiết bị phụ trợ nhà xưởng.

## Giới thiệu doanh nghiệp

- [Về MECI Việt Nam](https://mecivietnam.com/pages/trang-ve-chung-toi): Giới thiệu thương hiệu, lĩnh vực hoạt động, năng lực doanh nghiệp và quy trình làm việc của MECI Việt Nam.
- [Liên hệ MECI Việt Nam](https://mecivietnam.com/pages/lien-he): Thông tin liên hệ, hệ thống cơ sở, đăng ký tư vấn, báo giá và đặt lịch khảo sát nhà xưởng.

## Danh mục tổng hợp & Hệ nhựa PVC

- [Tất cả sản phẩm](https://mecivietnam.com/collections/all): Danh mục tổng hợp các dòng rèm nhựa PVC, cửa cuốn nhanh, cửa công nghiệp, quạt cắt gió, thiết bị kho vận và phụ kiện công nghiệp.
- [Hệ nhựa PVC](https://mecivietnam.com/collections/he-nhua-pvc): Tổng hợp các giải pháp phân vùng không gian, kiểm soát môi trường và che chắn khu vực sản xuất bằng vật liệu nhựa PVC cho nhà xưởng.
- [Rèm nhựa PVC công nghiệp](https://mecivietnam.com/collections/rem-nhua-pvc): Danh mục các dòng rèm nhựa PVC ngăn lạnh, ngăn bụi, ngăn côn trùng, chống tĩnh điện, ngăn tia lửa hàn và các hệ rèm chuyên dụng cho kho xưởng.
- [Rèm nhựa PVC ngăn lạnh](https://mecivietnam.com/products/rem-nhua-pvc-ngan-lanh): Màn nhựa hỗ trợ giữ nhiệt điều hòa, hạn chế thất thoát hơi lạnh và giảm tiêu hao điện năng tại kho mát, kho lạnh và khu vực sản xuất.
- [Rèm nhựa PVC ngăn bụi](https://mecivietnam.com/products/rem-nhua-pvc-ngan-bui): Rèm nhựa PVC mềm giúp hạn chế bụi bẩn, tạp chất từ bên ngoài xâm nhập vào khu vực làm việc mà vẫn duy trì khả năng quan sát và lưu thông.
- [Rèm nhựa PVC ngăn côn trùng](https://mecivietnam.com/products/rem-nhua-pvc-ngan-con-trung): Màn nhựa PVC màu vàng giúp hạn chế sự thu hút và xâm nhập của côn trùng, phù hợp với nhà máy thực phẩm, dược phẩm và khu vực chế biến.
- [Rèm nhựa nam châm](https://mecivietnam.com/products/rem-nhua-nam-cham): Rèm nhựa tích hợp dải nam châm tại mép sợi rèm, có khả năng tự khép lại sau khi người hoặc hàng hóa đi qua, hỗ trợ giữ nhiệt, ngăn bụi và ngăn côn trùng.
- [Rèm nhựa PVC hệ cố định](https://mecivietnam.com/products/rem-nhua-co-dinh): Hệ rèm gồm các sợi nhựa PVC được lắp cố định trên thanh treo, giúp hạn chế bụi bẩn, côn trùng và thất thoát hơi lạnh tại các lối đi nhà xưởng.
- [Rèm nhựa hệ lùa](https://mecivietnam.com/products/rem-nhua-he-lua): Hệ rèm nhựa PVC kết hợp ray trượt và phụ kiện treo, cho phép kéo rèm sang một bên khi cần mở rộng lối đi hoặc vận chuyển hàng hóa, thiết bị.
- [Rèm nhựa hệ xếp xoay](https://mecivietnam.com/products/rem-nhua-he-xep-xoay): Hệ rèm sử dụng phụ kiện xếp xoay chuyên dụng, cho phép xoay và thu gọn các sợi rèm, giúp tối ưu không gian và linh hoạt đóng mở tại lối đi nhà xưởng.
- [Rèm nhựa hệ kéo dạt](https://mecivietnam.com/products/rem-nhua-he-keo-dat): Hệ rèm sử dụng tấm nhựa PVC kết hợp hệ thống ray trượt, cho phép kéo gọn rèm sang một bên, phù hợp phân chia khu vực sản xuất, kho hàng và máy móc công nghiệp.
- [Rèm nhựa kéo xếp](https://mecivietnam.com/products/rem-nhua-keo-xep): Hệ rèm nhựa PVC có khả năng kéo xếp và thu gọn, giúp tiết kiệm diện tích và linh hoạt phân chia không gian nhà xưởng.
- [Rèm nhựa chống tĩnh điện](https://mecivietnam.com/products/rem-nhua-chong-tinh-dien): Rèm nhựa PVC chuyên dụng giúp hạn chế tích tụ điện tích và bụi bám do tĩnh điện, phù hợp với phòng sạch, nhà máy điện tử và khu vực sản xuất linh kiện.
- [Rèm nhựa ngăn tia lửa hàn](https://mecivietnam.com/products/rem-nhua-ngan-tia-lua-han): Rèm nhựa PVC chuyên dụng hỗ trợ che chắn tia sáng hồ quang và tia lửa phát sinh trong quá trình hàn, phù hợp với khu vực gia công cơ khí và nhà xưởng công nghiệp.
- [Vách ngăn nhựa PVC](https://mecivietnam.com/products/vach-ngan-nhua-pvc): Giải pháp vách ngăn bằng tấm nhựa PVC giúp phân chia khu vực sản xuất, quây máy móc, hạn chế bụi bẩn và kiểm soát môi trường giữa các phân khu nhà xưởng.
- [Cuộn nhựa PVC](https://mecivietnam.com/products/cuon-nhua-pvc): Vật tư cuộn nhựa PVC đa dạng độ dày, bản rộng và đặc tính sử dụng, phục vụ gia công, lắp đặt và thay thế rèm nhựa công nghiệp.

## Hệ thống cửa công nghiệp & Cửa cuốn nhanh

- [Cửa công nghiệp MECI](https://mecivietnam.com/collections/cua-cong-nghiep-meci-viet-nam): Danh mục các hệ thống cửa chuyên dụng cho nhà máy, kho bãi và cơ sở sản xuất, đáp ứng nhu cầu kiểm soát lối đi, cách nhiệt, che chắn và hỗ trợ vận hành công nghiệp.
- [Cửa cuốn nhanh PVC](https://mecivietnam.com/collections/cua-cuon-nhanh-pvc): Danh mục các dòng cửa cuốn tốc độ cao sử dụng màn nhựa PVC, giúp tối ưu luồng di chuyển của người, xe nâng và hàng hóa trong nhà xưởng.
- [Cửa cuốn nhanh tiêu chuẩn MECI](https://mecivietnam.com/products/cua-cuon-nhanh-tieu-chuan-meci): Cửa cuốn công nghiệp có tốc độ đóng mở nhanh, hỗ trợ kiểm soát môi trường, hạn chế thất thoát hơi lạnh, bụi bẩn và côn trùng tại các cửa thông phòng nhà xưởng.
- [Cửa cuốn nhanh tự phục hồi](https://mecivietnam.com/products/cua-cuon-nhanh-tu-phuc-hoi): Cửa cuốn tốc độ cao có khả năng tự đưa màn PVC trở lại ray dẫn hướng sau một số trường hợp va chạm, giúp hạn chế hư hỏng và giảm thời gian gián đoạn vận hành.
- [Cửa cuốn nhanh kho lạnh](https://mecivietnam.com/products/cua-cuon-nhanh-kho-lanh): Cửa cuốn tốc độ cao được thiết kế chuyên dụng cho môi trường kho lạnh, hỗ trợ hạn chế thất thoát hơi lạnh và kiểm soát trao đổi nhiệt giữa các khu vực.
- [Cửa cuốn nhanh dạng xếp](https://mecivietnam.com/products/cua-cuon-nhanh-dang-xep): Cửa công nghiệp sử dụng màn PVC kết hợp các thanh gia cường ngang, phù hợp với cửa khổ lớn và khu vực nhà xưởng chịu tác động của gió.
- [Cửa cuốn nhanh nan nhôm](https://mecivietnam.com/products/cua-cuon-nhanh-nan-nhom): Cửa cuốn tốc độ cao sử dụng nan hợp kim nhôm cứng cáp, đáp ứng nhu cầu kiểm soát lối ra vào, bảo vệ hàng hóa và tăng cường an ninh tại nhà máy, kho xưởng.
- [Cửa cuốn dạng lưới](https://mecivietnam.com/products/cua-cuon-dang-luoi): Cửa cuốn công nghiệp sử dụng màn lưới, giúp duy trì sự thông thoáng và lưu thông không khí tự nhiên, đồng thời hỗ trợ hạn chế côn trùng xâm nhập vào nhà xưởng.
- [Cửa trượt trần Panel](https://mecivietnam.com/products/cua-truot-tran-panel): Cửa công nghiệp cấu tạo từ các tấm panel cách nhiệt PU, vận hành theo hệ thống ray dẫn hướng lên trần nhà, phù hợp với kho hàng, nhà máy và khu vực xuất nhập hàng (Loading Dock).

## Thiết bị kho vận & Xuất nhập hàng (Loading Dock)

- [Thiết bị Loading Dock](https://mecivietnam.com/collections/thiet-bi-loading-dock): Danh mục giải pháp hỗ trợ xuất nhập hàng cho nhà máy, kho xưởng và trung tâm logistics, bao gồm sàn nâng thủy lực, bộ trùm túi khí, dock bạt che và đệm bạt che Dockseal.
- [Sàn nâng thủy lực](https://mecivietnam.com/products/san-nang-thuy-luc): Thiết bị Dock Leveler kết nối sàn kho với thùng xe tải hoặc container, hỗ trợ cân bằng chênh lệch độ cao, nâng cao hiệu quả và an toàn khi bốc xếp hàng hóa.
- [Bộ trùm túi khí](https://mecivietnam.com/products/bo-trum-tui-khi): Dock Shelter dạng túi khí bơm phồng ôm sát thùng xe, giúp hạn chế khe hở, thất thoát hơi lạnh, bụi bẩn và côn trùng tại khu vực xuất nhập hàng.
- [Dock bạt che](https://mecivietnam.com/products/dock-bat-che): Bộ trùm sử dụng hệ thống khung kết hợp bạt che linh hoạt, hỗ trợ hạn chế tác động của thời tiết, bụi bẩn và côn trùng trong quá trình xuất nhập hàng tại nhà xưởng.
- [Đệm bạt che Dockseal](https://mecivietnam.com/products/dem-bat-che-dockseal): Thiết bị sử dụng hệ đệm đàn hồi bọc bạt, ép sát thùng xe khi lùi vào dock, giúp hạn chế khe hở, thất thoát hơi lạnh, bụi bẩn, côn trùng và mưa tạt tại khu vực xuất nhập hàng nhà xưởng.

## Thiết bị kiểm soát môi trường & Côn trùng

- [Quạt cắt gió](https://mecivietnam.com/products/quat-cat-gio): Thiết bị tạo màn chắn không khí tại cửa ra vào, giúp hạn chế thất thoát hơi lạnh, trao đổi không khí, bụi bẩn và côn trùng xâm nhập vào nhà máy, kho xưởng.
- [Đèn diệt côn trùng](https://mecivietnam.com/collections/den-diet-con-trung): Danh mục các dòng đèn thu hút và xử lý côn trùng bay, hỗ trợ kiểm soát côn trùng tại nhà máy thực phẩm, dược phẩm, kho hàng và cơ sở sản xuất áp dụng HACCP, GMP, ISO 22000.
- [Đèn diệt côn trùng bằng điện](https://mecivietnam.com/products/den-diet-con-trung-bang-dien): Thiết bị sử dụng ánh sáng UV để thu hút côn trùng bay và tiêu diệt bằng lưới điện, phù hợp với các khu vực kho bãi, hành lang và vị trí cách biệt với thực phẩm không được che chắn.
- [Đèn diệt côn trùng bằng keo dính](https://mecivietnam.com/products/den-diet-con-trung-bang-keo-dinh): Thiết bị sử dụng ánh sáng UV kết hợp tấm keo dính để thu hút và giữ lại côn trùng, giúp hạn chế nguy cơ phát tán xác côn trùng, phù hợp với các khu vực sản xuất và chế biến yêu cầu kiểm soát vệ sinh.

## Tin tức & Kiến thức công nghiệp

- [Tư vấn kỹ thuật](https://mecivietnam.com/blogs/tu-van): Tổng hợp kiến thức chuyên môn, hướng dẫn lựa chọn, sử dụng, lắp đặt, sửa chữa và bảo trì rèm nhựa PVC, cửa công nghiệp, quạt cắt gió, đèn diệt côn trùng và thiết bị Loading Dock.
- [Dự án tiêu biểu](https://mecivietnam.com/blogs/du-an-tieu-bieu): Hồ sơ công trình thực tế tại các nhà máy thực phẩm, dược phẩm, điện tử và kho vận.
- [Tin tức MECI Việt Nam](https://mecivietnam.com/blogs/tin-tuc): Cập nhật tin tức doanh nghiệp, thông tin ngành công nghiệp, xu hướng sản xuất và các giải pháp thiết bị phụ trợ nhà xưởng.

## Mạng xã hội & Kênh truyền thông chính thức

- [Facebook MECI Sài Gòn](https://www.facebook.com/mecisaigon): Cập nhật sản phẩm, dự án thực tế, hoạt động doanh nghiệp và giải pháp phụ trợ nhà xưởng.
- [YouTube MECI Sài Gòn](https://www.youtube.com/@MECISaiGon): Chia sẻ video giới thiệu sản phẩm, hướng dẫn kỹ thuật, thi công và bảo trì thiết bị công nghiệp.
- [TikTok MECI Sài Gòn](https://www.tiktok.com/@mecisaigon.official): Chia sẻ video ngắn về sản phẩm, kiến thức kỹ thuật và giải pháp nhà xưởng.
- [LinkedIn MECI Việt Nam](https://www.linkedin.com/company/mecivietnam/): Kết nối doanh nghiệp, đối tác và khách hàng trong lĩnh vực công nghiệp.
- [X - Twitter MECI Việt Nam](https://x.com/mecivietnam): Cập nhật thông tin sản phẩm, dịch vụ và kiến thức công nghiệp.
- [Pinterest MECI](https://www.pinterest.com/meciviet): Tổng hợp hình ảnh sản phẩm, công trình thực tế và giải pháp phụ trợ nhà xưởng.

## Optional

- [Truyền thông MECI](https://mecivietnam.com/blogs/truyen-thong): Chuyên mục truyền thông thương hiệu.
- [Sự kiện MECI](https://mecivietnam.com/blogs/su-kien): Chuyên mục sự kiện doanh nghiệp.
- [Google Sites MECI](https://sites.google.com/view/meci-vietnam/): Trang giới thiệu thương hiệu, sản phẩm và giải pháp công nghiệp.
- [Blogspot MECI](https://mecivietnam.blogspot.com/): Chia sẻ bài viết tư vấn, kiến thức sản phẩm và giải pháp nhà xưởng.
- [Weebly MECI](https://mecivietnam.weebly.com/): Trang chia sẻ thông tin sản phẩm và thiết bị phụ trợ công nghiệp.
- [HeyLink MECI Việt Nam](https://heylink.me/mecivietnam/): Trang tổng hợp các liên kết và hồ sơ trực tuyến của MECI Việt Nam.
- [Beacons MECI Việt Nam](https://beacons.ai/mecivietnam): Trang tổng hợp thông tin thương hiệu, website và các kênh truyền thông của MECI Việt Nam.
`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/llms.txt") {
      return new Response(LLMS_TXT, {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          "X-Robots-Tag": "noindex",
        },
      });
    }
    return fetch(request);
  },
};
