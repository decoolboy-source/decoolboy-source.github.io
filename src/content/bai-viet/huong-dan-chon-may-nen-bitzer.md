---
title: Hướng dẫn sử dụng Chọn máy nén BITZER
description: Chọn cụm máy nén BITZER HyperPAC theo môi chất, nhiệt độ ngưng tụ và bay hơi, đọc kết quả, dùng tab Sổ tay, rồi lập phiếu yêu cầu báo giá PDF, Word, CSV.
loai: huong-dan
congCu: chon-may-nen-bitzer
ngayDang: 2026-12-10
---

[Chọn máy nén BITZER](/BITZERselect/) giúp chọn cụm máy nén BITZER HyperPAC theo điều kiện vận hành rồi lập phiếu yêu cầu báo giá. Dữ liệu gồm 87 model HyperPAC (HP402 … HP604), môi chất R134a và R404A. Ứng dụng có giao diện Việt – Anh, cài được lên điện thoại và chạy khi không có mạng.

## Bố cục

Các tab nằm ở thanh trên (máy tính) hoặc thanh dưới (điện thoại): **Tra cứu**, **Sổ tay**, **Báo cáo**. Menu ⋯ có chọn ngôn ngữ, giao diện sáng – tối và đường dẫn sang các công cụ khác.

## Chọn máy theo điều kiện làm việc

Tab **Tra cứu** đi theo thứ tự cố định, chọn bước trước mới mở bước sau:

1. **Môi chất.**
2. **Nhiệt độ ngưng tụ.**
3. **Nhiệt độ bay hơi.**
4. **Cách tra:** theo **Model** (đã biết model, xem thông số ở điều kiện vừa chọn) hoặc theo **Công suất lạnh (kW)** (ứng dụng xếp các model có công suất gần nhất lên đầu để so sánh, bấm vào một model để xem chi tiết).

Ứng dụng chỉ tra đúng các mức nhiệt độ có trong catalogue, **không nội suy**. Nếu điều kiện thiết kế nằm giữa hai mức, xem cả hai mức kề nhau, hoặc dùng phần mềm chọn máy của hãng để có số chính xác.

## Đọc kết quả

Thẻ kết quả cho công suất lạnh, công suất điện, nhiệt thải ra dàn ngưng (nếu catalogue có) và các thông số chính của model ở điều kiện đã chọn. Lưu ý điều kiện quá nhiệt hút và quá lạnh lỏng mà hãng dùng khi lập bảng: catalogue khác điều kiện thì công suất khác.

## Lập phiếu yêu cầu báo giá

1. Nhập số lượng rồi bấm **Thêm vào báo cáo**. Có thể thêm nhiều model và nhiều điều kiện khác nhau; số trên biểu tượng tab Báo cáo cho biết giỏ đang có bao nhiêu mục.
2. Sang tab **Báo cáo**: điền thông tin dự án và điều kiện thương mại (giao hàng, lắp đặt, bảo hành).
3. Xuất phiếu: **In / Lưu PDF**, Word hoặc CSV (mở bằng Excel). Phiếu hiện ngay trong ứng dụng, có nút **Quay lại ứng dụng**.

Các bước chung cho mọi ứng dụng chọn thiết bị xem bài [Lập phiếu yêu cầu báo giá thiết bị](/bai-viet/lap-phieu-yeu-cau-bao-gia-thiet-bi/). Máy đã có trong giỏ còn dùng được ở máy tính nhiệt thải của [Sổ tay hệ thống lạnh](/cong-cu/so-tay-he-thong-lanh/) để chọn dàn ngưng.

## Sổ tay

Tab **Sổ tay** (mở thẳng bằng `/BITZERselect/index.html#so-tay`) có 7 thẻ, lọc theo Cụm HyperPAC / Mô-đun IQ: đọc tên model, đặc điểm và tùy chọn, bảng thông số điện – dầu – bình chứa, bố trí thiết bị, mô-đun bảo vệ IQ CM-RC-02 (đèn báo, mức cảnh báo, khóa máy và reset). Một vài số thể tích quét trông sai trong tài liệu gốc được giữ nguyên và đánh dấu (*).

## Sao lưu và chuyển máy

Ở tab Báo cáo có **Xuất dữ liệu** và **Nhập dữ liệu** (file `.json` gồm thiết bị đã chọn và thông tin dự án). File của ứng dụng này không nhập được vào ứng dụng hãng khác.

## Lưu ý

Số liệu trích từ catalogue của hãng, chỉ để chọn sơ bộ và hỏi giá. Đối chiếu catalogue gốc hoặc phần mềm chọn máy chính hãng, và lấy thông số cuối cùng theo xác nhận của hãng hoặc nhà phân phối.
