import type { IconName } from './icons';

// Dự án năm 2026, hiện trên tab "2026" của trang /du-an/ (và /en/projects/).
// href là link tuyệt đối tới repo trên cùng origin (repo phải có trong bảng mục 6 CLAUDE.md).
export const DU_AN_2026: {
  title: string;
  description: string;
  href: string;
  icon: IconName;
  anh?: string; // ảnh chụp mô hình trong public/, không có logo/tên CĐT
  meta: string[];
  en: { title: string; description: string; meta: string[] };
}[] = [
  {
    title: 'Nhà máy chế biến hàu – mô hình 3D sơ bộ',
    description:
      'Mô hình 3D mặt bằng công nghệ, kho lạnh –20 °C, IQF 500 kg/h, phòng máy NH₃ và khu văn phòng 2 tầng. Xem và xoay trực tiếp trên trình duyệt.',
    href: '/HauVanDon3D/',
    icon: 'layers',
    anh: '/images/du-an/nha-may-che-bien-hau-3d.webp',
    meta: ['2026', 'Quảng Ninh', 'NH₃', 'Mô hình 3D'],
    en: {
      title: 'Oyster processing plant – preliminary 3D model',
      description:
        '3D model of the process layout, –20 °C cold store, 500 kg/h IQF, NH₃ machine room and a two-storey office block. View and rotate it directly in the browser (model labels in Vietnamese).',
      meta: ['2026', 'Quang Ninh', 'NH₃', '3D model'],
    },
  },
  {
    title: 'Mô hình 3D vận hành doanh nghiệp – 14 quy trình ISO',
    description:
      'Văn phòng 2 tầng (mỗi tầng 500 m²) và xưởng sản xuất 5.000 m² ở địa điểm riêng có nhà điều hành xưởng 3 tầng, mô phỏng các phòng ban của NASA theo 14 quy trình ISO: nhân viên di chuyển mang hồ sơ, tờ trình, tiền, vật tư giữa các phòng. Bấm vào phòng để xem chức năng và đề xuất AI agent.',
    href: '/NasaVanHanh3D/',
    icon: 'workflow',
    anh: '/images/du-an/mo-hinh-van-hanh-nasa-3d.webp',
    meta: ['2026', 'ISO 9001', 'AI agent', 'Mô hình 3D'],
    en: {
      title: 'Company operations 3D model – 14 ISO processes',
      description:
        'A two-storey office (500 m² per floor) and a separate 5,000 m² production workshop with a three-storey site office, simulating NASA departments across 14 ISO processes: staff carry documents, approvals, payments and materials between departments. Click a department to see its role and the proposed AI agent (model labels in Vietnamese).',
      meta: ['2026', 'ISO 9001', 'AI agent', '3D model'],
    },
  },
];
