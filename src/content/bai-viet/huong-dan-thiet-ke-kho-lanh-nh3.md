---
title: Hướng dẫn sử dụng Thiết kế hệ lạnh trung tâm NH₃
description: Cách đi qua bốn trạm của công cụ – chu trình lạnh NH₃, chọn cỡ bình, kiểm bền bình áp lực, khái toán chi phí – từ một dự án chung, và cách sao lưu để không mất dữ liệu.
loai: huong-dan
congCu: thiet-ke-kho-lanh-nh3
ngayDang: 2026-12-10
---

[Thiết kế hệ lạnh trung tâm NH₃](/IrsWorkflows/Hub_Shell.html) gồm bốn công cụ (gọi là trạm) đặt trong một khung điều phối chung (Hub). Tính xong ở trạm trước, Hub chuyển dữ liệu sang trạm sau và mở sẵn màn hình xem trước; người dùng chỉ việc kiểm tra và bấm xác nhận.

## Bốn trạm

| Trạm | Làm gì | Dữ liệu chuyển tiếp |
|---|---|---|
| 1 · Chu trình lạnh NH₃ | Chu trình, chọn máy nén, dàn ngưng, thiết bị phụ | Sang Trạm 2 và Trạm 4 |
| 2 · Chọn cỡ bình NH₃ | Kích thước sơ bộ bình chứa, bình trung gian, economizer | Sang Trạm 3 |
| 3 · Kiểm bền bình áp lực | Chiều dày vỏ, đầu bình, nozzle, áp suất ngoài theo ASME/TCVN | Sang Trạm 4 |
| 4 · Khái toán chi phí | Khối lượng, chi phí đầu tư và vận hành | Điểm cuối |

Màn hình **Tổng quan** tóm tắt trạng thái từng trạm: chưa có dữ liệu, sẵn sàng nhận, đạt, cảnh báo hoặc không đạt.

## Bắt đầu một dự án

1. Mở Hub, bấm **Dự án mới** ở Tổng quan (hoặc nút ☰ trên thanh công cụ để mở danh sách dự án).
2. Dự án dùng chung cho cả bốn trạm; danh sách dự án do Trạm 1 quản lý. Đổi tên, nhân bản hoặc xóa ở đây là áp dụng cho cả bốn trạm.
3. Hub mở Trạm 1 để nhập liệu.

Nếu đã tính tải các kho bằng [Tải lạnh kho lạnh](/cong-cu/tai-nhiet-kho-lanh/), dùng nút **Xuất → RefrigDesignNH3** trong ứng dụng đó để đưa tải và nhiệt độ bay hơi sang Trạm 1, khỏi nhập lại.

## Đi qua các trạm

1. **Trạm 1:** khai báo các mức nhiệt độ bay hơi và tải lạnh, điều kiện ngưng tụ, rồi chọn máy nén và dàn ngưng. Khi xuất dữ liệu, Hub tự chuyển sang Trạm 2 và gửi ngầm số liệu sang Trạm 4.
2. **Trạm 2:** xem trước dữ liệu nhận từ Trạm 1, bấm xác nhận, rồi xem kích thước bình. Trạm có bước thẩm định Đạt / Cảnh báo / Không đạt trước khi cho xuất.
3. **Trạm 3:** kiểm bền từng bình đã chọn cỡ, gồm cả nozzle và áp suất ngoài.
4. **Trạm 4:** tổng hợp khối lượng, chi phí đầu tư và vận hành.

Mỗi trạm vẫn mở riêng được khi chỉ cần một bước, ví dụ chỉ kiểm bền một bình có sẵn. Với bình đơn lẻ cần tính nhanh chiều dày, thể tích và khối lượng, dùng thêm công cụ [Tính bền & thể tích bình áp lực](/cong-cu/tinh-ben-binh-ap-luc/).

## Sao lưu

Trạm 1 và Trạm 3 tự lưu trong trình duyệt; **Trạm 2 và Trạm 4 không tự lưu**, Hub sẽ nhắc khi rời trang mà chưa sao lưu. Vào **Dự án → Sao lưu ngay** để xuất một file chứa dữ liệu cả bốn trạm, và **Khôi phục từ file sao lưu** khi chuyển máy.

## Lưu ý

- Bước xác nhận ở mỗi trạm là chốt an toàn có chủ ý: Hub không tự bỏ qua, người kỹ sư phải xem lại số liệu nhận được.
- Mỗi trạm ghi căn cứ tính toán ngay trên giao diện và trong báo cáo xuất ra.
- Kết quả là phương án sơ bộ; hồ sơ thiết kế bình áp lực và hệ NH₃ vẫn phải qua thẩm tra và kiểm định theo quy định.
