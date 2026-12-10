---
title: Xả băng dàn lạnh – các phương pháp và những lỗi hay gặp
description: So sánh xả băng bằng gió, điện trở, gas nóng và nước; khi nào bắt đầu và kết thúc xả, và các điểm an toàn khi xả bằng gas nóng trong hệ NH₃.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), chương 14: Forced-Circulation Air Coolers (mục Defrosting)"
  - "ASHRAE Handbook – Refrigeration (2022), chương 2: Ammonia Refrigeration Systems (xả băng bằng gas nóng)"
  - "IIAR Bulletin 116 – Avoiding Component Failure in Industrial Refrigeration Systems Caused by Abnormal Pressure or Shock"
  - "ASHRAE Handbook – Refrigeration (2022), chương 24: Refrigerated-Facility Loads (tải xả băng)"
---

Khi bề mặt dàn lạnh thấp hơn 0 °C và thấp hơn điểm sương của không khí trong kho, hơi nước trong không khí đóng thành băng trên cánh tản nhiệt. Lớp băng vừa cách nhiệt vừa bít khe gió, làm lưu lượng gió và năng suất dàn giảm dần. Xả băng định kỳ là bắt buộc với kho đông và phần lớn kho mát.

## Hơi ẩm từ đâu

Băng trên dàn chủ yếu đến từ **không khí ẩm lọt vào qua cửa**, cộng thêm hơi nước từ sản phẩm chưa bao gói, người và nước rửa sàn. Vì vậy cách giảm tải xả băng hiệu quả nhất nằm ở cửa: phòng đệm, cửa nhanh, màn chắn, giữ cửa đóng (xem bài [Tải lạnh kho lạnh gồm những thành phần nào](/bai-viet/thanh-phan-tai-lanh-kho-lanh/)).

## Các phương pháp

Chương 14 sổ tay ASHRAE Refrigeration mô tả các cách sau:

| Phương pháp | Cách làm | Dùng khi |
|---|---|---|
| Gió (ngừng cấp lạnh) | Ngừng cấp môi chất, quạt vẫn chạy, không khí kho làm tan băng | Kho có nhiệt độ đủ cao trên 0 °C |
| Điện trở | Điện trở gắn trong dàn và máng nước | Dàn nhỏ, hệ HFC, nơi không có gas nóng |
| Gas nóng | Đưa hơi môi chất nóng từ đầu đẩy máy nén vào dàn | Hệ công nghiệp NH₃, CO₂, hệ trung tâm HFC lớn |
| Nước | Phun nước lên mặt ngoài dàn | Dàn lớn, kho có chỗ thoát nước tốt; cần chống đóng băng đường nước |

Xả bằng gas nóng tận dụng nhiệt thải của chính hệ thống và nhanh, nên phổ biến nhất trong lạnh công nghiệp. Điện trở đơn giản nhưng tốn điện và chậm hơn.

## Khi nào bắt đầu và kết thúc

- **Bắt đầu** theo thời gian (số lần mỗi ngày) là cách đơn giản, nhưng xả nhiều khi không cần và thiếu khi cửa mở nhiều. Xả **theo nhu cầu** – dựa vào tổn thất áp suất gió qua dàn, chênh nhiệt độ không khí – môi chất, hoặc tín hiệu quang học – giảm số lần xả không cần thiết.
- **Kết thúc** theo nhiệt độ (cảm biến trên dàn hoặc nhiệt độ lỏng ngưng ra khỏi dàn), có thời gian tối đa dự phòng. Kết thúc chỉ theo thời gian thường xả quá lâu, nhiệt thừa tỏa vào kho.
- Sau xả có giai đoạn **nhỏ giọt** (để nước chảy hết, tránh đóng băng lại trên cánh) rồi mới chạy lạnh, và **chậm chạy quạt** đến khi dàn lạnh lại, để không thổi hơi ấm và giọt nước vào kho.

## An toàn khi xả gas nóng hệ NH₃

Xả băng là lúc dàn chuyển giữa hai trạng thái áp suất và nhiệt độ rất khác nhau. Những sự cố nghiêm trọng nhất của hệ NH₃ liên quan tới **va đập thủy lực** (lỏng hoặc hơi bị đẩy mạnh vào ống, van đóng đột ngột) và **ngưng tụ đột ngột** của gas nóng gặp lỏng lạnh. IIAR Bulletin 116 phân tích các cơ chế này. Những điểm thiết kế cơ bản:

- **Hút cạn lỏng** khỏi dàn trước khi cấp gas nóng.
- **Cấp gas nóng từ từ** (van mở mềm hoặc giai đoạn áp suất thấp trước) thay vì mở ngay áp suất đầy.
- **Giảm áp từ từ** về áp suất hút sau khi xả xong, trước khi mở van hút chính.
- **Van điều áp xả băng** giữ áp suất trong dàn ở mức đủ làm tan băng, không cao hơn cần thiết.
- **Máng nước, ống xả nước** được sưởi và đi dốc ra ngoài vùng lạnh, để nước không đóng băng lại.

Các bước trên là trình tự van, cần được viết rõ trong logic điều khiển và kiểm tra khi chạy thử.

## Tính vào tải lạnh

Nhiệt xả băng không chỉ làm tan băng; một phần hâm nóng vỏ dàn và tỏa vào kho. Khi tính tải, cộng phần nhiệt này vào tải ngày, và trừ thời gian xả khỏi số giờ máy chạy thiết kế. Trong ứng dụng [Tải lạnh kho lạnh](/cong-cu/tai-nhiet-kho-lanh/), công suất điện trở xả băng được khai báo chung với công suất quạt dàn lạnh.
