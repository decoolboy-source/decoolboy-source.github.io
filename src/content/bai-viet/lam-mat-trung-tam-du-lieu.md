---
title: Làm mát trung tâm dữ liệu theo dải nhiệt độ của ASHRAE
description: Thiết bị CNTT được làm mát theo nhiệt độ gió vào máy, dải khuyến nghị 18–27 °C. Tải gần như toàn nhiệt hiện, và cách giữ gió nóng – gió lạnh không trộn nhau quan trọng hơn tăng công suất máy lạnh.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ASHRAE TC 9.9 (2021). Thermal Guidelines for Data Processing Environments, 5th edition (dải khuyến nghị 18–27 °C, các lớp A1–A4)"
  - "ASHRAE Handbook – HVAC Applications (2023), chương Data Centers and Telecommunication Facilities"
  - "ISO/IEC 30134-2:2016 – Data centres – Key performance indicators – Part 2: Power usage effectiveness (PUE)"
---

Phòng máy chủ không làm mát cho người mà cho thiết bị. Vì vậy câu hỏi thiết kế không phải "phòng bao nhiêu độ" mà là "**gió vào máy chủ bao nhiêu độ**", và gió đó đi tới thiết bị ra sao.

## Dải nhiệt độ của ASHRAE

Tài liệu Thermal Guidelines của ASHRAE TC 9.9 đặt **dải khuyến nghị cho nhiệt độ gió vào thiết bị là 18–27 °C**, và các lớp cho phép rộng hơn (lớp A1 là 15–32 °C) cho các khoảng thời gian ngắn. Độ ẩm được quy định theo điểm sương và độ ẩm tương đối, cũng đo ở cửa gió vào thiết bị.

Hai hệ quả quan trọng:

- **Không cần làm lạnh sâu.** Giữ gió vào ở mức cao trong dải khuyến nghị cho phép nâng nhiệt độ nước lạnh hoặc nhiệt độ bay hơi, tăng hiệu suất máy lạnh và kéo dài số giờ làm mát tự do (free cooling) ở nơi khí hậu cho phép.
- **Đo đúng chỗ.** Cảm biến đặt ở gió hồi về máy lạnh đo nhiệt độ gió nóng sau máy chủ, không phản ánh gió vào thiết bị. Điều khiển nên dựa trên nhiệt độ gió cấp hoặc gió vào tủ rack.

## Tải nhiệt

Gần như toàn bộ điện năng cấp cho thiết bị CNTT biến thành nhiệt trong phòng. Cộng thêm tổn thất của UPS, phân phối điện, chiếu sáng, người và truyền nhiệt qua vỏ. Tải ẩm rất nhỏ vì không có người làm việc thường xuyên và gió tươi ít, nên **hệ số nhiệt hiện gần bằng 1**. Thiết bị làm mát cho data center (CRAC, CRAH, dàn lạnh hàng – in-row) được thiết kế cho tỷ lệ nhiệt hiện cao; dùng dàn lạnh điều hòa thông thường sẽ khử ẩm không cần thiết và thiếu công suất hiện.

Tải CNTT thực tế thường thấp hơn công suất ghi trên nhãn thiết bị và tăng dần theo giai đoạn lắp đặt. Thiết kế nên theo mô-đun, có kế hoạch mở rộng, thay vì lắp ngay toàn bộ công suất cuối cùng.

## Tách gió nóng và gió lạnh

Cách bố trí phổ biến là **lối lạnh – lối nóng**: các dãy rack quay mặt vào nhau tạo lối lạnh, quay lưng vào nhau tạo lối nóng. Khi gió nóng quay vòng lại cửa vào máy chủ (tuần hoàn ngược) hoặc gió lạnh đi tắt về máy lạnh mà không qua thiết bị (đi tắt), máy lạnh phải chạy lạnh hơn và nhiều gió hơn mà điểm nóng vẫn còn.

Các biện pháp, xếp theo hiệu quả:

1. **Che kín lối lạnh hoặc lối nóng** (containment).
2. **Bịt các ô trống** trên rack bằng tấm che, bịt lỗ cáp trên sàn nâng.
3. **Bố trí miệng cấp gió đúng lối lạnh**, không đặt miệng thổi ở lối nóng.

## Đo hiệu quả bằng PUE

ISO/IEC 30134-2 định nghĩa **PUE** là tổng năng lượng của cả trung tâm dữ liệu chia cho năng lượng của thiết bị CNTT, đo trong một năm. PUE càng gần 1 thì phần năng lượng dùng cho làm mát và hạ tầng càng nhỏ. So sánh PUE giữa các công trình chỉ có ý nghĩa khi cùng cách đo và cùng giai đoạn tải.

## Dự phòng

Data center thường yêu cầu dự phòng thiết bị làm mát (N+1, 2N) và nguồn điện cho máy lạnh. Mức dự phòng là yêu cầu của chủ đầu tư theo cấp tin cậy của công trình, cần chốt trước khi chọn số lượng và cỡ thiết bị.

Ứng dụng [Tải lạnh điều hòa phòng sạch, data center](/cong-cu/tai-nhiet-hvac/) có loại không gian data center với bảng tải thiết bị điện tham chiếu; cách dùng xem bài [hướng dẫn](/bai-viet/huong-dan-tai-nhiet-hvac/).
