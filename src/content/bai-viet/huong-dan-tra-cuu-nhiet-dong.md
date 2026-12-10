---
title: Hướng dẫn sử dụng Tra cứu tính chất nhiệt động
description: Cách tìm và dùng các công cụ trong sáu nhóm Lạnh công nghiệp, HVAC & Nước, Cách nhiệt & Kho lạnh, Điện, Kho vận, Tra cứu chung; lưu dự án và xuất dữ liệu.
loai: huong-dan
congCu: tra-cuu-nhiet-dong
ngayDang: 2026-12-10
---

[Tra cứu tính chất nhiệt động](/Toolkits/AppThermoEngine.html) (tên cũ AppThermoEngine) là bộ công cụ tra cứu nhanh cho kỹ sư lạnh, HVAC và cơ điện. Lưu ý đường dẫn đầy đủ là `/Toolkits/AppThermoEngine.html`; repo này không có trang mặc định.

## Tìm công cụ

Thanh bên chia sáu nhóm theo chuyên ngành:

| Nhóm | Công cụ |
|---|---|
| Lạnh công nghiệp | Tính chất môi chất, Đường ống môi chất, Dầu nạp máy nén MYCOM (mở sang ứng dụng MYCOM) |
| HVAC & Nước | Không khí ẩm, Tải lạnh theo lưu lượng, Cỡ ống nước – gió – khí |
| Cách nhiệt & Kho lạnh | Cách nhiệt ống, chống đọng sương, độ dày panel kho |
| Điện | Công suất và dòng điện, Sụt áp dây dẫn, Máng cáp |
| Kho vận | Xếp pallet, Tần suất robot AS/RS |
| Tra cứu chung | Đổi đơn vị, Standards Hub |

Bấm **Ctrl+K** (hoặc ô tìm kiếm) để gõ tên công cụ hay tên nhóm. Trên điện thoại, menu nằm ở thanh dưới.

## Dùng các công cụ hay gặp

- **Tính chất môi chất:** chọn môi chất và nhiệt độ bão hòa. Với môi chất hỗn hợp (R404A, R407C, R449A…), nhiệt độ nhập là điểm sương; kết quả hiện thêm điểm sôi và độ trượt nhiệt. Xem bài [Môi chất hỗn hợp có trượt nhiệt](/bai-viet/moi-chat-hon-hop-truot-nhiet/).
- **Đường ống môi chất:** chọn loại đường (hút, đẩy, lỏng, hồi ướt hệ bơm), tải và nhiệt độ; ứng dụng đề xuất cỡ ống theo tổn thất quy ra độ giảm nhiệt độ bão hòa và kiểm vận tốc. Xem bài [Ống môi chất lạnh chọn theo tổn thất](/bai-viet/ong-moi-chat-chon-theo-ton-that/).
- **Cách nhiệt, chống đọng sương:** chọn loại vỏ bọc để lấy hệ số bề mặt phù hợp; với panel kho, nhập dòng nhiệt mục tiêu, ứng dụng lấy độ dày lớn hơn giữa hai tiêu chí. Xem bài [Độ dày panel kho lạnh](/bai-viet/do-day-panel-kho-lanh/).
- **Sụt áp dây dẫn:** chọn loại cách điện (PVC/XLPE) và loại tải (chiếu sáng/động lực) để so đúng giới hạn. Xem bài [Tính sụt áp phải lấy điện trở dây ở nhiệt độ làm việc](/bai-viet/sut-ap-dien-tro-nhiet-do-lam-viec/).

Mỗi kết quả ghi căn cứ tính toán ngay bên dưới. Kết quả ngoài phạm vi bảng bão hòa có cảnh báo riêng.

## Dự án và dữ liệu

- Tab **Dự án**: tạo dự án để lưu các lần tính theo công trình.
- **Xuất dữ liệu (.json)** và **Nhập dữ liệu (.json)** ở tab Dự án; khi nhập, ứng dụng hỏi Gộp hay Thay thế và xác nhận trước khi ghi.

## Lưu ý

Bảng bão hòa chỉ cho trạng thái bão hòa. Tính hơi quá nhiệt, lỏng quá lạnh hay chu trình đầy đủ vẫn cần phần mềm có phương trình trạng thái đầy đủ hoặc phần mềm của hãng thiết bị.
