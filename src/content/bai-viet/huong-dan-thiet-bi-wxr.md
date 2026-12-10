---
title: Hướng dẫn sử dụng Thiết bị WXR
description: Cách chọn dàn ngưng bay hơi theo nhiệt thải, nhiệt độ ngưng tụ và bầu ướt và tháp giải nhiệt theo lưu lượng nước trong ứng dụng WXR, đọc hệ số hiệu chỉnh và lập phiếu yêu cầu báo giá.
loai: huong-dan
congCu: thiet-bi-wxr
ngayDang: 2026-12-10
---

[Thiết bị WXR](/WXRselect/) giúp chọn dàn ngưng bay hơi, tháp giải nhiệt khép kín và chiller màng rơi WXR (Wanxiang Refrigeration) theo điều kiện thiết kế rồi lập phiếu yêu cầu báo giá.

Dữ liệu gồm 4 dòng sản phẩm:

| Dòng | Loại thiết bị | Tra theo |
|---|---|---|
| WXRB | Dàn ngưng bay hơi kiểu tấm | Nhiệt thải, nhiệt độ ngưng tụ, bầu ướt |
| WXRD | Dàn ngưng bay hơi kiểu ống (coil) | Nhiệt thải, nhiệt độ ngưng tụ, bầu ướt |
| WXC | Tháp giải nhiệt khép kín | Lưu lượng nước |
| WXR-FFDX | Chiller màng rơi | Năng suất lạnh theo môi chất R717 hoặc R134a |

## Bố cục

Hai tab: **Tra cứu** (chọn dòng sản phẩm, nhập điều kiện, xem thông số model) và **Báo cáo** (danh sách thiết bị đã chọn, xuất phiếu). Trên điện thoại hai tab nằm ở thanh dưới.

## Chọn dàn ngưng bay hơi

1. Ở tab **Tra cứu**, chọn dòng sản phẩm.
2. Nhập **Tổng nhiệt thải yêu cầu (kW)**, **Nhiệt độ ngưng tụ (°C)** và **Nhiệt độ bầu ướt không khí (°C)** thiết kế. Nhiệt thải là tổng năng suất lạnh, công suất máy nén và phần nhiệt dầu thải qua dàn ngưng; tính nhanh bằng máy tính nhiệt thải của [Sổ tay hệ thống lạnh](/cong-cu/so-tay-he-thong-lanh/).
3. Bấm **Tính & chọn model**. Nếu catalogue có bảng hệ số hiệu chỉnh, ứng dụng nội suy **hệ số hiệu chỉnh** theo cặp nhiệt độ ngưng tụ – bầu ướt, quy ra **tải hiệu chỉnh** rồi chọn model có nhiệt thải định mức đủ đáp ứng. Catalogue không có bảng hiệu chỉnh thì ứng dụng ghi rõ và chọn trực tiếp theo nhiệt thải.
4. Cặp nhiệt độ nằm ngoài bảng hiệu chỉnh thì ứng dụng báo không nội suy được; kiểm tra lại điều kiện đầu vào. Không model đơn nào đủ công suất thì cần ghép nhiều dàn.

Vì sao phải quy đổi theo nhiệt độ bầu ướt xem bài [Chọn dàn ngưng bay hơi theo nhiệt thải và nhiệt độ bầu ướt](/bai-viet/chon-dan-ngung-bay-hoi/).

## Chọn tháp giải nhiệt

Chọn dòng tháp, nhập **Lưu lượng nước yêu cầu (m³/h)**, ứng dụng đề xuất model có lưu lượng định mức đủ đáp ứng. Lưu lượng định mức trong catalogue gắn với một bộ điều kiện nhiệt độ nước vào – ra và nhiệt độ bầu ướt; điều kiện dự án khác thì phải hỏi hãng hiệu chỉnh.

## Chọn chiller màng rơi

Chọn dòng WXR-FFDX, chọn môi chất (R717 hoặc R134a) và nhập **Năng suất lạnh cần (kW)**; ghi thêm nhiệt độ bay hơi, nhiệt độ nước vào – ra của dự án để hãng xác nhận lại. Chiller màng rơi thường dùng làm lạnh nước gần 0 °C cho chế biến thực phẩm.

## Lập phiếu yêu cầu báo giá

1. Ở trang thông số của model đã chọn, nhập số lượng, bấm **Thêm vào báo cáo để hỏi giá**. Có thể ghi điều kiện thiết kế đã dùng để chọn model (công suất, nhiệt độ ngưng tụ, bầu ướt, lưu lượng) và yêu cầu phụ kiện, tùy chọn.
2. Tab **Báo cáo**: điền thông tin dự án, ghi chú, người lập, rồi **In / Lưu PDF**, xuất Word hoặc CSV. Phiếu hiện ngay trong ứng dụng, có nút **Quay lại ứng dụng**.
3. **Xuất dữ liệu / Nhập dữ liệu** ở tab Báo cáo để sao lưu hoặc chuyển máy.

Các bước chung xem bài [Lập phiếu yêu cầu báo giá thiết bị](/bai-viet/lap-phieu-yeu-cau-bao-gia-thiet-bi/).

## Lưu ý

Số liệu trích từ catalogue của hãng, chỉ để chọn sơ bộ và hỏi giá. Thông số cuối cùng (nhiệt thải, lưu lượng nước phun, công suất quạt, bơm, độ ồn, khối lượng vận hành) phải theo xác nhận của hãng hoặc nhà phân phối.
