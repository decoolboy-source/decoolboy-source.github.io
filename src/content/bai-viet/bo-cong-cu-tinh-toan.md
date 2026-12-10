---
title: Bộ công cụ tính toán và tra cứu hiện có
description: Hai mươi ứng dụng web cho kỹ sư lạnh và HVAC – tính tải lạnh, thiết kế hệ NH₃, kiểm bền bình áp lực, chọn máy nén và thiết bị – dùng được trên điện thoại và khi không có mạng.
loai: gioi-thieu
ngayDang: 2026-11-15
ngayCapNhat: 2026-12-10
---

Trong công việc hằng ngày tôi cần tính nhanh ở công trường, trong buổi họp hoặc khi chưa mở được máy tính. Bảng tính quen thuộc không tiện dùng trên điện thoại, vì vậy tôi viết dần một bộ ứng dụng web cho những việc lặp lại nhiều nhất. Bài này điểm qua từng nhóm công cụ; mỗi công cụ có thêm một bài hướng dẫn sử dụng riêng trong mục [Bài viết](/bai-viet/).

## Điểm chung của các công cụ

- **Chạy ngay trên trình duyệt,** không cần cài phần mềm hay tạo tài khoản.
- **Cài được như ứng dụng** (PWA) trên điện thoại và máy tính.
- **Dùng được khi không có mạng** sau lần mở đầu tiên.
- **Dữ liệu ở lại trên thiết bị.** Thông tin dự án anh/chị nhập không gửi về máy chủ nào; muốn chuyển máy thì dùng chức năng xuất/nhập file `.json` của từng công cụ.
- **Giao diện thống nhất:** cùng màu, cùng phông chữ, tự chuyển sáng – tối theo thiết bị. Thứ tự tab chính là Dự án · Tính toán · Báo cáo; trên điện thoại các tab nằm ở thanh dưới.
- **Báo cáo mở ngay trong ứng dụng,** có nút Quay lại ứng dụng và In / Lưu PDF, không bật thêm cửa sổ mới.

## Tính toán, thiết kế

- [Tải lạnh kho lạnh](/cong-cu/tai-nhiet-kho-lanh/): tải lạnh kho theo từng thành phần, có thư viện hơn 230 sản phẩm thực phẩm, khí hậu 63 tỉnh thành, xuất báo cáo PDF và Excel.
- [Thiết kế hệ lạnh trung tâm NH₃](/cong-cu/thiet-ke-kho-lanh-nh3/): bốn trạm nối với nhau thành một quy trình – chu trình lạnh NH₃, chọn cỡ bình NH₃, kiểm bền bình áp lực, khái toán chi phí. Kết quả trạm trước tự chuyển sang trạm sau; mỗi trạm vẫn dùng độc lập được.
- [Tính bền & thể tích bình áp lực](/cong-cu/tinh-ben-binh-ap-luc/): chiều dày vỏ và đầu bình theo TCVN 8366 hoặc ASME VIII-1, thể tích theo mức lỏng, khối lượng và tôn cần mua.
- [Tải lạnh điều hòa phòng sạch, data center](/cong-cu/tai-nhiet-hvac/): tải nhiệt, lưu lượng gió, ống gió và chọn thiết bị cho phòng sạch, trung tâm dữ liệu, phòng điện.
- [Tra cứu tính chất nhiệt động](/cong-cu/tra-cuu-nhiet-dong/) (tên cũ AppThermoEngine): tính chất bão hòa của 16 môi chất, không khí ẩm, đường ống môi chất, cách nhiệt, sụt áp dây dẫn và vài công cụ kho vận.

## Chọn máy nén

Năm ứng dụng theo hãng: [MYCOM](/cong-cu/chon-may-nen-mycom/), [BITZER](/cong-cu/chon-may-nen-bitzer/), [GEA](/cong-cu/chon-may-nen-gea/), [Panasonic](/cong-cu/chon-may-nen-panasonic/), [Copeland](/cong-cu/chon-may-nen-copeland/). Cách dùng giống nhau: chọn môi chất, nhiệt độ ngưng tụ, nhiệt độ bay hơi, rồi tra theo model hoặc theo năng suất lạnh. Mỗi ứng dụng có thêm tab Sổ tay tóm tắt tài liệu vận hành, bảo dưỡng của hãng; ứng dụng MYCOM có thêm màn hình Dầu nạp.

## Thiết bị giải nhiệt, bay hơi, đá vảy, trao đổi nhiệt

- Dàn ngưng bay hơi, tháp giải nhiệt: [WXR](/cong-cu/thiet-bi-wxr/) (kèm chiller màng rơi), [Heng An](/cong-cu/thiet-bi-heng-an/), [OceanBlue](/cong-cu/thiet-bi-oceanblue/), [EVAPCO](/cong-cu/thiet-bi-evapco/), [BAC](/cong-cu/thiet-bi-bac/), [Liang Chi](/cong-cu/thiet-bi-liang-chi/).
- Máy đá vảy, silo, vận chuyển và cân đá: [Snowkey](/cong-cu/thiet-bi-snowkey/) (có cả dàn ngưng bay hơi), [GENEGLACE](/cong-cu/thiet-bi-geneglace/).
- Trao đổi nhiệt dạng tấm: [Thermowave](/cong-cu/thiet-bi-thermowave/).

Tất cả dùng chung một cách lập phiếu yêu cầu báo giá, xem bài [Lập phiếu yêu cầu báo giá thiết bị](/bai-viet/lap-phieu-yeu-cau-bao-gia-thiet-bi/).

## Sổ tay

[Sổ tay hệ thống lạnh](/cong-cu/so-tay-he-thong-lanh/) gom kiến thức đúng cho mọi hãng: nhiệt thải và cỡ dàn ngưng, nguyên nhân áp suất ngưng cao, nước dàn ngưng và xả đáy, hệ NH₃ lượng nạp thấp, trao đổi nhiệt tấm quanh máy nén. Nội dung riêng của từng hãng nằm ở tab Sổ tay của ứng dụng hãng đó.

## Cách cài lên điện thoại

1. Mở đường dẫn công cụ bằng Chrome (Android) hoặc Safari (iPhone).
2. Chọn **Thêm vào màn hình chính** hoặc **Cài đặt ứng dụng** trong trình đơn của trình duyệt.
3. Mở công cụ từ biểu tượng vừa tạo. Từ lần sau không cần mạng.

Khi có bản mới, đóng hẳn ứng dụng rồi mở lại để nhận cập nhật. Dữ liệu lưu theo từng trình duyệt trên từng thiết bị; trước khi xóa dữ liệu trình duyệt hoặc đổi máy, hãy xuất file sao lưu.

## Giới hạn cần biết

Các công cụ giúp tính sơ bộ và so sánh phương án nhanh. Chúng **không thay thế thiết kế có thẩm tra**. Trước khi dùng kết quả cho công trình thật, anh/chị cần kiểm tra lại số liệu đầu vào, hệ số và tiêu chuẩn áp dụng. Căn cứ tính toán của từng công cụ được ghi ngay trong công cụ đó; số liệu thiết bị trích từ catalogue, thông số cuối cùng phải theo xác nhận của hãng.

Danh sách đầy đủ và cập nhật nằm ở trang [Công cụ](/cong-cu/).
