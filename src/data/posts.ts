// Tiện ích cho bài viết hai ngôn ngữ: danh sách đã đăng, đường dẫn, bài tương ứng, thời gian đọc.
import { getCollection, type CollectionEntry } from 'astro:content';
import { PATH, T, type Lang } from './i18n';

export type Post = CollectionEntry<'bai-viet'> | CollectionEntry<'articles-en'>;
export type PostType = 'ky-thuat' | 'gioi-thieu' | 'huong-dan';

const byDate = (a: Post, b: Post) =>
  b.data.ngayDang.valueOf() - a.data.ngayDang.valueOf() || a.id.localeCompare(b.id);

export async function publishedPosts(lang: Lang = 'vi'): Promise<Post[]> {
  const list: Post[] =
    lang === 'en'
      ? await getCollection('articles-en', ({ data }) => !data.nhap)
      : await getCollection('bai-viet', ({ data }) => !data.nhap);
  return list.sort(byDate);
}

export const postPath = (p: Post, lang: Lang) => `${PATH.articles[lang]}${p.id}/`;

/** Đường dẫn bài cùng nội dung ở ngôn ngữ kia; không có bản dịch thì về danh sách bài ngôn ngữ kia. */
export async function altPostPath(p: Post, lang: Lang): Promise<string> {
  if (lang === 'en') return p.data.vi ? `${PATH.articles.vi}${p.data.vi}/` : PATH.articles.vi;
  const en = (await publishedPosts('en')).find((e) => e.data.vi === p.id);
  return en ? postPath(en, 'en') : PATH.articles.en;
}

/** Số phút đọc, tính 200 từ/phút trên nội dung Markdown (bỏ cú pháp và liên kết). */
export function readingMinutes(post: Post): number {
  const text = (post.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const typeLabel = (p: Post, lang: Lang = 'vi') => T[lang].type[p.data.loai];
