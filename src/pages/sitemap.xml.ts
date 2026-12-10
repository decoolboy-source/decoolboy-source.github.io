import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { TOOLS, toolPage } from '../data/tools';
import { PATH, type Lang } from '../data/i18n';
import { publishedPosts, postPath } from '../data/posts';

const SECTIONS = ['home', 'about', 'expertise', 'projects', 'tools', 'articles', 'contact', 'policy'] as const;
const LANGS: Lang[] = ['vi', 'en'];

// Tự sinh sitemap.xml (cả /en/) để giữ astro.config.mjs chỉ có `site` (CLAUDE.md mục 2).
export const GET: APIRoute = async ({ site }) => {
  const projects = await getCollection('du-an');
  const urls: { loc: string; lastmod?: string }[] = [];
  for (const lang of LANGS) {
    urls.push(...SECTIONS.map((s) => ({ loc: PATH[s][lang] })));
    urls.push(...TOOLS.map((t) => ({ loc: toolPage(t, lang) })));
    urls.push(...projects.map((p) => ({ loc: lang === 'en' ? `/en/projects/${p.data.en.slug}/` : `/du-an/${p.id}/` })));
    for (const p of await publishedPosts(lang)) {
      urls.push({ loc: postPath(p, lang), lastmod: (p.data.ngayCapNhat ?? p.data.ngayDang).toISOString().slice(0, 10) });
    }
  }
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map((u) => {
        const loc = new URL(u.loc, site).href;
        return `  <url><loc>${loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`;
      })
      .join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
