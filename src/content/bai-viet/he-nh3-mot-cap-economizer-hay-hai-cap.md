---
title: Hệ NH₃ nhiệt độ thấp – một cấp có economizer hay hai cấp
description: Tỷ số nén là điểm xuất phát để chọn giữa máy trục vít một cấp có economizer và hệ hai cấp có bình trung gian. Ví dụ NH₃ bay hơi −35 °C, ngưng tụ 35 °C cho tỷ số nén khoảng 14,5.
loai: ky-thuat
ngayDang: 2026-12-10
canCu:
  - "ASHRAE Handbook – Refrigeration (2022), chương 2: Ammonia Refrigeration Systems (hệ một cấp có economizer, hệ hai cấp, bình trung gian)"
  - "Stoecker W.F. (1998). Industrial Refrigeration Handbook. McGraw-Hill (chương về hệ nhiều cấp và áp suất trung gian)"
  - "Thư viện CoolProp 6.6 (Bell và cộng sự, 2014) – áp suất bão hòa NH₃ trong ví dụ"
---

Khu cấp đông và kho đông sâu làm việc ở nhiệt độ bay hơi −35 đến −45 °C, trong khi nhiệt độ ngưng tụ ở miền Nam nước ta quanh 35 °C. Khoảng cách đó quá lớn cho một lần nén đơn giản. Có hai cách chia: máy nén trục vít một cấp có **economizer** (bộ tiết kiệm), hoặc **hệ hai cấp** với máy nén hạ áp, bình trung gian và máy nén cao áp.

## Bắt đầu từ tỷ số nén

Tỷ số nén là tỷ số áp suất tuyệt đối đầu đẩy trên đầu hút. Với NH₃ (áp suất bão hòa lấy từ CoolProp):

| Bay hơi / ngưng tụ | Áp suất hút | Áp suất đẩy | Tỷ số nén |
|---|---|---|---|
| −10 °C / 35 °C | 2,91 bar | 13,5 bar | khoảng 4,6 |
| −35 °C / 35 °C | 0,93 bar | 13,5 bar | khoảng 14,5 |
| −40 °C / 35 °C | 0,72 bar | 13,5 bar | khoảng 18,8 |

Tỷ số nén càng cao thì hiệu suất thể tích và hiệu suất nén càng giảm, nhiệt độ cuối tầm nén càng tăng. Với NH₃, nhiệt độ đẩy cao là vấn đề riêng vì môi chất này có nhiệt độ cuối tầm nén cao hơn nhiều so với các môi chất HFC ở cùng điều kiện. Máy piston gần như bắt buộc phải chia cấp khi tỷ số nén lớn; máy trục vít phun dầu chịu được tỷ số nén cao hơn vì dầu phun vào làm mát quá trình nén, nhưng hiệu suất vẫn giảm.

## Một cấp có economizer

Máy trục vít có cửa hút phụ ở giữa quá trình nén. Lỏng cao áp được làm quá lạnh trong bình economizer (hoặc bộ trao đổi nhiệt) bằng cách cho bay hơi một phần lỏng ở áp suất trung gian; hơi này hút vào cửa phụ.

- **Ưu điểm:** một máy, ít thiết bị, ít đường ống, điều khiển đơn giản.
- **Hạn chế:** áp suất trung gian do vị trí cửa phụ trên rô-to quyết định, thay đổi theo tải và theo van trượt điều chỉnh công suất. Khi máy chạy non tải, lợi ích của economizer giảm. Hiệu suất ở tỷ số nén cao vẫn kém hệ hai cấp.

## Hệ hai cấp

Máy hạ áp nén hơi từ áp suất bay hơi lên áp suất trung gian; hơi đẩy được làm mát trong **bình trung gian**, nơi lỏng cao áp cũng được tiết lưu xuống và làm quá lạnh; máy cao áp nén tiếp lên áp suất ngưng tụ.

- **Ưu điểm:** mỗi cấp làm việc ở tỷ số nén vừa phải, hiệu suất cao hơn; nhiệt độ đẩy thấp. Bình trung gian còn cấp lỏng cho các phụ tải ở mức nhiệt độ trung gian (ví dụ kho mát, nước lạnh chế biến), tận dụng được một mức nhiệt độ bay hơi thứ hai.
- **Hạn chế:** nhiều thiết bị, đường ống, van an toàn và điều khiển hơn; vốn đầu tư cao hơn.

## Chọn áp suất trung gian

Điểm khởi đầu thường dùng là **trung bình nhân** của áp suất hút và áp suất đẩy, p_m = √(p_hút · p_đẩy), cho tỷ số nén hai cấp xấp xỉ nhau. Ví dụ −35 °C / 35 °C cho p_m khoảng 3,5 bar, tương ứng nhiệt độ bão hòa khoảng −5 °C. Áp suất trung gian tối ưu thực tế lệch khỏi giá trị này tùy đặc tính từng máy nén và tùy có phụ tải ở mức trung gian hay không; chốt bằng phần mềm chọn máy của hãng cho cả hai cấp.

## Khi nào chọn cách nào

Không có ngưỡng chung cho mọi dự án, vì kết quả phụ thuộc giá điện, số giờ chạy và cấu hình phụ tải. Một cách làm thực tế:

1. Xác định các mức nhiệt độ bay hơi cần có (cấp đông, kho đông, kho mát, nước lạnh) và tải từng mức.
2. Tính tỷ số nén cho mức thấp nhất. Tỷ số càng lớn, lợi thế hiệu suất của hệ hai cấp càng rõ.
3. So hai phương án bằng **chi phí vòng đời**: điện năng theo số giờ chạy thực tế cộng vốn đầu tư, không chỉ so giá máy.
4. Nếu đã có phụ tải ở mức trung gian, hệ hai cấp thường có lợi vì bình trung gian phục vụ luôn mức đó.

Công cụ [Thiết kế hệ lạnh trung tâm NH₃](/cong-cu/thiet-ke-kho-lanh-nh3/) tính chu trình và chọn máy nén cho các mức nhiệt độ; các ứng dụng [Chọn máy nén MYCOM](/cong-cu/chon-may-nen-mycom/) và [GEA](/cong-cu/chon-may-nen-gea/) có dữ liệu máy một cấp và hai cấp để đối chiếu công suất.
