---
title: Chọn dàn ngưng bay hơi theo nhiệt thải và nhiệt độ bầu ướt
description: Dàn ngưng bay hơi phải thải nhiệt lạnh cộng điện năng máy nén, và năng suất thật phụ thuộc khoảng cách giữa nhiệt độ ngưng tụ và nhiệt độ bầu ướt. Cách đọc bảng hệ số hiệu chỉnh trong catalogue.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ASHRAE Handbook – HVAC Systems and Equipment (2024), chương Condensers (mục Evaporative Condensers)"
  - "ASHRAE Handbook – Refrigeration (2022), chương 2: Ammonia Refrigeration Systems (thiết bị ngưng tụ, khí không ngưng)"
  - "QCVN 02:2022/BXD – Số liệu điều kiện tự nhiên dùng trong xây dựng (nhiệt độ, độ ẩm thiết kế)"
---

Dàn ngưng bay hơi là thiết bị giải nhiệt chính của hệ lạnh NH₃ công nghiệp: nước phun lên chùm ống, quạt thổi không khí qua, một phần nước bốc hơi và mang nhiệt đi. Chọn dàn có hai bước: biết **phải thải bao nhiêu nhiệt**, rồi quy đổi về **năng suất danh định** của catalogue theo điều kiện thực tế.

## Bước 1: nhiệt thải

Theo cân bằng năng lượng, nhiệt dàn ngưng phải thải bằng nhiệt lấy ở dàn bay hơi cộng năng lượng máy nén đưa vào môi chất:

Q_k = Q₀ + P

- Q₀: tổng công suất lạnh của các máy nén ở điều kiện thiết kế.
- P: công suất trục máy nén (máy hở) hoặc điện năng tiêu thụ (máy kín, bán kín, nơi nhiệt động cơ đi vào môi chất).

Có hai điều chỉnh hay bị bỏ qua:

- **Nhiệt làm mát dầu** của máy trục vít. Nếu dầu được làm mát bằng nước hoặc glycol đi ra ngoài (không qua dàn ngưng), trừ phần này khỏi Q_k. Nếu dầu được làm mát bằng môi chất (thermosiphon, phun lỏng), nhiệt dầu vẫn về dàn ngưng.
- **Hệ nhiều mức nhiệt độ:** cộng đủ mọi máy nén chạy đồng thời ở điều kiện thiết kế, kể cả cấp cao áp của hệ hai cấp (cấp cao áp đã nhận nhiệt của cấp hạ áp).

Q_k lấy theo số liệu máy nén của hãng ở đúng điều kiện bay hơi, ngưng tụ. Máy tính nhiệt thải trong [Sổ tay hệ thống lạnh](/cong-cu/so-tay-he-thong-lanh/) đọc được giỏ chọn máy nén của các ứng dụng hãng để cộng nhanh.

## Bước 2: điều kiện thiết kế

Năng suất dàn ngưng bay hơi phụ thuộc chủ yếu vào **khoảng cách giữa nhiệt độ ngưng tụ và nhiệt độ bầu ướt** của không khí vào dàn, gần như không phụ thuộc nhiệt độ bầu khô. Khoảng cách càng nhỏ, dàn phải càng lớn.

- **Nhiệt độ bầu ướt thiết kế** lấy theo số liệu khí hậu của địa điểm (QCVN 02:2022/BXD), ở mức đảm bảo tương ứng với yêu cầu của công trình. Cộng thêm ảnh hưởng của gió nóng tuần hoàn nếu dàn đặt sát tường, sát dàn khác hoặc trong hốc.
- **Nhiệt độ ngưng tụ thiết kế** là lựa chọn kinh tế: ngưng thấp thì máy nén tiết kiệm điện nhưng dàn lớn hơn, đắt hơn.

## Bước 3: hệ số hiệu chỉnh

Catalogue cho **năng suất danh định** ở một điều kiện chuẩn (một cặp nhiệt độ ngưng tụ – bầu ướt, một môi chất) và kèm **bảng hệ số hiệu chỉnh** theo các cặp nhiệt độ khác. Có hai cách hãng trình bày, đọc nhầm là chọn sai cỡ:

- Hệ số **nhân với nhiệt thải** để ra năng suất danh định cần chọn (hệ số lớn hơn 1 khi điều kiện bất lợi hơn chuẩn).
- Hệ số **nhân với năng suất danh định** để ra năng suất ở điều kiện thực (hệ số nhỏ hơn 1 khi điều kiện bất lợi hơn chuẩn).

Luôn đọc chú thích của bảng để biết hãng dùng cách nào. Nhiều hãng còn có hệ số riêng cho môi chất (NH₃ khác HFC) vì cùng một dàn, môi chất khác cho hệ số trao đổi nhiệt khác.

Ví dụ trình tự: nhiệt thải 1 000 kW, ngưng tụ 35 °C, bầu ướt 28 °C. Tra bảng của hãng tại cặp (35; 28) được hệ số; nếu là hệ số nhân với nhiệt thải, năng suất danh định cần chọn bằng 1 000 kW nhân hệ số đó; chọn model có năng suất danh định bằng hoặc lớn hơn. Cặp nhiệt độ không có trong bảng thì nội suy giữa các ô kề nhau; nằm ngoài bảng thì phải hỏi hãng.

## Những điều khác cần kiểm

- **Khí không ngưng** (không khí lọt vào hệ hút chân không) làm tăng áp suất ngưng tụ; dàn đúng cỡ vẫn cho áp suất cao. Cần bộ xả khí không ngưng.
- **Nước:** chất lượng nước, xả đáy và xử lý sinh học ảnh hưởng trực tiếp tới năng suất dài hạn (xem bài [Nước dàn ngưng bay hơi](/bai-viet/nuoc-dan-ngung-bay-hoi-xa-day/)).
- **Vận hành mùa nhẹ tải:** điều khiển quạt bằng biến tần theo áp suất ngưng tụ, nhưng giữ áp suất ngưng tối thiểu đủ cho van tiết lưu và xả băng gas nóng làm việc.

Các ứng dụng chọn thiết bị [WXR](/cong-cu/thiet-bi-wxr/), [Heng An](/cong-cu/thiet-bi-heng-an/), [OceanBlue](/cong-cu/thiet-bi-oceanblue/), [EVAPCO](/cong-cu/thiet-bi-evapco/), [BAC](/cong-cu/thiet-bi-bac/) nội suy bảng hệ số hiệu chỉnh của từng hãng theo đúng cách hãng trình bày.
