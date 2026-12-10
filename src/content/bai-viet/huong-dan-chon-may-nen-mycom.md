---
title: Hướng dẫn sử dụng Chọn máy nén MYCOM
description: Chọn máy nén trục vít MYCOM (Mayekawa) theo môi chất, nhiệt độ ngưng tụ và bay hơi, đọc kết quả, dùng tab Sổ tay và Dầu nạp, rồi lập phiếu yêu cầu báo giá PDF, Word, CSV.
loai: huong-dan
congCu: chon-may-nen-mycom
ngayDang: 2026-12-10
---

[Chọn máy nén MYCOM](/MYCOMselect/) giúp chọn máy nén trục vít MYCOM (Mayekawa) theo điều kiện vận hành rồi lập phiếu yêu cầu báo giá. Dữ liệu gồm 10 series máy nén trục vít một cấp và hai cấp (N160VLD … N250VSD, 2016LSC, 2520LSC), môi chất NH₃ (R717). Ứng dụng có giao diện Việt – Anh, cài được lên điện thoại và chạy khi không có mạng.

## Bố cục

Các tab nằm ở thanh trên (máy tính) hoặc thanh dưới (điện thoại): **Tra cứu**, **Dầu nạp**, **Sổ tay**, **Báo cáo**. Menu ⋯ có chọn ngôn ngữ, giao diện sáng – tối và đường dẫn sang các công cụ khác.

## Chọn máy theo điều kiện làm việc

Tab **Tra cứu** đi theo thứ tự cố định, chọn bước trước mới mở bước sau:

1. **Môi chất.**
2. **Nhiệt độ ngưng tụ.**
3. **Nhiệt độ bay hơi.**
4. **Cách tra:** theo **Model** (đã biết model, xem thông số ở điều kiện vừa chọn) hoặc theo **Năng suất lạnh (kW)** (ứng dụng xếp các model có công suất gần nhất lên đầu để so sánh, bấm vào một model để xem chi tiết).

Ứng dụng chỉ tra đúng các mức nhiệt độ có trong catalogue, **không nội suy**. Nếu điều kiện thiết kế nằm giữa hai mức, xem cả hai mức kề nhau, hoặc dùng phần mềm chọn máy của hãng để có số chính xác.

## Đọc kết quả

Thẻ kết quả cho năng suất lạnh, công suất điện, nhiệt thải ra dàn ngưng (nếu catalogue có) và các thông số chính của model ở điều kiện đã chọn. Lưu ý điều kiện quá nhiệt hút và quá lạnh lỏng mà hãng dùng khi lập bảng: catalogue khác điều kiện thì công suất khác.

## Lập phiếu yêu cầu báo giá

1. Nhập số lượng rồi bấm **Thêm vào báo cáo**. Có thể thêm nhiều model và nhiều điều kiện khác nhau; số trên biểu tượng tab Báo cáo cho biết giỏ đang có bao nhiêu mục.
2. Sang tab **Báo cáo**: điền thông tin dự án và điều kiện thương mại (giao hàng, lắp đặt, bảo hành).
3. Xuất phiếu: **In / Lưu PDF**, Word hoặc CSV (mở bằng Excel). Phiếu hiện ngay trong ứng dụng, có nút **Quay lại ứng dụng**.

Các bước chung cho mọi ứng dụng chọn thiết bị xem bài [Lập phiếu yêu cầu báo giá thiết bị](/bai-viet/lap-phieu-yeu-cau-bao-gia-thiet-bi/). Máy đã có trong giỏ còn dùng được ở máy tính nhiệt thải của [Sổ tay hệ thống lạnh](/cong-cu/so-tay-he-thong-lanh/) để chọn dàn ngưng.

## Dầu nạp

- Thẻ kết quả có ô **Dầu nạp**: lượng dầu cho một bộ máy ở hai cấu hình, không có và có economizer. Nhập số lượng máy thì ô này cộng sẵn tổng.
- Tab **Dầu nạp** (thanh trên hoặc thanh dưới): chọn model, cấu hình economizer, số máy và phần trăm dự phòng hao hụt để có tổng số lít cần đặt mua; kèm bảng đủ 24 model, ghi cả mã đặt hàng MCN… và mã series chọn máy.

Xem thêm bài [Tra lượng dầu nạp máy nén MYCOM ngay khi chọn máy](/bai-viet/tra-dau-nap-may-nen-mycom/).

## Sổ tay

Tab **Sổ tay** (mở thẳng bằng `/MYCOMselect/index.html#so-tay`) tóm tắt tài liệu bảo dưỡng của hãng, lọc theo Trục vít / Piston / Chung, tìm được khi gõ không dấu:

- Đọc tên model trục vít; giới hạn vận hành trục vít, piston; điều kiện khởi động và dừng.
- Dầu bôi trơn (lịch thay, phân tích dầu), lọc, cân đồng trục, dây đai.
- Theo dõi vận hành hằng ngày kèm nguyên nhân bất thường; bảng bảo dưỡng định kỳ đến 48 tháng.
- **Máy tính mốc bảo trì:** nhập số giờ chạy để biết mốc vừa qua, mốc kế tiếp và số giờ còn lại của từng việc.
- Checklist chạy thử máy trục vít (đánh dấu lưu trên thiết bị); bộ điều khiển MyPro Touch.

## Sao lưu và chuyển máy

Ở tab Báo cáo có **Xuất dữ liệu** và **Nhập dữ liệu** (file `.json` gồm thiết bị đã chọn và thông tin dự án). File của ứng dụng này không nhập được vào ứng dụng hãng khác.

## Lưu ý

Số liệu trích từ catalogue của hãng, chỉ để chọn sơ bộ và hỏi giá. Đối chiếu catalogue gốc hoặc phần mềm chọn máy chính hãng, và lấy thông số cuối cùng theo xác nhận của hãng hoặc nhà phân phối.
