// Dữ liệu có cấu trúc schema.org (JSON-LD) để công cụ tìm kiếm hiểu đúng tên, chức danh, bài viết.
// Chỉ là dữ liệu mô tả (<script type="application/ld+json">), trình duyệt không chạy.
// Không đưa email, số điện thoại (CLAUDE.md mục 3.2).
import { siteOf } from './site';
import { PATH, type Lang } from './i18n';

const KNOWS = {
  vi: ['Lạnh công nghiệp', 'Kho lạnh', 'Cấp đông IQF', 'HVAC', 'MEP', 'BIM', 'Hệ thống lạnh NH3'],
  en: ['Industrial refrigeration', 'Cold storage', 'IQF freezing', 'HVAC', 'MEP', 'BIM', 'Ammonia refrigeration systems'],
};

export function person(site: URL, lang: Lang = 'vi') {
  const S = siteOf(lang);
  return {
    '@type': 'Person',
    '@id': new URL('/#person', site).href,
    name: S.name,
    url: new URL(PATH.about[lang], site).href,
    image: new URL('/og.png', site).href,
    jobTitle: S.role,
    worksFor: { '@type': 'Organization', name: S.company },
    knowsAbout: KNOWS[lang],
    sameAs: [new URL('/namecard/', site).href],
  };
}

export function website(site: URL, lang: Lang = 'vi') {
  const S = siteOf(lang);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': new URL(lang === 'en' ? '/en/#website' : '/#website', site).href,
    name: S.name,
    url: new URL(PATH.home[lang], site).href,
    inLanguage: lang,
    description: S.description,
    publisher: { '@id': new URL('/#person', site).href },
  };
}

export function personDoc(site: URL, lang: Lang = 'vi') {
  return { '@context': 'https://schema.org', ...person(site, lang) };
}

export function breadcrumb(site: URL, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site).href,
    })),
  };
}
