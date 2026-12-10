---
title: Hướng dẫn sử dụng Tải lạnh kho lạnh
description: Các bước tính tải lạnh một kho từ tạo dự án, khai báo hình dạng, cách nhiệt, sản phẩm, cửa và dàn lạnh tới đọc kết quả, xuất báo cáo PDF – Excel và chuyển số liệu sang thiết kế hệ NH₃.
loai: huong-dan
congCu: tai-nhiet-kho-lanh
ngayDang: 2026-12-10
---

[Tải lạnh kho lạnh](/CSHLCaculator/) tính công suất lạnh yêu cầu của từng kho hoặc phòng lạnh theo từng thành phần tải: truyền nhiệt qua vỏ kho, sản phẩm, xâm nhập khí qua cửa, tải nội bộ (người, đèn, xe nâng), quạt dàn lạnh và xả băng. Ý nghĩa của từng thành phần xem bài [Tải lạnh kho lạnh gồm những thành phần nào](/bai-viet/thanh-phan-tai-lanh-kho-lanh/).

## Bố cục ứng dụng

Bốn tab chính, trên máy tính nằm ở thanh trên, trên điện thoại nằm ở thanh dưới:

| Tab | Dùng để |
|---|---|
| Dự án | Tạo, mở, đổi tên dự án; mỗi dự án chứa nhiều kho/phòng đã tính |
| Tính toán | Nhập thông số một kho, xem kết quả cập nhật ngay |
| Cơ sở dữ liệu | Xem và sửa danh mục sản phẩm, vật liệu cách nhiệt, khí hậu, loại cửa, xe nâng |
| Báo cáo | Xem, in, lưu PDF hoặc xuất Excel |

Menu ⋯ ở góc trên có Cài đặt (sao lưu dữ liệu, tiêu chuẩn áp dụng), Hỗ trợ nhanh, Giới thiệu, chọn ngôn ngữ Việt – Anh và giao diện sáng – tối.

## Các bước tính một kho

1. **Tạo dự án** ở tab Dự án, ghi tên công trình (có thể đặt tên quy ước, không cần tên chủ đầu tư).
2. Sang tab Tính toán, khai báo **Thông tin dự án** và **Loại kho**. Chọn một mẫu (kho thấp chất tay, kho cao kệ pallet, kho tự động AS/RS, hành lang lạnh) để ứng dụng điền sẵn chiều cao, sức chứa, dàn lạnh, xe nâng và cửa gợi ý. Mọi giá trị gợi ý đều sửa được.
3. **Vị trí và khí hậu:** chọn tỉnh thành; nhiệt độ, độ ẩm ngoài trời lấy theo QCVN 02:2022/BXD.
4. **Hình dạng và kích thước:** chọn chữ nhật, khuyết góc 6 cạnh hoặc chữ U 8 cạnh, rồi nhập kích thước theo hình vẽ.
5. **Nhiệt độ và độ ẩm** trong kho.
6. **Cách nhiệt:** chọn vật liệu và độ dày cho vách, trần, nền từ cơ sở dữ liệu.
7. **Sản phẩm:** chọn loại sản phẩm, nhiệt độ vào – ra, khối lượng nhập mỗi ngày và loại bao bì. Sức chứa và tần suất xuất nhập được tính tự động; có thể chuyển sang nhập tay.
8. **Cửa và lỗ thông gió:** thêm từng cửa từ danh mục, số lần mở mỗi ngày.
9. **Tải nội bộ:** số người, chiếu sáng, xe nâng và số giờ hoạt động.
10. **Dàn lạnh:** công suất quạt, cách xả băng và thời gian xả.
11. **Vận hành:** số giờ máy chạy mỗi ngày và các hệ số dự phòng theo yêu cầu dự án.

Kết quả hiện ngay khi đổi bất kỳ ô nào, không cần bấm Tính toán.

## Đọc kết quả

- **Công suất yêu cầu** là con số dùng để chọn dàn lạnh và máy nén. Bảng chi tiết bên dưới cho biết từng thành phần chiếm bao nhiêu, giúp thấy ngay phần nào đáng tối ưu (ví dụ cửa mở nhiều hay vỏ kho mỏng).
- **Chẩn đoán PASS/FAIL** kiểm các lỗi nhập hay gặp: ô bắt buộc để trống, giờ hoạt động quá 24 giờ, độ ẩm ngoài khoảng 0–100 %, tải trên thể tích bất thường. Còn FAIL thì xem lại số liệu trước khi dùng kết quả.
- Phần **Dung tích chứa và tần suất xuất nhập** giúp kiểm tra kho có chứa đủ hàng theo phương án vận hành không.

## Chuyển sang thiết kế hệ lạnh trung tâm NH₃

Ở cuối tab Tính toán có mục **Thông tin chuyển trạm**: nhập nhiệt độ bay hơi yêu cầu, thể tích ống dàn lạnh (lấy từ datasheet nhà sản xuất, dùng để ước tính lượng NH₃ nạp) và tổng công suất điện dàn lạnh. Nút **Xuất → RefrigDesignNH3** đưa tải của kho sang Trạm 1 của công cụ [Thiết kế hệ lạnh trung tâm NH₃](/cong-cu/thiet-ke-kho-lanh-nh3/).

## Báo cáo và sao lưu

- Tab Báo cáo hiện báo cáo ngay trong ứng dụng, có nút **In / Lưu PDF**, xuất Excel và nút **Quay lại ứng dụng**. Báo cáo kèm mục tiêu chuẩn áp dụng.
- Dữ liệu chỉ nằm trên thiết bị đang dùng. Vào menu ⋯ → **Cài đặt → Sao lưu & khôi phục dữ liệu** để xuất file `.json` định kỳ, nhất là trước khi đổi điện thoại hoặc xóa dữ liệu trình duyệt. Khi khôi phục, ứng dụng hỏi **Gộp** vào dữ liệu đang có hay **Thay thế** toàn bộ.

## Lưu ý

- Danh mục sản phẩm có ghi nguồn số liệu; khi sản phẩm của dự án khác danh mục, sửa trực tiếp trong tab Cơ sở dữ liệu thay vì dùng tạm một sản phẩm gần giống.
- Một số hệ số trong cơ sở dữ liệu là giá trị tham khảo từ thực hành phổ biến, không phải số liệu chính thức cho mọi trường hợp; ứng dụng ghi rõ điều này ở mục tiêu chuẩn trong Cài đặt.
