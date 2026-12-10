---
title: Nước dàn ngưng bay hơi – lượng bốc hơi, chu kỳ cô đặc và xả đáy
description: Ước tính lượng nước bốc hơi từ nhiệt thải, quan hệ giữa chu kỳ cô đặc, lượng xả đáy và nước bổ sung, và vì sao xả đáy thiếu làm dàn ngưng mất năng suất.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ASHRAE Handbook – HVAC Applications (2023), chương Water Treatment: Deposition, Corrosion, and Biological Control"
  - "ASHRAE Handbook – HVAC Systems and Equipment (2024), chương Condensers (mục Evaporative Condensers) và chương Cooling Towers"
  - "ANSI/ASHRAE Standard 188-2021 – Legionellosis: Risk Management for Building Water Systems"
  - "IAPWS-IF97 – ẩn nhiệt hóa hơi của nước (khoảng 2 420 kJ/kg ở 35 °C)"
---

Dàn ngưng bay hơi và tháp giải nhiệt thải nhiệt chủ yếu bằng cách cho nước bốc hơi. Nước bốc đi là nước tinh khiết; muối khoáng ở lại trong bể. Nếu không xả bớt nước đặc và bù nước mới, nồng độ muối tăng mãi, đóng cặn trên ống và dàn mất năng suất. Bài này tóm tắt ba con số cần biết: lượng bốc hơi E, lượng xả đáy B và lượng nước bổ sung M.

## Lượng nước bốc hơi

Nếu coi toàn bộ nhiệt thải được mang đi bằng bốc hơi (thiên về an toàn khi tính nước cấp), lượng bốc hơi bằng nhiệt thải chia cho ẩn nhiệt hóa hơi của nước:

E ≈ Q_k / r

với r khoảng 2 420 kJ/kg ở 35 °C. Ví dụ nhiệt thải 1 000 kW cho E ≈ 1 000 / 2 420 ≈ 0,41 kg/s, tức khoảng **1,5 m³/h**. Thực tế một phần nhiệt đi ra bằng nhiệt hiện của không khí nên lượng bốc hơi thấp hơn một chút; hãng thiết bị thường cho tỷ lệ cụ thể theo điều kiện vận hành.

## Chu kỳ cô đặc

**Chu kỳ cô đặc** C là tỷ số giữa nồng độ chất hòa tan trong nước tuần hoàn và trong nước bổ sung. Theo cân bằng chất (bỏ qua phần nước cuốn theo gió, vốn rất nhỏ ở dàn có tấm chắn giọt tốt):

- Nước bổ sung: M = E + B
- Xả đáy: B = E / (C − 1)

Với E = 1,5 m³/h:

| Chu kỳ cô đặc C | Xả đáy B | Nước bổ sung M |
|---|---|---|
| 2 | 1,5 m³/h | 3,0 m³/h |
| 3 | 0,75 m³/h | 2,25 m³/h |
| 4 | 0,5 m³/h | 2,0 m³/h |
| 6 | 0,3 m³/h | 1,8 m³/h |

Tăng C từ 2 lên 4 giảm nước bổ sung một phần ba; tăng tiếp lên 6 chỉ giảm thêm một chút. Trong khi đó C càng cao thì nước tuần hoàn càng đặc, nguy cơ cặn và ăn mòn càng lớn.

## Chọn chu kỳ cô đặc bao nhiêu

C cho phép phụ thuộc chất lượng nước cấp và giới hạn của nhà sản xuất dàn cho nước tuần hoàn: độ cứng, độ kiềm, clorua, tổng chất rắn hòa tan, pH. Thành phần nào chạm giới hạn trước thì thành phần đó quyết định C. Ví dụ nước cấp có clorua cao thì C phải thấp để bảo vệ lớp mạ kẽm và ống thép.

Cách làm:

1. Lấy mẫu phân tích nước cấp.
2. Đối chiếu với giới hạn nước tuần hoàn trong tài liệu của hãng dàn ngưng.
3. Tính C lớn nhất mà không thành phần nào vượt giới hạn; lấy thấp hơn một chút để có dự phòng.
4. Đặt bộ điều khiển xả đáy theo độ dẫn điện tương ứng với C đó, thay vì xả theo thời gian cố định.

Nếu chương trình xử lý hóa chất được dùng, nhà cung cấp hóa chất sẽ cho C mục tiêu cao hơn mức nước thô cho phép; khi đó phải duy trì liều hóa chất và kiểm tra định kỳ.

## Vi sinh

Bể nước ấm, có ánh sáng và chất dinh dưỡng là nơi vi khuẩn phát triển, trong đó có Legionella. ASHRAE 188 yêu cầu hệ thống nước của công trình có **kế hoạch quản lý rủi ro**: xác định điểm nguy cơ, biện pháp kiểm soát (xử lý sinh học, vệ sinh định kỳ, tránh nước đọng ở đoạn ống chết), giám sát và ghi chép. Dàn ngưng ngừng lâu phải xả cạn hoặc tuần hoàn, xử lý trước khi chạy lại.

## Dấu hiệu xả đáy chưa đủ

- Áp suất ngưng tụ tăng dần theo tháng dù tải và thời tiết không đổi.
- Cặn trắng trên ống, tấm chắn giọt, đầu phun.
- Độ dẫn điện nước bể cao hơn mức cài đặt.

Bảng tìm nguyên nhân áp suất ngưng cao và máy tính số chu kỳ cô đặc, xả đáy, nước bổ sung có trong [Sổ tay hệ thống lạnh](/cong-cu/so-tay-he-thong-lanh/) (mục Nước dàn ngưng bay hơi: giới hạn, xả đáy, xử lý); cách chọn dàn xem bài [Chọn dàn ngưng bay hơi](/bai-viet/chon-dan-ngung-bay-hoi/).
