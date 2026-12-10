---
title: Sưởi nền kho đông – chống đóng băng đất và đội nền
description: Kho đông chạy liên tục dưới 0 °C sẽ làm đất bên dưới đóng băng dần, nền bị đội lên và nứt. Lớp cách nhiệt nền chỉ làm chậm quá trình này; nền kho đông cần nguồn nhiệt bên dưới.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), chương 23: Refrigerated-Facility Design (mục Floor Construction, Frost Heave)"
  - "ASHRAE Handbook – Refrigeration (2022), chương 24: Refrigerated-Facility Loads (truyền nhiệt qua nền)"
---

Một kho đông −25 °C có thể vận hành bình thường vài năm rồi bỗng nền bị nứt, cửa kẹt, kệ pallet nghiêng. Nguyên nhân thường gặp là **đội nền do đất đóng băng** (frost heave). Chương 23 sổ tay ASHRAE Refrigeration coi đây là yêu cầu bắt buộc khi thiết kế nền kho có nhiệt độ dưới 0 °C.

## Vì sao đất bị đóng băng

Lớp cách nhiệt nền làm giảm dòng nhiệt từ đất lên kho, nhưng không chặn hẳn. Kho chạy lạnh liên tục nên đất bên dưới mất nhiệt từng chút, nhiệt độ đất hạ dần qua nhiều tháng, nhiều năm. Khi mặt 0 °C đi xuống tới lớp đất ẩm, nước trong đất đóng băng. Nước còn được hút lên từ bên dưới, tạo thành các thấu kính băng lớn dần, đẩy nền lên. Đất càng mịn, càng ẩm, mực nước ngầm càng cao thì đội nền càng mạnh.

Cách nhiệt dày hơn chỉ **làm chậm** quá trình, không ngăn được nó. Vì vậy kho đông cần **nguồn nhiệt** đặt dưới lớp cách nhiệt, giữ đất trên 0 °C.

## Các cách sưởi nền

ASHRAE nêu các phương án sau:

| Phương án | Nguyên lý | Lưu ý |
|---|---|---|
| Ống thông gió dưới nền | Ống đặt trong lớp nền, không khí ngoài trời đi qua mang nhiệt vào | Hợp với khí hậu ấm quanh năm; phải giữ ống thông, chống nước và côn trùng; có thể thêm quạt |
| Ống chất lỏng ấm (glycol) | Glycol tuần hoàn trong ống dưới nền | Có thể dùng nhiệt thừa của hệ lạnh (nhiệt dầu, nhiệt ngưng tụ) nên chi phí vận hành thấp; cần bơm dự phòng |
| Cáp điện sưởi | Cáp điện trở đặt trong lớp vữa dưới cách nhiệt | Đơn giản, điều khiển dễ; tốn điện; nên có cáp dự phòng vì không thay được sau khi đổ nền |

Với khí hậu nóng ẩm như miền Nam, ống thông gió tự nhiên có thể đủ cho kho nhỏ, nhưng kho lớn, nền rộng thì không khí đi qua ống dài bị lạnh dần, đoạn giữa nền vẫn có thể xuống dưới 0 °C. Phương án glycol dùng nhiệt thừa thường hợp lý nhất cho hệ NH₃ có sẵn nguồn nhiệt này.

## Cấu tạo nền

Từ trên xuống, một nền kho đông thường có:

1. Lớp bê tông chịu lực, mặt sàn chịu mài mòn.
2. **Lớp chống thấm hơi** – đặt ở phía ấm của lớp cách nhiệt, tức là phía dưới, để hơi ẩm từ đất không đi vào cách nhiệt.
3. Lớp cách nhiệt chịu nén (tấm XPS hoặc tương đương), độ dày theo tính toán dòng nhiệt.
4. Lớp chứa ống hoặc cáp sưởi.
5. Lớp nền đá dăm, đất đầm chặt.

Lớp cách nhiệt và lớp chống thấm phải liên tục, nối kín với cách nhiệt vách ở chân tường. Cầu nhiệt ở chân cột, móng máy và hố thang nâng là nơi đất dễ đóng băng cục bộ.

## Giám sát

Đặt **cảm biến nhiệt độ** trong lớp nền ở nhiều vị trí, nhất là giữa nền và gần các cầu nhiệt, nối về hệ điều khiển. Nhiệt độ nền là thông số theo dõi dài hạn: một vị trí giảm dần qua các tháng là dấu hiệu ống tắc, bơm hỏng hoặc cáp đứt, cần xử lý trước khi đất đóng băng.

## Tính vào tải lạnh

Nhiệt từ hệ sưởi đi một phần lên kho qua lớp cách nhiệt, trở thành tải lạnh. Khi tính tải truyền nhiệt qua nền, lấy nhiệt độ phía dưới cách nhiệt theo nhiệt độ duy trì của lớp sưởi, không lấy nhiệt độ đất tự nhiên. Ứng dụng [Tải lạnh kho lạnh](/cong-cu/tai-nhiet-kho-lanh/) cho khai báo cách nhiệt nền riêng với vách và trần.
