---
title: Hướng dẫn sử dụng Tính bền & thể tích bình áp lực
description: Nhập kích thước, vật liệu và điều kiện thiết kế của bình đứng hoặc bình nằm, đọc chiều dày yêu cầu, thể tích theo mức lỏng, khối lượng và tôn cần mua, rồi in báo cáo A4.
loai: huong-dan
congCu: tinh-ben-binh-ap-luc
ngayDang: 2026-12-10
---

[Tính bền & thể tích bình áp lực](/VESSELcalc/) tính sơ bộ một bình trụ có hai đầu: chiều dày vỏ và đầu bình theo TCVN 8366:2010 hoặc ASME VIII Div.1, thể tích theo mức lỏng, khối lượng và vật tư. Công cụ hợp với bình chứa cao áp, bình tách lỏng, bình trung gian, bình chứa nước, khí nén.

## Nhập liệu

Khung nhập liệu chia theo mục, đánh số. Lần lượt khai báo:

1. **Bình đứng hay nằm**, kiểu đầu: elip 2:1, chỏm cầu (F&D), bán cầu hoặc phẳng.
2. **Kích thước:** đường kính trong hoặc ngoài, chiều dài tổng thể hoặc chiều dài thân (T–T). Ô đường kính gợi ý dãy đường kính thông dụng.
3. **Tiêu chuẩn tính:** TCVN 8366 hoặc ASME VIII-1.
4. **Vật liệu và điều kiện thiết kế:** mác thép, áp suất và nhiệt độ thiết kế, hệ số bền mối hàn.
5. **Bổ sung chiều dày:** ăn mòn, dung sai âm của tôn, độ mỏng đi khi dập đầu; mức lỏng và khối lượng riêng chất lỏng nếu cần tính cột áp thủy tĩnh.

Kết quả cập nhật ngay khi đổi thông số. Trình duyệt tự nhớ lần nhập gần nhất.

## Năm thẻ kết quả

| Thẻ | Nội dung |
|---|---|
| Tổng quan | Hình vẽ bình theo tỷ lệ, kích thước chính và các cảnh báo |
| Tính bền | Ứng suất cho phép, chiều dày yêu cầu vỏ và đầu, tôn thương mại chọn, áp suất cho phép theo tôn chọn, diễn giải công thức thay số, kiểm tra thử thủy lực |
| Thể tích & mức lỏng | Kéo thanh trượt trên hình để xem thể tích theo mức lỏng, tìm mức lỏng theo % thể tích, bảng hiệu chuẩn xuất CSV |
| Khối lượng & vật tư | Khối lượng rỗng, vận hành, đầy nước; số tấm tôn vỏ, phôi đầu bình, diện tích sơn và cách nhiệt |
| Báo cáo | Trang A4 để in hoặc lưu PDF |

Trên điện thoại, thanh thẻ kết quả nằm một dòng, vuốt ngang để chuyển thẻ.

## Đọc cảnh báo

Ứng dụng cảnh báo khi nhiệt độ thiết kế thấp (cần xét độ dai va đập của vật liệu), khi tỷ lệ kích thước vượt phạm vi của công thức, và khi bình thuộc diện phải kiểm định an toàn. Gặp cảnh báo thì không dùng kết quả như bản tính cuối.

## Lưu và mở file

Nút **Lưu** và **Mở** trên thanh trên xuất và nhập file `.json` chứa toàn bộ thông số. Mỗi bình nên lưu một file, đặt tên theo ký hiệu thiết bị.

## Phạm vi

Công cụ **chưa tính** lỗ khoét và gia cường, áp suất ngoài hoặc chân không, gối đỡ, tải gió và động đất. Bình có nozzle lớn hoặc làm việc chân không cần kiểm thêm ở Trạm 3 của công cụ [Thiết kế hệ lạnh trung tâm NH₃](/cong-cu/thiet-ke-kho-lanh-nh3/) hoặc phần mềm chuyên dụng. Hồ sơ chế tạo vẫn phải theo thiết kế được thẩm tra và quy định kiểm định thiết bị áp lực.
