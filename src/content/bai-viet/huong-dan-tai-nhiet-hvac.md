---
title: Hướng dẫn sử dụng Tải lạnh điều hòa phòng sạch, data center
description: Tạo dự án, nhập phụ tải nhiệt cho phòng sạch, trung tâm dữ liệu hoặc phòng điện, tính lưu lượng gió, ống gió, chọn thiết bị và xuất báo cáo.
loai: huong-dan
congCu: tai-nhiet-hvac
ngayDang: 2026-12-10
---

[Tải lạnh điều hòa phòng sạch, data center](/ACHLCaculation/) (tên cũ MultiHVAC Calculator) phục vụ ba loại không gian có yêu cầu riêng: phòng sạch, trung tâm dữ liệu và phòng điện – tủ điện. Vì sao mỗi loại phải tính khác nhau, xem các bài [Lưu lượng gió phòng sạch](/bai-viet/luu-luong-gio-phong-sach/) và [Làm mát trung tâm dữ liệu theo dải nhiệt độ ASHRAE](/bai-viet/lam-mat-trung-tam-du-lieu/).

## Bố cục

| Tab | Dùng để |
|---|---|
| Dự án | Thông tin dự án, quản lý nhiều dự án |
| Phụ tải nhiệt | Nhập từng phòng, các nguồn nhiệt; tính tải, lưu lượng gió, bù áp và chọn thiết bị |
| Tính toán | Thiết kế ống gió: kích thước ống, vật liệu, cách nhiệt, tổn thất ma sát, kiểm đọng sương, độ ồn, cột áp quạt yêu cầu |
| Cơ sở dữ liệu | Bảng tham chiếu thiết bị điện, khí hậu, catalog AHU/FCU/PAU, loại phòng và nhóm áp suất; Export/Import |
| Báo cáo | Báo cáo PDF, Excel |

Trên điện thoại các tab nằm ở thanh dưới với nhãn ngắn (Phụ tải, Dữ liệu…). Menu ⋯ có Hướng dẫn, Hỗ trợ nhanh, Cài đặt, Giới thiệu và chọn ngôn ngữ.

## Các bước

1. **Tab Dự án:** điền tên dự án, địa chỉ, người thực hiện, ngày, phiên bản. Địa điểm quyết định số liệu khí hậu ngoài trời.
2. **Tab Phụ tải nhiệt:** chọn loại phòng (phòng sạch, data center, phòng điện), nhập kích thước, nhiệt độ – độ ẩm yêu cầu, người, chiếu sáng và thiết bị. Với phòng điện và data center, dùng bảng tải nhiệt thiết bị điện để không bỏ sót tủ, UPS, máy biến áp. Thêm dòng cho từng phòng. Tab này cho tải lạnh, lưu lượng gió (theo tải hoặc theo cấp sạch, lấy giá trị quyết định), lưu lượng bù áp qua khe cửa và gợi ý thiết bị (AHU, FCU, PAU…) từ catalog.
3. **Tab Tính toán (thiết kế ống gió):** mục **Import lưu lượng từ Tab Phụ tải nhiệt** lấy lưu lượng đã tính (hoặc nhập tay), rồi điền **bảng nhánh ống gió** để có kích thước ống, tổn thất ma sát, kiểm đọng sương mặt ống, độ ồn và cột áp quạt yêu cầu.
4. **Tab Báo cáo:** xem, in hoặc lưu PDF, xuất Excel.

Ô **Chẩn đoán** báo ĐẠT hoặc CẢNH BÁO cho từng phần. Ứng dụng tự lưu sau mỗi lần thay đổi.

## Sao lưu và chuyển máy

Vào tab **Cơ sở dữ liệu → Export / Import dữ liệu dự án**. File xuất không kèm API key của phần Hỗ trợ nhanh (nếu có cài).

## Lưu ý

- Danh mục loại phòng và nhóm áp suất là giá trị gợi ý; yêu cầu của dự án (cấp sạch, chênh áp, số lần trao đổi gió) phải lấy theo hồ sơ yêu cầu của chủ đầu tư và tiêu chuẩn áp dụng.
- Công thức lõi của ứng dụng có bộ kiểm thử tự động, nhưng kết quả vẫn chỉ là tính sơ bộ.
