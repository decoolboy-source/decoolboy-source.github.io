---
title: Tải lạnh kho lạnh gồm những thành phần nào
description: Sáu nhóm tải của một kho lạnh – truyền nhiệt, sản phẩm, xâm nhập khí, tải nội bộ, quạt dàn lạnh và xả băng – và những chỗ hay tính thiếu hoặc tính thừa.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), chương 24: Refrigerated-Facility Loads"
  - "ASHRAE Handbook – Refrigeration (2022), chương 19: Thermal Properties of Foods"
  - "Gosney W.B., Olama H.A.L. (1975). Heat and enthalpy gains through cold room doorways. Proceedings of the Institute of Refrigeration, Vol. 72"
  - "ISO 6946:2017 – Building components and building elements – Thermal resistance and thermal transmittance"
---

Năng suất lạnh của một kho không phải là một con số tra bảng theo m³. Nó là tổng của nhiều dòng nhiệt khác nhau, mỗi dòng có nguồn gốc và cách giảm riêng. Tính tách từng thành phần giúp chọn thiết bị đúng và chỉ ra chỗ nào đáng đầu tư để giảm tiền điện.

## Sáu nhóm tải

Chương 24 sổ tay ASHRAE Refrigeration chia tải kho lạnh thành các nhóm sau.

### 1. Truyền nhiệt qua vỏ kho

Nhiệt đi qua vách, trần và nền theo Q = U·A·Δt, với U là hệ số truyền nhiệt của kết cấu (W/m²K), A là diện tích và Δt là chênh nhiệt độ hai phía. U của panel tính theo ISO 6946 từ độ dày, hệ số dẫn nhiệt lõi và nhiệt trở bề mặt.

Hai chỗ hay sai:

- **Lấy Δt theo nhiệt độ không khí ngoài trời cho mọi mặt.** Vách giáp hành lang lạnh, trần dưới mái tôn nắng, nền trên đất có chênh lệch rất khác nhau. Mái và vách hướng nắng cần cộng thêm phần bức xạ mặt trời.
- **Bỏ qua nền.** Kho đông có nền đặt trên lớp cách nhiệt và hệ sưởi chống đóng băng (xem bài [Sưởi nền kho đông](/bai-viet/suoi-nen-kho-dong/)); nhiệt từ nền vào kho vẫn là một phần tải.

### 2. Sản phẩm

Khi sản phẩm vào kho ấm hơn nhiệt độ kho, kho phải lấy đi nhiệt hiện trên điểm đóng băng, ẩn nhiệt đóng băng (nếu hạ xuống dưới điểm đóng băng) và nhiệt hiện dưới điểm đóng băng. ASHRAE viết gọn:

Q = m·[c₁·(t₁ − t_f) + h_if + c₂·(t_f − t₃)]

với m là khối lượng hàng nhập trong chu kỳ tính, c₁ và c₂ là nhiệt dung riêng trước và sau đóng băng, h_if là ẩn nhiệt đóng băng, t_f là nhiệt độ bắt đầu đóng băng. Các tính chất này tra theo loại thực phẩm ở chương 19. Rau quả còn sống có thêm **nhiệt hô hấp**; bao bì và pallet cũng mang nhiệt vào kho.

Sai lầm lớn nhất ở phần này là nhầm vai trò: **kho bảo quản không phải tủ cấp đông**. Nếu hàng vào kho đông đã ở −18 °C, tải sản phẩm nhỏ; nếu cho hàng chưa đông vào kho bảo quản, kho sẽ không giữ được nhiệt độ cho số hàng còn lại.

### 3. Xâm nhập khí qua cửa

Mỗi lần mở cửa, khí lạnh nặng chảy ra ở phía dưới, khí ấm ẩm tràn vào ở phía trên. ASHRAE dùng mô hình của Gosney và Olama, trong đó tải phụ thuộc diện tích và chiều cao cửa, chênh lệch entanpi và khối lượng riêng hai phía, thời gian cửa mở và hiệu quả của màn chắn (màn nhựa, màn gió, cửa đệm khí). Với kho logistics xuất nhập liên tục, đây thường là thành phần lớn và cũng là chỗ dễ giảm nhất: phòng đệm, cửa đóng mở nhanh, màn nhựa.

Phần khí ẩm vào kho còn đem theo **hơi nước**, đóng băng trên dàn lạnh và làm tăng tải xả băng.

### 4. Tải nội bộ

Người, chiếu sáng, xe nâng và thiết bị chạy trong kho. Với người, ASHRAE cho nhiệt tỏa tăng khi nhiệt độ kho giảm, theo q = 272 − 6·t (W/người, t tính bằng °C): ở −20 °C mỗi người tỏa khoảng 390 W. Đèn và xe nâng điện tính theo công suất và số giờ hoạt động.

### 5. Quạt dàn lạnh

Toàn bộ điện năng của quạt dàn lạnh biến thành nhiệt trong kho. Với kho đông lớn, phần này không nhỏ, nhất là khi quạt chạy 24 giờ.

### 6. Xả băng

Nhiệt cấp để làm tan băng trên dàn lạnh chỉ một phần dùng để làm tan băng; phần còn lại hâm nóng vỏ dàn và tỏa ra kho, kho phải lấy lại sau mỗi lần xả. Cách xả và tần suất xả xem bài [Xả băng dàn lạnh](/bai-viet/xa-bang-dan-lanh/).

## Từ tổng tải ngày tới công suất máy

Tổng các thành phần trên tính theo ngày (kWh/ngày), chia cho **số giờ máy chạy thiết kế** trong ngày để ra công suất yêu cầu. Số giờ chạy nhỏ hơn 24 để còn thời gian xả băng và có dư công suất khi kéo nhiệt độ xuống sau lần nhập hàng lớn. ASHRAE khuyến nghị cộng thêm một hệ số an toàn, thường khoảng 10 %, cho sai khác giữa giả thiết tính và vận hành thực tế.

Điều quan trọng là hệ số an toàn đặt **một lần, ở cuối**. Nếu mỗi thành phần đã được làm tròn lên và cộng dự phòng riêng, cộng thêm 10 % nữa sẽ cho máy quá lớn, chạy non tải phần lớn thời gian.

## Đọc bảng kết quả

Khi có bảng tải theo từng thành phần, hãy xem tỷ trọng:

- Truyền nhiệt chiếm phần lớn: xem lại độ dày panel, mái che nắng.
- Xâm nhập khí chiếm phần lớn: xem lại số lần mở cửa, phòng đệm, cửa nhanh.
- Sản phẩm chiếm phần lớn: kiểm tra lại có đang bắt kho bảo quản làm việc của tủ cấp đông không.

Ứng dụng [Tải lạnh kho lạnh](/cong-cu/tai-nhiet-kho-lanh/) tính tách đủ sáu nhóm theo chương 24 ASHRAE và hiện bảng tỷ trọng; cách dùng xem bài [hướng dẫn](/bai-viet/huong-dan-tai-nhiet-kho-lanh/).
