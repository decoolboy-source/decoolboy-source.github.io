import type { IconName } from './icons';
import type { Lang } from './i18n';

export const SITE = {
  name: 'Dương Quốc Đệ',
  title: 'Dương Quốc Đệ – Kỹ sư lạnh công nghiệp',
  description:
    'Hồ sơ chuyên gia lạnh công nghiệp, kho lạnh – cấp đông, HVAC, MEP và BIM. Dự án tiêu biểu, bài viết kỹ thuật và công cụ tính toán tự phát triển.',
  role: 'Phó Giám đốc Kinh doanh',
  company: 'Công ty TNHH Kỹ thuật và Thương mại Dịch vụ NASA',
};

export const SITE_EN = {
  name: 'Dương Quốc Đệ',
  title: 'Dương Quốc Đệ – Industrial Refrigeration Engineer',
  description:
    'Professional profile in industrial refrigeration, cold storage and freezing, HVAC, MEP and BIM. Selected projects, technical articles and self-developed engineering tools.',
  role: 'Deputy Director of Sales',
  // Giữ tên pháp lý tiếng Việt cho tới khi có tên tiếng Anh chính thức của công ty.
  company: 'Công ty TNHH Kỹ thuật và Thương mại Dịch vụ NASA',
};

export const siteOf = (lang: Lang) => (lang === 'en' ? SITE_EN : SITE);

// Biểu tượng theo slug nhóm dự án.
export const PROJECT_ICON: Record<string, IconName> = {
  'nha-may-che-bien-thuy-san': 'fish',
  'kho-lanh-logistics': 'warehouse',
  'che-bien-nong-san-thuc-pham': 'leaf',
};
