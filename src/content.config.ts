import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Dự án: chỉ loại hình, vùng, năm, số liệu SI, môi chất, vai trò.
// Không có trường tên chủ đầu tư hay ảnh công trình (CLAUDE.md mục 3.2).
// Trường `en` là bản tiếng Anh (trang /en/projects/<en.slug>/).
const duAn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/du-an' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    loaiHinh: z.string(),
    vung: z.array(z.string()).min(1),
    namBatDau: z.number().int(),
    namKetThuc: z.number().int(),
    soDuAn: z.number().int().positive(),
    hangMuc: z.array(z.string()).default([]),
    moiChat: z.array(z.string()).default([]),
    vaiTro: z.string().optional(),
    thuTu: z.number().default(0),
    en: z.object({
      slug: z.string().regex(/^[a-z0-9-]+$/),
      title: z.string(),
      description: z.string(),
      loaiHinh: z.string(),
      vung: z.array(z.string()).min(1),
      hangMuc: z.array(z.string()).default([]),
      vaiTro: z.string().optional(),
      body: z.string(),
    }),
  }),
});

// Bài viết: bắt buộc ghi căn cứ cho hệ số, công thức (CLAUDE.md mục 3.3).
// loai 'ky-thuat' (mặc định): bắt buộc có canCu.
// loai 'gioi-thieu', 'huong-dan': không chứa hệ số, công thức. 'huong-dan' là hướng dẫn dùng
// một công cụ, ghi slug công cụ ở `congCu` để trang công cụ dẫn sang.
const postSchema = z
  .object({
    title: z.string(),
    description: z.string(),
    loai: z.enum(['ky-thuat', 'gioi-thieu', 'huong-dan']).default('ky-thuat'),
    ngayDang: z.coerce.date(),
    ngayCapNhat: z.coerce.date().optional(),
    canCu: z.array(z.string()).default([]),
    congCu: z.string().optional(),
    /** Chỉ dùng ở bài tiếng Anh: slug bài tiếng Việt tương ứng */
    vi: z.string().optional(),
    nhap: z.boolean().default(false),
  })
  .refine((d) => d.loai !== 'ky-thuat' || d.canCu.length > 0, {
    message: 'Bài kỹ thuật phải ghi căn cứ (TCVN/QCVN/ASHRAE/ASME) trong canCu.',
    path: ['canCu'],
  })
  .refine((d) => d.loai !== 'huong-dan' || !!d.congCu, {
    message: 'Bài hướng dẫn phải ghi slug công cụ trong congCu.',
    path: ['congCu'],
  });

const baiViet = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bai-viet' }),
  schema: postSchema,
});

// Bài tiếng Anh (/en/articles/<slug>/). Cùng schema; `vi` là slug bài tiếng Việt tương ứng (nếu có).
const articlesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles-en' }),
  schema: postSchema,
});

export const collections = { 'du-an': duAn, 'bai-viet': baiViet, 'articles-en': articlesEn };
