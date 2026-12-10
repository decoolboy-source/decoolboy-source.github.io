// Mỗi công cụ là một repo riêng, chạy chung origin tại /<repo>/.
// `repo` phải ghi đúng chữ hoa/thường như bảng mục 6 của CLAUDE.md;
// scripts/check-links.mjs đối chiếu danh sách này với bảng đó khi build.
// `slug` là trang giới thiệu trên site chính (/cong-cu/<slug>/) — không trùng tên repo nào.
// Nội dung lấy từ README và giao diện của từng công cụ; không tự đặt thêm tính năng.
import type { IconName } from './icons';

import type { Lang } from './i18n';

export type ToolGroup = 'Tính toán' | 'Máy nén' | 'Giải nhiệt' | 'Bay hơi' | 'Sổ tay';

/** Thứ tự, tên đầy đủ và màu nhóm — dùng chung với ô icon app trong từng công cụ. */
export const GROUPS: { id: ToolGroup; label: string; labelEn: string; color: string }[] = [
  { id: 'Tính toán', label: 'Tính toán, thiết kế', labelEn: 'Calculation and design', color: '#4f46e5' },
  { id: 'Máy nén', label: 'Chọn máy nén', labelEn: 'Compressor selection', color: '#d0021b' },
  { id: 'Giải nhiệt', label: 'Thiết bị giải nhiệt', labelEn: 'Heat rejection equipment', color: '#d98a0b' },
  { id: 'Bay hơi', label: 'Thiết bị bay hơi, đá vảy, trao đổi nhiệt', labelEn: 'Evaporators, flake ice and heat exchangers', color: '#0e8fa3' },
  { id: 'Sổ tay', label: 'Sổ tay, tra cứu', labelEn: 'Handbooks and reference', color: '#0f766e' },
];
export const groupOf = (g: ToolGroup) => GROUPS.find((x) => x.id === g)!;

/** Phần tiếng Anh của một công cụ (trang /en/tools/<slugEn>/). */
export interface ToolEn {
  name: string;
  summary: string;
  features: string[];
  /** Bỏ trống thì dùng `basis` tiếng Việt (tên tiêu chuẩn, tài liệu vốn là tiếng Anh) */
  basis?: string[];
  note?: string;
  dataIO: string;
}

export interface Tool {
  repo: string;
  slug: string;
  /** Slug trang tiếng Anh /en/tools/<slugEn>/ */
  slugEn: string;
  /** Đường dẫn mở công cụ (tương đối với /<repo>/), mặc định trang gốc của repo */
  entry?: string;
  name: string;
  /** Nhóm theo chuẩn giao diện chung (CHUAN_UI_UX.md mục 2.1) — quyết định màu ô icon */
  group: ToolGroup;
  /** Icon Lucide của công cụ (CHUAN_UI_UX.md mục 5), giống icon trên thanh trên của app */
  icon: IconName;
  summary: string;
  features: string[];
  /** Căn cứ tính toán hoặc nguồn dữ liệu, theo ghi chú trong chính công cụ */
  basis: string[];
  /** Lưu ý riêng về phạm vi/độ chính xác */
  note?: string;
  dataIO: string;
  en: ToolEn;
}

