---
title: Thời gian cấp đông và cách chọn thiết bị cấp đông
description: Phương trình Plank cho thấy thời gian cấp đông phụ thuộc độ dày sản phẩm, hệ số trao đổi nhiệt bề mặt và nhiệt độ môi trường lạnh ra sao, và vì sao mỗi loại sản phẩm hợp với một kiểu tủ đông.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), chương 20: Cooling and Freezing Times of Foods (phương trình Plank và các phương pháp hiệu chỉnh)"
  - "ASHRAE Handbook – Refrigeration (2022), chương Industrial Food-Freezing Systems"
  - "CAC/RCP 8-1976 (Codex Alimentarius) – Code of Practice for the Processing and Handling of Quick Frozen Foods"
---

Cấp đông nhanh không chỉ là yêu cầu năng suất. Quy phạm Codex về thực phẩm đông lạnh nhanh coi quá trình cấp đông chỉ hoàn tất khi **tâm sản phẩm đạt −18 °C**, và đi qua vùng kết tinh băng càng nhanh thì tinh thể băng càng nhỏ, sản phẩm càng ít mất nước khi rã đông. Muốn chọn đúng thiết bị, cần hiểu thời gian cấp đông phụ thuộc vào gì.

## Phương trình Plank

Chương 20 sổ tay ASHRAE Refrigeration trình bày phương trình Plank, cách ước tính đơn giản nhất cho thời gian đóng băng:

t = (ρ·L / (T_f − T_m)) · (P·a/h + R·a²/k)

- ρ: khối lượng riêng sản phẩm; L: ẩn nhiệt đóng băng của sản phẩm.
- T_f: nhiệt độ bắt đầu đóng băng; T_m: nhiệt độ môi trường lạnh (không khí, tấm lạnh).
- a: độ dày (tấm) hoặc đường kính (trụ, cầu); h: hệ số trao đổi nhiệt bề mặt; k: hệ số dẫn nhiệt của phần đã đóng băng.
- P, R là hệ số hình dạng: tấm phẳng P = 1/2, R = 1/8; trụ dài P = 1/4, R = 1/16; cầu P = 1/6, R = 1/24.

Plank chỉ tính phần đóng băng, bỏ qua giai đoạn hạ nhiệt trước và sau, nên cho thời gian ngắn hơn thực tế. ASHRAE giới thiệu thêm các phương pháp hiệu chỉnh cho kết quả sát hơn. Dù vậy, phương trình này đủ để thấy rõ các xu hướng.

## Ba điều rút ra

**Độ dày quyết định nhiều nhất.** Số hạng bề mặt tỷ lệ với a, số hạng dẫn nhiệt tỷ lệ với a². Sản phẩm dày gấp đôi thì thời gian tăng từ 2 lần (khi trao đổi nhiệt bề mặt là khâu chậm) tới 4 lần (khi dẫn nhiệt bên trong là khâu chậm). Đây là lý do IQF cấp đông sản phẩm rời từng con, từng miếng, còn hàng khối dày phải dùng tủ tiếp xúc hoặc chấp nhận thời gian dài.

**Hệ số bề mặt h là thứ thiết bị quyết định.** Không khí lặng cho h thấp; gió tốc độ cao, tấm kim loại tiếp xúc trực tiếp hay nhúng trong chất lỏng cho h cao hơn nhiều. Với sản phẩm mỏng, số hạng P·a/h chiếm phần lớn, nên tăng h (gió mạnh hơn, tiếp xúc tốt hơn) rút ngắn thời gian rõ rệt. Với sản phẩm dày, số hạng a²/k chiếm phần lớn, tăng h nữa ít tác dụng.

**Hạ nhiệt độ môi trường có lợi nhưng có giá.** Thời gian tỷ lệ nghịch với (T_f − T_m). Với sản phẩm bắt đầu đóng băng ở −1 °C, hạ môi trường từ −30 °C xuống −40 °C làm chênh lệch tăng từ 29 K lên 39 K, thời gian giảm khoảng 26 %. Đổi lại, nhiệt độ bay hơi thấp hơn khoảng 10 K làm hiệu suất máy nén giảm đáng kể và thường phải chuyển sang hệ hai cấp (xem bài [Một cấp có economizer hay hai cấp](/bai-viet/he-nh3-mot-cap-economizer-hay-hai-cap/)).

## Chọn kiểu thiết bị theo sản phẩm

| Thiết bị | Cách trao đổi nhiệt | Hợp với |
|---|---|---|
| IQF băng chuyền lưới, băng thép, xoắn, tầng sôi | Gió tốc độ cao thổi qua sản phẩm rời; băng thép thêm tiếp xúc mặt dưới | Tôm, cá phi lê, miếng nhỏ, rau quả cắt; cần sản phẩm rời không dính |
| Tủ đông tiếp xúc (tấm) | Tấm lạnh ép hai mặt khay hoặc block | Hàng block, khay phẳng có độ dày đều |
| Tủ đông gió, hầm đông | Gió lạnh qua xe hoặc kệ, theo mẻ | Hàng đóng thùng, nhiều kích cỡ, sản lượng không đều |

Một vài lưu ý khi chọn:

- **Sản lượng ghi trên catalogue gắn với một sản phẩm, một độ dày, một nhiệt độ vào cụ thể.** Đổi sản phẩm hoặc độ dày thì năng suất đổi theo; khi hỏi giá phải nêu rõ sản phẩm, kích cỡ, nhiệt độ vào và nhiệt độ tâm yêu cầu.
- **Tủ đông gió không phải kho bảo quản.** Dàn lạnh và quạt của kho bảo quản thiết kế cho tải nhỏ, ổn định; cho hàng chưa đông vào kho bảo quản thì vừa lâu đông vừa làm ấm hàng đã có (xem bài [Tải lạnh kho lạnh gồm những thành phần nào](/bai-viet/thanh-phan-tai-lanh-kho-lanh/)).
- **Mạ băng và tái đông** sau IQF thêm tải cho hệ lạnh: lớp nước mạ phải đóng băng lại trước khi đóng gói.

## Từ thời gian tới tải lạnh

Thời gian cấp đông cho số mẻ mỗi giờ hoặc chiều dài băng chuyền; tải lạnh của tủ đông bằng nhiệt lấy khỏi sản phẩm trong một giờ cộng tải quạt, truyền nhiệt vỏ và xả băng. Tải sản phẩm tính theo cùng công thức như ở kho lạnh, với tính chất thực phẩm tra theo chương 19 ASHRAE. Tải tủ đông thường lớn và tập trung, nên hệ lạnh của khu cấp đông được thiết kế theo mức nhiệt độ bay hơi riêng, thấp hơn kho bảo quản.
