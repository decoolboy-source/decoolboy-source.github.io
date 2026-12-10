// Song ngữ Việt – Anh. Tiếng Việt ở gốc (giữ nguyên mọi đường dẫn đã công bố), tiếng Anh dưới /en/.
// Mỗi trang truyền `lang` và `alt` (đường dẫn trang tương ứng ở ngôn ngữ kia) cho Base.astro
// để vẽ nút chuyển ngôn ngữ và thẻ hreflang. Không dùng JavaScript phía trình duyệt.
export type Lang = 'vi' | 'en';

/** Đường dẫn các mục chính ở hai ngôn ngữ. */
export const PATH = {
  home: { vi: '/', en: '/en/' },
  about: { vi: '/gioi-thieu/', en: '/en/about/' },
  expertise: { vi: '/chuyen-mon/', en: '/en/expertise/' },
  projects: { vi: '/du-an/', en: '/en/projects/' },
  tools: { vi: '/cong-cu/', en: '/en/tools/' },
  articles: { vi: '/bai-viet/', en: '/en/articles/' },
  contact: { vi: '/lien-he/', en: '/en/contact/' },
  policy: { vi: '/chinh-sach/', en: '/en/policy/' },
  rss: { vi: '/rss.xml', en: '/en/rss.xml' },
} as const;
export type Section = keyof typeof PATH;

export const NAV_KEYS: Section[] = ['about', 'expertise', 'projects', 'tools', 'articles', 'contact'];

export const T = {
  vi: {
    locale: 'vi-VN',
    ogLocale: 'vi_VN',
    skip: 'Bỏ qua điều hướng',
    navLabel: 'Điều hướng chính',
    langLabel: 'Ngôn ngữ',
    nav: { home: 'Trang chủ', about: 'Giới thiệu', expertise: 'Chuyên môn', projects: 'Dự án', tools: 'Công cụ', articles: 'Bài viết', contact: 'Liên hệ', policy: 'Miễn trừ & quyền riêng tư', rss: 'Theo dõi bài viết (RSS)' },
    tagline: 'Kỹ sư lạnh công nghiệp · Kho lạnh – Cấp đông · HVAC · MEP · BIM',
    footContent: 'Nội dung',
    footInfo: 'Thông tin',
    namecard: 'Namecard điện tử',
    footNote: 'Nội dung tự viết; số liệu dự án đã làm tròn. Website không dùng cookie.',
    rssTitle: 'Bài viết',
    imageAlt: 'Kỹ sư lạnh công nghiệp',
    projectsCount: (n: number) => `${n} dự án`,
    minutes: (n: number) => `${n} phút đọc`,
    type: { 'ky-thuat': 'Kỹ thuật', 'gioi-thieu': 'Giới thiệu', 'huong-dan': 'Hướng dẫn' },
    allTools: (n: number) => `Tất cả ${n} công cụ →`,
    allProjects: 'Tất cả dự án →',
    allArticles: 'Tất cả bài viết →',
    openTool: 'Mở công cụ',
    seeIntro: 'Xem giới thiệu →',
    disclaimerShort: 'Kết quả chỉ để tham khảo sơ bộ, không thay thế thiết kế có thẩm tra.',
  },
  en: {
    locale: 'en-GB',
    ogLocale: 'en_US',
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    langLabel: 'Language',
    nav: { home: 'Home', about: 'About', expertise: 'Expertise', projects: 'Projects', tools: 'Tools', articles: 'Articles', contact: 'Contact', policy: 'Disclaimer & privacy', rss: 'Article feed (RSS)' },
    tagline: 'Industrial refrigeration · Cold storage – Freezing · HVAC · MEP · BIM',
    footContent: 'Content',
    footInfo: 'Information',
    namecard: 'Digital business card',
    footNote: 'Original content; project figures are rounded. This website uses no cookies.',
    rssTitle: 'Articles',
    imageAlt: 'Industrial refrigeration engineer',
    projectsCount: (n: number) => `${n} project${n === 1 ? '' : 's'}`,
    minutes: (n: number) => `${n} min read`,
    type: { 'ky-thuat': 'Technical', 'gioi-thieu': 'Overview', 'huong-dan': 'User guide' },
    allTools: (n: number) => `All ${n} tools →`,
    allProjects: 'All projects →',
    allArticles: 'All articles →',
    openTool: 'Open tool',
    seeIntro: 'Read more →',
    disclaimerShort: 'Results are for preliminary reference only and do not replace a checked and approved design.',
  },
} as const;

export const otherLang = (lang: Lang): Lang => (lang === 'vi' ? 'en' : 'vi');