export const TOOLS: Tool[] = [
  {
    repo: 'CSHLCaculator',
    slug: 'tai-nhiet-kho-lanh',
    slugEn: 'cold-room-heat-load',
    name: 'Tải lạnh kho lạnh',
    group: 'Tính toán',
    icon: 'warehouse',
    summary: 'Tính tải nhiệt kho lạnh, kèm thư viện tính chất sản phẩm thực phẩm, xuất báo cáo PDF và Excel.',
    features: [
      'Ba dạng mặt bằng kho: chữ nhật, khuyết góc 6 cạnh, chữ U 8 cạnh.',
      'Mẫu loại kho có sẵn: kho thấp chất tay, kho cao kệ pallet, kho tự động (ASRS), hành lang lạnh — tự điền chiều cao, sức chứa, dàn lạnh, xe nâng, cửa.',
      'Cơ sở dữ liệu tích hợp: hơn 230 sản phẩm có ghi nguồn, vật liệu cách nhiệt, khí hậu 63 tỉnh thành, loại cửa và xe nâng; sửa được ngay trong app.',
      'Kết quả cập nhật ngay khi đổi thông số, kèm chẩn đoán PASS/FAIL.',
      'Quản lý nhiều dự án, nhiều phòng trong một dự án; xuất báo cáo PDF và Excel có mục tiêu chuẩn áp dụng.',
      'Song ngữ Việt – Anh.',
    ],
    basis: [
      'ASHRAE Handbook — Refrigeration (2018/2022), chương 23–24',
      'Gosney & Olama (1975) — tải xâm nhập qua cửa (Institute of Refrigeration, Vol. 72)',
      'Minnesota Technical Reference Manual / ASHRAE — hệ số Df',
      'FAO/IIR — tỷ lệ thể tích net/gross',
      'QCVN 02:2022/BXD — số liệu khí hậu 63 tỉnh thành',
    ],
    dataIO: 'Menu ⋯ → Cài đặt → Sao lưu & khôi phục dữ liệu: xuất/nhập toàn bộ dự án, phòng đã tính và cơ sở dữ liệu.',
    en: {
      name: 'Cold room heat load',
      summary: 'Calculates the refrigeration load of cold rooms with a built-in food product property library, and exports PDF and Excel reports.',
      features: [
        'Three room plan shapes: rectangle, 6-sided L-shape and 8-sided U-shape.',
        'Room type presets: low hand-stacked store, high-bay pallet racking, automated store (AS/RS) and cold corridor — fills in height, capacity, air coolers, forklifts and doors.',
        'Built-in database: more than 230 products with sources, insulation materials, climate data for 63 Vietnamese provinces, door and forklift types; editable in the app.',
        'Results update as soon as an input changes, with automatic PASS/FAIL checks.',
        'Several projects and several rooms per project; PDF and Excel reports list the standards applied.',
        'Vietnamese and English interface.',
      ],
      basis: [
        'ASHRAE Handbook — Refrigeration (2018/2022), chapters 23–24',
        'Gosney & Olama (1975) — door infiltration load (Institute of Refrigeration, Vol. 72)',
        'Minnesota Technical Reference Manual / ASHRAE — door flow factor Df',
        'FAO/IIR — net/gross volume ratio',
        'QCVN 02:2022/BXD — climate data for 63 provinces of Vietnam',
      ],
      dataIO: 'Menu ⋯ → Settings → Backup & restore: export/import all projects, calculated rooms and the database.',
    },
  },
  {
    repo: 'IrsWorkflows',
    slug: 'thiet-ke-kho-lanh-nh3',
    slugEn: 'nh3-central-refrigeration-design',
    entry: 'Hub_Shell.html',
    name: 'Thiết kế hệ lạnh trung tâm NH₃',
    group: 'Tính toán',
    icon: 'workflow',
    summary: 'Thiết kế hệ lạnh trung tâm NH₃ theo 4 trạm nối liền: chu trình lạnh NH₃, chọn cỡ bình NH₃, kiểm bền bình áp lực và khái toán chi phí.',
    features: [
      'Trạm 1 · Chu trình lạnh NH₃: chu trình lạnh, máy nén, dàn ngưng, thiết bị phụ; quản lý nhiều dự án.',
      'Trạm 2 · Chọn cỡ bình NH₃: kích thước sơ bộ bình chứa, bình trung gian, economizer.',
      'Trạm 3 · Kiểm bền bình áp lực: kiểm bền cơ khí (ASME/TCVN), nozzle, áp suất ngoài.',
      'Trạm 4 · Khái toán chi phí: BOQ, chi phí đầu tư và vận hành.',
      'Tính xong ở trạm trước, dữ liệu tự chuyển sang trạm sau; mỗi trạm vẫn dùng độc lập được.',
    ],
    basis: [
      'Mỗi trạm ghi căn cứ ngay trong giao diện và trong báo cáo xuất ra',
      'Trạm 3: kiểm bền theo ASME và TCVN (xem chi tiết trong trạm)',
    ],
    dataIO: 'Hub → Dự án: "Sao lưu ngay" và "Khôi phục từ file sao lưu" cho cả 4 trạm.',
    en: {
      name: 'NH₃ central refrigeration system design',
      summary: 'Designs a central ammonia refrigeration system in four linked stations: NH₃ cycle, NH₃ vessel sizing, pressure vessel strength check and cost estimate.',
      features: [
        'Station 1 · NH₃ cycle: refrigeration cycle, compressors, condensers and auxiliary equipment; multiple projects.',
        'Station 2 · NH₃ vessel sizing: preliminary size of receivers, intermediate vessels and economizers.',
        'Station 3 · Pressure vessel check: mechanical strength (ASME/TCVN), nozzles and external pressure.',
        'Station 4 · Cost estimate: bill of quantities, capital and operating cost.',
        'Results pass automatically from one station to the next; each station can still be used on its own.',
      ],
      basis: [
        'Each station states its basis in the interface and in its exported report',
        'Station 3: strength check to ASME and TCVN (see the station for details)',
      ],
      dataIO: 'Hub → Projects: “Back up now” and “Restore from backup file” for all four stations.',
    },
  },
  {
    repo: 'VESSELcalc',
    slug: 'tinh-ben-binh-ap-luc',
    slugEn: 'pressure-vessel-calculator',
    name: 'Tính bền & thể tích bình áp lực',
    group: 'Tính toán',
    icon: 'cylinder',
    summary: 'Tính nhanh chiều dày vỏ và đầu bình áp lực, thể tích theo mức lỏng, bảng hiệu chuẩn, khối lượng và tôn cần mua cho bình đứng hoặc bình nằm.',
    features: [
      'Bốn kiểu đầu bình: elip 2:1, chỏm cầu F&D, bán cầu, phẳng; nhập đường kính trong hoặc ngoài, chiều dài tổng thể hoặc thân T–T.',
      'Chiều dày yêu cầu vỏ và đầu, tự chọn tôn thương mại, áp suất cho phép và hệ số sử dụng theo tôn chọn; diễn giải công thức thay số.',
      'Tính đến ăn mòn, dung sai âm của tôn, độ mỏng khi dập đầu và áp thủy tĩnh cột lỏng; kiểm tra thử áp lực thủy lực.',
      'Thể tích theo mức lỏng (kéo thanh trượt trên hình vẽ), tìm mức lỏng theo % thể tích, bảng hiệu chuẩn xuất CSV.',
      'Khối lượng rỗng, vận hành, đầy nước; số tấm tôn vỏ, phôi đầu bình, diện tích sơn – cách nhiệt.',
      'Báo cáo A4 in hoặc lưu PDF; cảnh báo nhiệt độ thấp, vượt phạm vi công thức, bình thuộc diện kiểm định.',
    ],
    basis: [
      'TCVN 8366:2010 (phương pháp GOST 14249) — vỏ trụ, đầu elip, bán cầu, phẳng',
      'ASME BPVC Section VIII Div.1 — UG-27, UG-32/Appendix 1-4, UG-34, UG-99',
      'QCVN 01:2008/BLĐTBXH — áp suất thử thủy lực',
    ],
    note: 'Tính sơ bộ: chưa gồm lỗ khoét và gia cường, áp suất ngoài/chân không, gối đỡ, tải gió và động đất. Bản kiểm bền đầy đủ (có nozzle, áp suất ngoài) là Trạm 3 · Kiểm bền bình áp lực của công cụ Thiết kế hệ lạnh trung tâm NH₃.',
    dataIO: 'Nút "Lưu" / "Mở" trên thanh trên: xuất và nhập file .json; trình duyệt tự nhớ lần nhập gần nhất.',
    en: {
      name: 'Pressure vessel strength & volume',
      summary: 'Quick calculation of shell and head thickness, volume by liquid level, calibration table, weight and plate quantity for vertical or horizontal pressure vessels.',
      features: [
        'Four head types: 2:1 ellipsoidal, torispherical (F&D), hemispherical and flat; inside or outside diameter, overall or tangent-to-tangent length.',
        'Required shell and head thickness, automatic commercial plate selection, maximum allowable pressure and utilisation for the chosen plate, with the formulas shown step by step.',
        'Allows for corrosion, negative plate tolerance, thinning during head forming and liquid static head; checks the hydrostatic test.',
        'Volume by liquid level (drag the slider on the drawing), level for a given volume %, calibration table exported to CSV.',
        'Empty, operating and full-of-water weight; number of shell plates, head blanks, painting and insulation area.',
        'A4 report to print or save as PDF; warnings for low temperature, formula limits and vessels subject to statutory inspection.',
      ],
      basis: [
        'TCVN 8366:2010 (GOST 14249 method) — cylindrical shell, ellipsoidal, hemispherical and flat heads',
        'ASME BPVC Section VIII Div.1 — UG-27, UG-32/Appendix 1-4, UG-34, UG-99',
        'QCVN 01:2008/BLĐTBXH — hydrostatic test pressure',
      ],
      note: 'Preliminary only: openings and reinforcement, external pressure/vacuum, supports, wind and seismic loads are not included. The full check (with nozzles and external pressure) is Station 3 · Pressure vessel check of the NH₃ central refrigeration system design tool.',
      dataIO: '“Save” / “Open” buttons on the top bar export and import a .json file; the browser also remembers the last input.',
    },
  },
  {
    repo: 'ACHLCaculation',
    slug: 'tai-nhiet-hvac',
    slugEn: 'cleanroom-data-center-cooling-load',
    name: 'Tải lạnh điều hòa phòng sạch, data center',
    group: 'Tính toán',
    icon: 'server',
    summary: 'Tính tải nhiệt, lưu lượng gió, ống gió và chọn thiết bị cho phòng sạch, trung tâm dữ liệu và phòng điện.',
    features: [
      'Ba loại không gian: phòng sạch (cleanroom), trung tâm dữ liệu (data center), phòng điện – tủ điện.',
      'Tính tải nhiệt, lưu lượng gió, bù áp qua khe cửa, kích thước ống gió và nhánh ống.',
      'Chọn thiết bị (AHU, FCU, PAU…) và lập bảng thiết bị.',
      'Xuất báo cáo PDF và Excel; song ngữ Việt – Anh.',
      'Công thức lõi có bộ kiểm thử tự động chạy mỗi lần cập nhật.',
    ],
    basis: [
      'ASHRAE Handbook — Fundamentals 2021',
      'ASHRAE 62.1-2022 (thông gió) và ASHRAE 170-2021 (cơ sở y tế)',
      'EU GMP Annex 1 (phòng sạch)',
      'TCVN 5687:2010 và QCVN 02:2022/BXD',
    ],
    dataIO: 'Tab Cơ sở dữ liệu → Export / Import dữ liệu dự án: xuất/nhập dự án và cài đặt (không kèm API key).',
    en: {
      name: 'Cleanroom & data center cooling load',
      summary: 'Calculates cooling load, airflow, ductwork and equipment selection for cleanrooms, data centers and electrical rooms.',
      features: [
        'Three space types: cleanroom, data center, electrical room / switchgear room.',
        'Cooling load, airflow, pressurisation leakage through door gaps, main and branch duct sizes.',
        'Equipment selection (AHU, FCU, PAU…) and equipment schedule.',
        'PDF and Excel reports; Vietnamese and English interface.',
        'Core formulas are covered by an automated test suite that runs on every update.',
      ],
      basis: [
        'ASHRAE Handbook — Fundamentals 2021',
        'ASHRAE 62.1-2022 (ventilation) and ASHRAE 170-2021 (health care facilities)',
        'EU GMP Annex 1 (cleanrooms)',
        'TCVN 5687:2010 and QCVN 02:2022/BXD',
      ],
      dataIO: 'Database tab → Export / Import project data (API keys are not included).',
    },
  },
  {
    repo: 'MYCOMselect',
    slug: 'chon-may-nen-mycom',
    slugEn: 'mycom-compressor-selection',
    name: 'Chọn máy nén MYCOM',
    group: 'Máy nén',
    icon: 'gauge-l',
    summary: 'Chọn máy nén trục vít MYCOM (Mayekawa) theo điều kiện vận hành, tra lượng dầu nạp, lập phiếu yêu cầu báo giá.',
    features: [
      '10 series máy nén trục vít MYCOM một cấp và hai cấp (N160VLD … N250VSD, 2016LSC, 2520LSC), môi chất NH3.',
      'Lọc theo môi chất → nhiệt độ ngưng tụ → nhiệt độ bay hơi; tra theo model hoặc theo năng suất lạnh.',
      'Lượng dầu nạp mỗi bộ máy (có và không có economizer) ngay trong kết quả; màn hình Dầu nạp với bảng 24 model.',
      'Tab Sổ tay: đọc tên model, giới hạn vận hành, dầu bôi trơn, lịch bảo dưỡng và máy tính mốc bảo trì, checklist chạy thử.',
      'Giỏ chọn thiết bị, thông tin dự án, điều kiện thương mại; xuất phiếu yêu cầu báo giá dạng CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn máy'],
    dataIO: 'Trang Báo cáo: xuất/nhập phiếu dự án (thiết bị đã chọn, thông tin dự án).',
    en: {
      name: 'MYCOM compressor selection',
      summary: 'Selects MYCOM (Mayekawa) screw compressors by operating conditions, shows oil charge and builds a request for quotation.',
      features: [
        '10 single- and two-stage MYCOM screw compressor series (N160VLD … N250VSD, 2016LSC, 2520LSC), refrigerant NH3.',
        'Filter by refrigerant → condensing temperature → evaporating temperature; search by model or by cooling capacity.',
        'Oil charge per unit (with and without economizer) in the result, plus an Oil charge screen covering 24 models.',
        'Handbook tab: model designation, operating limits, lubrication, maintenance schedule and running-hours calculator, commissioning checklist.',
        'Selection basket, project information and commercial terms; request for quotation exported as CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting a compressor'],
      dataIO: 'Report page: export/import the project file (selected equipment, project information).',
    },
  },
  {
    repo: 'BITZERselect',
    slug: 'chon-may-nen-bitzer',
    slugEn: 'bitzer-compressor-selection',
    name: 'Chọn máy nén BITZER',
    group: 'Máy nén',
    icon: 'gauge-l',
    summary: 'Chọn máy nén BITZER (HyperPAC) theo điều kiện vận hành, lập phiếu yêu cầu báo giá.',
    features: [
      '87 model HyperPAC (HP402 … HP604), môi chất R134a, R404A.',
      'Lọc theo môi chất → nhiệt độ ngưng tụ → nhiệt độ bay hơi; tra theo model hoặc theo năng suất lạnh.',
      'Tab Sổ tay: đọc tên model, tùy chọn, bảng thông số điện – dầu – bình chứa, mô-đun bảo vệ IQ CM-RC-02.',
      'Giỏ chọn thiết bị, thông tin dự án, điều kiện thương mại; xuất phiếu yêu cầu báo giá CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập phiếu dự án (thiết bị đã chọn, thông tin dự án).',
    en: {
      name: 'BITZER compressor selection',
      summary: 'Selects BITZER compressors (HyperPAC packs) by operating conditions and builds a request for quotation.',
      features: [
        '87 HyperPAC models (HP402 … HP604), refrigerants R134a and R404A.',
        'Filter by refrigerant → condensing temperature → evaporating temperature; search by model or by cooling capacity.',
        'Handbook tab: model designation, options, electrical/oil/receiver data and the IQ CM-RC-02 protection module.',
        'Selection basket, project information and commercial terms; request for quotation as CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the project file (selected equipment, project information).',
    },
  },
  {
    repo: 'GEAselect',
    slug: 'chon-may-nen-gea',
    slugEn: 'gea-compressor-selection',
    name: 'Chọn máy nén GEA',
    group: 'Máy nén',
    icon: 'gauge-l',
    summary: 'Chọn máy nén GEA Grasso theo điều kiện vận hành, lập phiếu yêu cầu báo giá.',
    features: [
      '20 model Grasso (dòng M, LT), môi chất R717 (NH3), R744 (CO2).',
      'Lọc theo môi chất → nhiệt độ ngưng tụ → nhiệt độ bay hơi; tra theo model hoặc theo năng suất lạnh.',
      'Tab Sổ tay: mã model và thể tích quét, giới hạn vận hành, áp suất dầu, checklist khởi động lần đầu, chọn dầu.',
      'Giỏ chọn thiết bị, thông tin dự án, điều kiện thương mại; xuất phiếu yêu cầu báo giá CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập phiếu dự án (thiết bị đã chọn, thông tin dự án).',
    en: {
      name: 'GEA compressor selection',
      summary: 'Selects GEA Grasso compressors by operating conditions and builds a request for quotation.',
      features: [
        '20 Grasso models (M and LT series), refrigerants R717 (NH3) and R744 (CO2).',
        'Filter by refrigerant → condensing temperature → evaporating temperature; search by model or by cooling capacity.',
        'Handbook tab: model code and swept volume, operating limits, oil pressure, first start-up checklist, oil selection.',
        'Selection basket, project information and commercial terms; request for quotation as CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the project file (selected equipment, project information).',
    },
  },
  {
    repo: 'PANASONICselect',
    slug: 'chon-may-nen-panasonic',
    slugEn: 'panasonic-compressor-selection',
    name: 'Chọn máy nén Panasonic',
    group: 'Máy nén',
    icon: 'gauge-l',
    summary: 'Chọn máy nén Panasonic (OCU) theo điều kiện vận hành, lập phiếu yêu cầu báo giá.',
    features: [
      '16 model OCU, môi chất R404A, R22.',
      'Lọc theo môi chất → nhiệt độ ngưng tụ → nhiệt độ bay hơi; tra theo model hoặc theo năng suất lạnh.',
      'Tab Sổ tay: tên model, phạm vi vận hành, đi ống và nạp dầu, mã lỗi bo mạch E00–E07, checklist khi chạy, bảo trì.',
      'Giỏ chọn thiết bị, thông tin dự án, điều kiện thương mại; xuất phiếu yêu cầu báo giá CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập phiếu dự án (thiết bị đã chọn, thông tin dự án).',
    en: {
      name: 'Panasonic compressor selection',
      summary: 'Selects Panasonic condensing units (OCU) by operating conditions and builds a request for quotation.',
      features: [
        '16 OCU models, refrigerants R404A and R22.',
        'Filter by refrigerant → condensing temperature → evaporating temperature; search by model or by cooling capacity.',
        'Handbook tab: model name, operating range, piping and oil charging, controller error codes E00–E07, running checklist, maintenance.',
        'Selection basket, project information and commercial terms; request for quotation as CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the project file (selected equipment, project information).',
    },
  },
  {
    repo: 'COPELANDselect',
    slug: 'chon-may-nen-copeland',
    slugEn: 'copeland-compressor-selection',
    name: 'Chọn máy nén Copeland',
    group: 'Máy nén',
    icon: 'gauge-l',
    summary: 'Chọn máy nén Copeland (ZX) theo điều kiện vận hành, lập phiếu yêu cầu báo giá.',
    features: [
      '37 model ZX / ZXLD, môi chất R404A, R407F, R448A/R449A.',
      'Lọc theo môi chất → nhiệt độ ngưng tụ → nhiệt độ bay hơi; tra theo model hoặc theo năng suất lạnh.',
      'Tab Sổ tay: mã model và mã điện, bảng công suất ZX, các bản ZX Digital, biến tần, microchannel, checklist khởi động, cách tính quá nhiệt – quá lạnh.',
      'Giỏ chọn thiết bị, thông tin dự án, điều kiện thương mại; xuất phiếu yêu cầu báo giá CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập phiếu dự án (thiết bị đã chọn, thông tin dự án).',
    en: {
      name: 'Copeland compressor selection',
      summary: 'Selects Copeland condensing units (ZX) by operating conditions and builds a request for quotation.',
      features: [
        '37 ZX / ZXLD models, refrigerants R404A, R407F and R448A/R449A.',
        'Filter by refrigerant → condensing temperature → evaporating temperature; search by model or by cooling capacity.',
        'Handbook tab: model and electrical codes, ZX capacity tables, ZX Digital, inverter and microchannel versions, start-up checklist, superheat and subcooling.',
        'Selection basket, project information and commercial terms; request for quotation as CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the project file (selected equipment, project information).',
    },
  },
  {
    repo: 'WXRselect',
    slug: 'thiet-bi-wxr',
    slugEn: 'wxr-equipment',
    name: 'Thiết bị WXR',
    group: 'Giải nhiệt',
    icon: 'wind-l',
    summary: 'Dàn ngưng bay hơi, tháp giải nhiệt khép kín và chiller màng rơi WXR trong một app, chung một phiếu báo giá.',
    features: [
      'Dàn ngưng bay hơi kiểu tấm WXRB và kiểu ống WXRD; tháp giải nhiệt khép kín WXC.',
      'Chiller màng rơi WXR-FFDX: chọn model theo môi chất (R717/R134a) và năng suất lạnh.',
      'Chọn model theo công suất/lưu lượng; dàn ngưng có hiệu chỉnh theo nhiệt độ ngưng tụ và nhiệt độ bầu ướt (nội suy bảng catalogue) nếu catalogue có bảng hiệu chỉnh.',
      'Danh sách báo giá kèm thông tin dự án; xuất CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập danh sách thiết bị và thông tin dự án.',
    en: {
      name: 'WXR equipment',
      summary: 'WXR evaporative condensers, closed-circuit cooling towers and falling-film chillers in one app, on a single quotation list.',
      features: [
        'Plate-type evaporative condensers WXRB and coil-type WXRD; closed-circuit cooling towers WXC.',
        'Falling-film chillers WXR-FFDX: model by refrigerant (R717/R134a) and cooling capacity.',
        'Model selection by capacity/flow; condensers are corrected for condensing and wet-bulb temperature (interpolated from the catalogue tables) where the catalogue provides correction tables.',
        'Quotation list with project information; export to CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the equipment list and project information.',
    },
  },
  {
    repo: 'HENGANselect',
    slug: 'thiet-bi-heng-an',
    slugEn: 'heng-an-equipment',
    name: 'Thiết bị Heng An',
    group: 'Giải nhiệt',
    icon: 'wind-l',
    summary: 'Dàn ngưng bay hơi và tháp giải nhiệt khép kín Heng An.',
    features: [
      'Dàn ngưng bay hơi ZHX (phức hợp lưu), ZNX (ngược dòng); tháp giải nhiệt khép kín BHX, BNX; mỗi dòng có bảng catalogue quốc tế và nội địa.',
      'Chọn model theo công suất/lưu lượng; dàn ngưng có hiệu chỉnh theo nhiệt độ ngưng tụ và nhiệt độ bầu ướt (nội suy bảng catalogue) nếu catalogue có bảng hiệu chỉnh.',
      'Danh sách báo giá kèm thông tin dự án; xuất CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập danh sách thiết bị và thông tin dự án.',
    en: {
      name: 'Heng An equipment',
      summary: 'Heng An evaporative condensers and closed-circuit cooling towers.',
      features: [
        'Evaporative condensers ZHX (combined flow) and ZNX (counterflow); closed-circuit cooling towers BHX and BNX, in international and domestic catalogue versions.',
        'Model selection by capacity/flow; condensers are corrected for condensing and wet-bulb temperature (interpolated from the catalogue tables) where the catalogue provides correction tables.',
        'Quotation list with project information; export to CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the equipment list and project information.',
    },
  },
  {
    repo: 'OCEANBLUEselect',
    slug: 'thiet-bi-oceanblue',
    slugEn: 'oceanblue-equipment',
    name: 'Thiết bị OceanBlue',
    group: 'Giải nhiệt',
    icon: 'wind-l',
    summary: 'Dàn ngưng bay hơi OceanBlue.',
    features: [
      'Dàn ngưng bay hơi ECB (dòng chéo), ECE (ngược dòng), ECBP (kiểu tấm).',
      'Chọn model theo công suất/lưu lượng; dàn ngưng có hiệu chỉnh theo nhiệt độ ngưng tụ và nhiệt độ bầu ướt (nội suy bảng catalogue) nếu catalogue có bảng hiệu chỉnh.',
      'Danh sách báo giá kèm thông tin dự án; xuất CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập danh sách thiết bị và thông tin dự án.',
    en: {
      name: 'OceanBlue equipment',
      summary: 'OceanBlue evaporative condensers.',
      features: [
        'Evaporative condensers ECB (crossflow), ECE (counterflow) and ECBP (plate type).',
        'Model selection by capacity; corrected for condensing and wet-bulb temperature (interpolated from the catalogue tables) where the catalogue provides correction tables.',
        'Quotation list with project information; export to CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the equipment list and project information.',
    },
  },
  {
    repo: 'EVAPCOselect',
    slug: 'thiet-bi-evapco',
    slugEn: 'evapco-equipment',
    name: 'Thiết bị EVAPCO',
    group: 'Giải nhiệt',
    icon: 'wind-l',
    summary: 'Dàn ngưng bay hơi và tháp giải nhiệt khép kín EVAPCO.',
    features: [
      'Dàn ngưng bay hơi ATC-E và C-ATC (container hóa); tháp giải nhiệt khép kín C-ATW.',
      'Chọn model theo công suất/lưu lượng; dàn ngưng có hiệu chỉnh theo nhiệt độ ngưng tụ và nhiệt độ bầu ướt (nội suy bảng catalogue) nếu catalogue có bảng hiệu chỉnh.',
      'Danh sách báo giá kèm thông tin dự án; xuất CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập danh sách thiết bị và thông tin dự án.',
    en: {
      name: 'EVAPCO equipment',
      summary: 'EVAPCO evaporative condensers and closed-circuit cooling towers.',
      features: [
        'Evaporative condensers ATC-E and containerised C-ATC; containerised closed-circuit cooling towers C-ATW.',
        'Model selection by capacity/flow; condensers are corrected for condensing and wet-bulb temperature (interpolated from the catalogue tables) where the catalogue provides correction tables.',
        'Quotation list with project information; export to CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the equipment list and project information.',
    },
  },
  {
    repo: 'BACselect',
    slug: 'thiet-bi-bac',
    slugEn: 'bac-equipment',
    name: 'Thiết bị BAC',
    group: 'Giải nhiệt',
    icon: 'wind-l',
    summary: 'Dàn ngưng bay hơi Baltimore Aircoil (BAC).',
    features: [
      'Dàn ngưng bay hơi CXV, VXC và CXV-T nhiều mô-đun.',
      'Chọn model theo công suất/lưu lượng; dàn ngưng có hiệu chỉnh theo nhiệt độ ngưng tụ và nhiệt độ bầu ướt (nội suy bảng catalogue) nếu catalogue có bảng hiệu chỉnh.',
      'Danh sách báo giá kèm thông tin dự án; xuất CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập danh sách thiết bị và thông tin dự án.',
    en: {
      name: 'BAC equipment',
      summary: 'Baltimore Aircoil (BAC) evaporative condensers.',
      features: [
        'Evaporative condensers CXV, VXC and multi-module CXV-T.',
        'Model selection by capacity; corrected for condensing and wet-bulb temperature (interpolated from the catalogue tables) where the catalogue provides correction tables.',
        'Quotation list with project information; export to CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the equipment list and project information.',
    },
  },
  {
    repo: 'LIANGCHIselect',
    slug: 'thiet-bi-liang-chi',
    slugEn: 'liang-chi-equipment',
    name: 'Thiết bị Liang Chi',
    group: 'Giải nhiệt',
    icon: 'wind-l',
    summary: 'Tháp giải nhiệt Liang Chi.',
    features: [
      'Tháp giải nhiệt LVN (dòng chảy ngược) và LBC (dạng tròn); chọn model theo lưu lượng.',
      'Danh sách báo giá kèm thông tin dự án; xuất CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo: xuất/nhập danh sách thiết bị và thông tin dự án.',
    en: {
      name: 'Liang Chi equipment',
      summary: 'Liang Chi cooling towers.',
      features: [
        'Cooling towers LVN (counterflow) and LBC (round type); model selection by water flow.',
        'Quotation list with project information; export to CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page: export/import the equipment list and project information.',
    },
  },
  {
    repo: 'SNOWKEYselect',
    slug: 'thiet-bi-snowkey',
    slugEn: 'snowkey-equipment',
    name: 'Thiết bị Snowkey',
    group: 'Bay hơi',
    icon: 'snowflake',
    summary: 'Máy đá vảy, silo trữ đá, hệ vận chuyển và cân đá, dàn ngưng bay hơi Snowkey.',
    features: [
      'Bốc hơi đá vảy, máy đá vảy hoàn chỉnh, máy on-board (SFM).',
      'Silo trữ đá AIS/BIS/CIS/DIS, vận chuyển vít tải TSL / khí nén ID, cân đá LWT/QWT.',
      'Dàn ngưng bay hơi SEC, SLC, VC, SVC.',
      'Nhập công suất/sức chứa cần → tìm model nhỏ nhất đủ đáp ứng.',
      'Lập phiếu yêu cầu báo giá (RFQ) nhiều thiết bị; xuất CSV, PDF, Word.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo → Sao lưu dữ liệu: xuất/nhập phiếu dự án.',
    en: {
      name: 'Snowkey equipment',
      summary: 'Snowkey flake ice machines, ice storage silos, ice conveying and weighing systems, and evaporative condensers.',
      features: [
        'Flake ice evaporators, complete flake ice machines and on-board machines (SFM).',
        'Ice silos AIS/BIS/CIS/DIS, screw conveying TSL / pneumatic conveying ID, ice weighing LWT/QWT.',
        'Evaporative condensers SEC, SLC, VC and SVC.',
        'Enter the required capacity → the smallest model that meets it is found.',
        'Request for quotation (RFQ) with several items; export to CSV, PDF or Word.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page → Data backup: export/import the project file.',
    },
  },
  {
    repo: 'GENEGLACEselect',
    slug: 'thiet-bi-geneglace',
    slugEn: 'geneglace-equipment',
    name: 'Thiết bị GENEGLACE',
    group: 'Bay hơi',
    icon: 'snowflake',
    summary: 'Máy tạo đá vảy GENEGLACE F600 / F800 / F900 / F2000.',
    features: [
      'Chọn dòng máy + biến thể (ABF/SBF, ±NH3) để xem kích thước, kết nối, PED.',
      'Chọn môi chất + tần số + công suất mong muốn để tra bảng thông số vận hành.',
      'Lập phiếu yêu cầu báo giá (RFQ) nhiều thiết bị; xuất CSV, PDF, Word.',
      'Giao diện hiện chỉ có tiếng Việt.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo → Sao lưu dữ liệu: xuất/nhập phiếu dự án.',
    en: {
      name: 'GENEGLACE equipment',
      summary: 'GENEGLACE flake ice generators F600 / F800 / F900 / F2000.',
      features: [
        'Choose a model and variant (ABF/SBF, ±NH3) to see dimensions, connections and PED data.',
        'Choose refrigerant, supply frequency and required capacity to look up the operating data table.',
        'Request for quotation (RFQ) with several items; export to CSV, PDF or Word.',
        'Interface in Vietnamese only.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page → Data backup: export/import the project file.',
    },
  },
  {
    repo: 'THERMOWAVEselect',
    slug: 'thiet-bi-thermowave',
    slugEn: 'thermowave-equipment',
    name: 'Thiết bị Thermowave',
    group: 'Bay hơi',
    icon: 'snowflake',
    summary: 'Bộ trao đổi nhiệt dạng tấm Thermowave thermolineVario.',
    features: [
      'Gasketed, Modul Welded, Standardized (Frame L).',
      'Nhập diện tích trao đổi nhiệt cần → tìm khung phù hợp.',
      'Lập phiếu yêu cầu báo giá (RFQ) nhiều thiết bị; xuất CSV, PDF, Word.',
      'Giao diện hiện chỉ có tiếng Việt.',
    ],
    basis: ['Dữ liệu trích từ catalogue của hãng; đối chiếu catalogue gốc trước khi chọn thiết bị'],
    dataIO: 'Trang Báo cáo → Sao lưu dữ liệu: xuất/nhập phiếu dự án.',
    en: {
      name: 'Thermowave equipment',
      summary: 'Thermowave thermolineVario plate heat exchangers.',
      features: [
        'Gasketed, Modul Welded and Standardized (Frame L) versions.',
        'Enter the required heat transfer area → a suitable frame is found.',
        'Request for quotation (RFQ) with several items; export to CSV, PDF or Word.',
        'Interface in Vietnamese only.',
      ],
      basis: ['Data taken from the manufacturer\'s catalogue; check the original catalogue before selecting equipment'],
      dataIO: 'Report page → Data backup: export/import the project file.',
    },
  },
  {
    repo: 'RefHandbook',
    slug: 'so-tay-he-thong-lanh',
    slugEn: 'refrigeration-handbook',
    name: 'Sổ tay hệ thống lạnh',
    group: 'Sổ tay',
    icon: 'book-open',
    summary: 'Sổ tay kiến thức dùng chung cho mọi hãng thiết bị: nhiệt thải và cỡ dàn ngưng, áp suất ngưng cao, nước dàn ngưng, NH3 lượng nạp thấp, trao đổi nhiệt tấm.',
    features: [
      'Máy tính nhiệt thải ra dàn ngưng và năng suất danh định cần chọn theo nhiệt độ ngưng, bầu ướt (bảng hệ số R717 và HFC); lấy số từ giỏ chọn của các app máy nén MYCOM, BITZER, GEA, Copeland, Panasonic.',
      'Bảng tìm nguyên nhân áp suất ngưng cao phía dàn ngưng, bảng áp suất bão hòa NH3 để kiểm tra khí không ngưng.',
      'Giới hạn nước dàn ngưng bay hơi; máy tính số chu kỳ cô đặc, lượng xả đáy và nước bổ sung.',
      'Checklist chạy thử dàn ngưng bay hơi (lưu trạng thái trên máy).',
      'Hệ NH3 lượng nạp thấp: ước tính lượng nạp theo kiểu hệ; trao đổi nhiệt tấm quanh máy nén.',
      'Mở thẳng từng mục bằng liên kết; tab Sổ tay của các app hãng dẫn sang đây.',
    ],
    basis: [
      'Tóm tắt từ tài liệu kỹ thuật của BAC, Evapco, Güntner/ECOSS, thermowave',
      'Tỷ lệ nhiệt dầu máy nén tính từ dữ liệu của app chọn máy nén MYCOM',
    ],
    note: 'Chỉ để tham khảo; đối chiếu tài liệu gốc và catalogue thiết bị trước khi áp dụng.',
    dataIO: 'Không có dữ liệu dự án; số nhập và trạng thái checklist lưu trên trình duyệt.',
    en: {
      name: 'Refrigeration system handbook',
      summary: 'A handbook that applies to all equipment makers: heat of rejection and condenser sizing, high condensing pressure, condenser water, low-charge NH3, plate heat exchangers.',
      features: [
        'Calculator for heat of rejection and the nominal condenser capacity to select, from condensing and wet-bulb temperature (R717 and HFC factor tables); can read the selection basket of the MYCOM, BITZER, GEA, Copeland and Panasonic apps.',
        'Troubleshooting table for high condensing pressure on the condenser side; NH3 saturation pressure table to check for non-condensable gases.',
        'Evaporative condenser water limits; calculator for cycles of concentration, bleed-off and make-up water.',
        'Evaporative condenser commissioning checklist (status saved on the device).',
        'Low-charge NH3 systems: charge estimate by system type; plate heat exchangers around the compressor.',
        'Each section can be opened by a direct link; the Handbook tab of the maker apps links here.',
      ],
      basis: [
        'Summarised from technical documents of BAC, Evapco, Güntner/ECOSS and thermowave',
        'Oil heat ratio derived from the data of the MYCOM compressor selection app',
      ],
      note: 'For reference only; check the original documents and equipment catalogues before use.',
      dataIO: 'No project data; inputs and checklist status are kept in the browser.',
    },
  },
  {
    repo: 'Toolkits',
    slug: 'tra-cuu-nhiet-dong',
    slugEn: 'thermodynamic-properties',
    entry: 'AppThermoEngine.html',
    name: 'Tra cứu tính chất nhiệt động',
    group: 'Tính toán',
    icon: 'thermometer',
    summary: 'Bộ tra cứu nhanh: tính chất môi chất lạnh, không khí ẩm, cỡ ống gió, tổn thất áp suất đường ống, cách nhiệt, điện và kho vận.',
    features: [
      'Tính chất bão hòa của 16 môi chất: NH3, CO2, R22, R32, R134a, R404A, R407C, R410A, R449A, R507A, R290, R600a, R1234yf, R1234ze(E), R23, R508B; nước và các dung dịch tải lạnh.',
      'Môi chất hỗn hợp có trượt nhiệt hiện cả điểm sương và điểm sôi.',
      'Cách nhiệt và chống đọng sương; độ dày panel kho lạnh; năng suất lạnh theo lưu lượng.',
      'Đường ống môi chất chọn theo tổn thất (kể cả ống hồi ướt hai pha); cỡ ống nước, gió, khí.',
      'Không khí ẩm (psychrometric); đổi đơn vị.',
      'Điện: công suất – dòng điện, máng cáp, sụt áp dây dẫn.',
      'Kho vận: xếp pallet, tần suất robot AS/RS. Thư viện tiêu chuẩn tham chiếu (Standards Hub).',
    ],
    basis: [
      'Bảng bão hòa sinh từ CoolProp 6.6 (Bell và cộng sự, 2014), nhúng sẵn để chạy offline; tương quan Lee-Kesler, Rackett-Yamada, Watson chỉ dùng ngoài phạm vi bảng, có cảnh báo',
      'ASHRAE Handbook — Fundamentals, chương 1 (Hyland-Wexler) — không khí ẩm',
      'ISO 12241 — cách nhiệt thiết bị công nghiệp; ISO 6946 — nhiệt trở panel; ASHRAE 90.1 — cách nhiệt ống gió',
      'ASHRAE Refrigeration Handbook, chương 1, 2, 4 và IIAR Ammonia Refrigeration Piping Handbook — đường ống môi chất',
      'ASME B36.10 — ống thép; Darcy-Weisbach, Colebrook-White (xấp xỉ Swamee-Jain) — tổn thất áp suất',
      'ASHRAE Fundamentals / SMACNA — chọn cỡ ống gió theo vận tốc',
      'IEC 60364-5-52 và TCVN 9208:2012 — dây dẫn, máng cáp',
      'QCVN 02:2022/BXD, Phụ lục A — số liệu tự nhiên',
    ],
    note: 'Tính chất bão hòa lấy từ bảng sinh bằng CoolProp. Hơi quá nhiệt, lỏng quá lạnh và chu trình đầy đủ vẫn cần phần mềm có phương trình trạng thái đầy đủ hoặc phần mềm của hãng thiết bị.',
    dataIO: 'Tab Dự án: xuất/nhập toàn bộ dự án.',
    en: {
      name: 'Thermodynamic property lookup',
      summary: 'Quick engineering lookups: refrigerant properties, moist air, duct sizing, pipe pressure drop, insulation, electrical and warehouse tools.',
      features: [
        'Saturation properties of 16 refrigerants: NH3, CO2, R22, R32, R134a, R404A, R407C, R410A, R449A, R507A, R290, R600a, R1234yf, R1234ze(E), R23, R508B; water and secondary coolants.',
        'Zeotropic blends show both dew point and bubble point.',
        'Insulation and anti-condensation; cold room panel thickness; cooling capacity from flow rate.',
        'Refrigerant line sizing by pressure drop (including two-phase wet return); water, air and gas pipe sizing.',
        'Moist air (psychrometrics); unit conversion.',
        'Electrical: power and current, cable tray, voltage drop.',
        'Warehousing: pallet layout, AS/RS robot cycle rate. Standards Hub reference library.',
      ],
      basis: [
        'Saturation tables generated from CoolProp 6.6 (Bell et al., 2014), embedded for offline use; Lee-Kesler, Rackett-Yamada and Watson correlations only outside the table range, with a warning',
        'ASHRAE Handbook — Fundamentals, chapter 1 (Hyland-Wexler) — moist air',
        'ISO 12241 — insulation of industrial installations; ISO 6946 — panel thermal resistance; ASHRAE 90.1 — duct insulation',
        'ASHRAE Refrigeration Handbook, chapters 1, 2, 4 and IIAR Ammonia Refrigeration Piping Handbook — refrigerant piping',
        'ASME B36.10 — steel pipe; Darcy-Weisbach, Colebrook-White (Swamee-Jain approximation) — pressure drop',
        'ASHRAE Fundamentals / SMACNA — duct sizing by velocity',
        'IEC 60364-5-52 and TCVN 9208:2012 — cables, cable trays',
        'QCVN 02:2022/BXD, Appendix A — climate data',
      ],
      note: 'Saturation properties come from tables generated with CoolProp. Superheated vapour, subcooled liquid and full cycle analysis still need software with a complete equation of state or the equipment maker\'s software.',
      dataIO: 'Projects tab: export/import all projects.',
    },
  },
];

export const toolHref = (t: Tool) => `/${t.repo}/${t.entry ?? ''}`;
export const toolPage = (t: Tool, lang: Lang = 'vi') => (lang === 'en' ? `/en/tools/${t.slugEn}/` : `/cong-cu/${t.slug}/`);
export const groupLabel = (g: ToolGroup, lang: Lang = 'vi') => (lang === 'en' ? groupOf(g).labelEn : groupOf(g).label);
/** Tên, tóm tắt… theo ngôn ngữ; căn cứ tiếng Anh bỏ trống thì dùng bản gốc. */
export const toolText = (t: Tool, lang: Lang = 'vi') =>
  lang === 'en'
    ? { ...t.en, basis: t.en.basis ?? t.basis }
    : { name: t.name, summary: t.summary, features: t.features, basis: t.basis, note: t.note, dataIO: t.dataIO };
export const toolImage = (t: Tool) => `/images/cong-cu/${t.slug}.webp`;
