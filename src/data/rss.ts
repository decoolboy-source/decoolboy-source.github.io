// Nguồn RSS 2.0 cho bài viết theo ngôn ngữ; tự sinh để không cần thêm thư viện.
import { siteOf } from './site';
import { publishedPosts, postPath, typeLabel } from './posts';
import { PATH, T, type Lang } from './i18n';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function rssResponse(site: URL, lang: Lang): Promise<Response> {
  const SITE = siteOf(lang);
  const posts = await publishedPosts(lang);
  const home = new URL(PATH.home[lang], site).href;
  const items = posts
    .map((p) => {
      const url = new URL(postPath(p, lang), site).href;
      return [
        '    <item>',
        `      <title>${esc(p.data.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${esc(p.data.description)}</description>`,
        `      <pubDate>${p.data.ngayDang.toUTCString()}</pubDate>`,
        `      <category>${esc(typeLabel(p, lang))}</category>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');
  const latest = posts.reduce((m, p) => Math.max(m, (p.data.ngayCapNhat ?? p.data.ngayDang).valueOf()), 0);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(T[lang].rssTitle + ' – ' + SITE.name)}</title>
    <link>${home}</link>
    <atom:link href="${new URL(PATH.rss[lang], site).href}" rel="self" type="application/rss+xml" />
    <description>${esc(SITE.description)}</description>
    <language>${lang}</language>
    <lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
