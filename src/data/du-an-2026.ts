import type { IconName } from './icons';

// Dự án năm 2026, hiện trên tab "2026" của trang /du-an/.
// href là link tuyệt đối tới repo trên cùng origin (repo phải có trong bảng mục 6 CLAUDE.md).
export const DU_AN_2026: {
  title: string;
  description: string;
  href: string;
  icon: IconName;
  anh?: string; // ảnh chụp mô hình trong public/, không có logo/tên CĐT
  meta: string[];
}[] = [
  {
    title: 'Nhà máy chế biến hàu – mô hình 3D sơ bộ',
    description:
      'Mô hình 3D mặt bằng công nghệ, kho lạnh –20 °C, IQF 500 kg/h, phòng máy NH₃ và khu văn phòng 2 tầng. Xem và xoay trực tiếp trên trình duyệt.',
    href: '/HauVanDon3D/',
    icon: 'layers',
    anh: '/images/du-an/nha-may-che-bien-hau-3d.webp',
    meta: ['2026', 'Quảng Ninh', 'NH₃', 'Mô hình 3D'],
  },
];
