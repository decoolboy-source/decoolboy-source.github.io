---
title: Lưu lượng gió phòng sạch – do cấp sạch quyết định, không chỉ do tải nhiệt
description: Phòng sạch cần lượng gió lớn hơn nhiều so với gió cần để khử nhiệt. Hệ quả là nhiệt độ gió cấp, cách bố trí AHU, gió hồi và chênh áp giữa các cấp phòng phải thiết kế khác với điều hòa thông thường.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ISO 14644-1:2015 – Cleanrooms and associated controlled environments – Part 1: Classification of air cleanliness by particle concentration"
  - "ISO 14644-4:2022 – Part 4: Design, construction and start-up"
  - "EU GMP Annex 1 (2022) – Manufacture of Sterile Medicinal Products (cấp A–D, vận tốc gió cấp A, chênh áp 10–15 Pa, thời gian phục hồi)"
  - "ASHRAE Handbook – HVAC Applications (2023), chương Clean Spaces"
  - "ASHRAE Handbook – Fundamentals (2021), chương 1: Psychrometrics"
---

Với văn phòng hay nhà xưởng, lưu lượng gió cấp được tính từ tải nhiệt hiện và chênh nhiệt độ giữa gió cấp và phòng. Phòng sạch làm ngược lại: lưu lượng trước tiên do yêu cầu **pha loãng và cuốn hạt bụi** quyết định, rồi mới kiểm xem lưu lượng đó có đủ khử nhiệt không.

## Cấp sạch và lượng gió

ISO 14644-1 phân cấp phòng sạch theo **nồng độ hạt** cho phép trong không khí, không quy định lưu lượng gió. Lượng gió để đạt nồng độ đó phụ thuộc nguồn phát hạt (người, máy, quy trình), hiệu quả lọc và kiểu phân phối gió; ISO 14644-4 và chương Clean Spaces trong sổ tay ASHRAE HVAC Applications hướng dẫn cách thiết kế.

Với sản xuất thuốc vô trùng, EU GMP Annex 1 chia bốn cấp A–D và đặt một số giá trị hướng dẫn cụ thể:

- **Cấp A** dùng dòng một chiều (laminar), vận tốc gió ở vị trí làm việc hướng dẫn **0,36–0,54 m/s**.
- **Chênh áp giữa hai phòng kề nhau khác cấp** hướng dẫn **10–15 Pa**, phòng sạch hơn có áp suất cao hơn.
- **Thời gian phục hồi** sau khi hết nguồn phát hạt, về lại mức cho phép lúc nghỉ, hướng dẫn **15–20 phút**; đây là phép thử thường quyết định số lần trao đổi gió của các cấp B, C, D.

Ở các cấp có yêu cầu cao, lưu lượng theo cấp sạch thường gấp nhiều lần lưu lượng cần để khử nhiệt.

## Hệ quả cho thiết kế HVAC

**Chênh nhiệt độ gió cấp nhỏ.** Khi lưu lượng cấp lớn hơn nhiều so với lưu lượng theo tải, gió cấp chỉ cần lạnh hơn phòng vài độ. Nếu toàn bộ lượng gió này đi qua dàn lạnh ở nhiệt độ thấp để khử ẩm, phòng sẽ quá lạnh và phải sưởi lại, tốn năng lượng.

**Tách gió tuần hoàn và gió xử lý.** Cách thường gặp: một AHU (hoặc PAU) xử lý gió tươi và khử ẩm, quạt tuần hoàn hoặc FFU (bộ quạt lọc) đưa lượng gió lớn qua lọc HEPA để giữ cấp sạch, dàn lạnh khô (dry coil) khử phần nhiệt hiện còn lại. Như vậy dàn khử ẩm chỉ xử lý phần gió cần thiết.

**Kiểm độ ẩm bằng biểu đồ không khí ẩm.** Phòng sạch thường có yêu cầu độ ẩm chặt. Điểm gió cấp phải đáp ứng cả nhiệt hiện và ẩm; tính theo quan hệ không khí ẩm ở chương 1 ASHRAE Fundamentals, không dùng tỷ lệ cố định.

**Gió bù áp.** Để giữ chênh áp, lượng gió cấp phải lớn hơn gió hồi và gió thải một lượng bằng gió rò qua khe cửa, khe trần và xuyên tường ở chênh áp thiết kế. Lượng rò phụ thuộc mức kín của phòng; cửa mở thường xuyên làm áp suất dao động, cần phòng đệm (airlock).

**Quạt và lọc.** Lượng gió lớn đi qua lọc HEPA có tổn thất áp suất cao và tăng dần khi lọc bẩn. Quạt chọn theo cột áp ở trạng thái lọc bẩn cuối kỳ, điều khiển biến tần để giữ lưu lượng không đổi.

## Tải nhiệt vẫn phải tính đủ

Lưu lượng lớn không có nghĩa tải nhiệt nhỏ. Thiết bị sản xuất, đèn, người mặc đồ phòng sạch, và đặc biệt là **nhiệt quạt** của lượng gió lớn đều vào tải. Nhiệt quạt tuần hoàn và FFU nằm ngay trong vùng điều hòa, phải cộng vào tải dàn lạnh.

Ứng dụng [Tải lạnh điều hòa phòng sạch, data center](/cong-cu/tai-nhiet-hvac/) tính lưu lượng theo cả hai tiêu chí, lấy giá trị quyết định, rồi tính gió bù áp qua khe cửa; các bước xem bài [hướng dẫn](/bai-viet/huong-dan-tai-nhiet-hvac/). Yêu cầu cấp sạch, chênh áp và độ ẩm cụ thể của từng dự án phải lấy theo hồ sơ yêu cầu người dùng (URS) và tiêu chuẩn mà dự án áp dụng.
