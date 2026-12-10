# decoolboy-source.github.io

Website cá nhân của Dương Quốc Đệ – kỹ sư lạnh công nghiệp, kho lạnh – cấp đông, HVAC, MEP, BIM.
Hồ sơ chuyên gia, dự án tiêu biểu, bài viết kỹ thuật, và lối vào các công cụ PWA tự phát triển
(mỗi công cụ là một repo riêng, chạy tại `/<ten-repo>/` trên cùng origin).

- Địa chỉ: https://decoolboy-source.github.io/
- Công nghệ: [Astro](https://astro.build) 7, xuất tĩnh, nội dung Markdown, không gửi JavaScript tới trình duyệt.
- Song ngữ: tiếng Việt ở gốc, tiếng Anh dưới `/en/`; nút VI ⇄ EN ở đầu trang (link thường, không JavaScript).
- Quy tắc nội dung và kỹ thuật: xem [CLAUDE.md](CLAUDE.md).

## Cài đặt và chạy

Yêu cầu Node.js 22.24 trở lên (khuyến nghị 24), theo yêu cầu của Astro 7.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # build ra dist/ rồi chạy kiểm tra link
npm run preview    # xem bản build
```

`npm run build` chạy `astro build` rồi `scripts/check-links.mjs`. Build báo lỗi nếu:

- có link nội bộ gãy;
- link công cụ sai chữ hoa/thường so với bảng repo ở mục 6 CLAUDE.md;
- có thư mục gốc trùng tên repo công cụ;
- có mã đăng ký service worker hoặc dùng localStorage/IndexedDB/Cache Storage;
- có email hoặc số điện thoại dạng văn bản.

Ví dụ kết quả khi build đạt:

```
15 page(s) built in 2.91s
✓ check-links: 26 file, 385 link nội bộ, 8 repo công cụ – không lỗi.
```

## Cấu trúc

```
src/
  content.config.ts       Khai báo collection du-an, bai-viet (schema bắt buộc theo CLAUDE.md 3.2, 3.3)
  content/du-an/*.md      Dự án theo loại hình – vùng (không tên chủ đầu tư)
  content/bai-viet/*.md   Bài viết (loai: ky-thuat bắt buộc canCu; huong-dan bắt buộc congCu; gioi-thieu)
  content/articles-en/*.md  Bài tiếng Anh (trường vi = slug bài tiếng Việt tương ứng)
  data/i18n.ts            Chữ giao diện, đường dẫn hai ngôn ngữ
  data/rss.ts             Sinh RSS theo ngôn ngữ (/rss.xml, /en/rss.xml)
  views/*.astro           Nội dung từng loại trang, nhận lang; pages/ và pages/en/ chỉ gọi view
  data/site.ts            Tên, chức danh, menu, biểu tượng nhóm dự án
  data/tools.ts           Danh sách công cụ PWA: tên repo (đúng hoa/thường), slug, slugEn, tính năng, căn cứ, phần tiếng Anh (en)
  data/schema.ts          Dữ liệu có cấu trúc schema.org (JSON-LD): Person, WebSite, Breadcrumb
  data/posts.ts           Danh sách bài đã đăng, thời gian đọc
  data/icons.ts           Đường nét biểu tượng SVG; LUCIDE: icon từng công cụ (cùng bộ với app)
  components/Icon.astro   Biểu tượng inline
  layouts/Base.astro      Khung trang
  pages/                  Trang theo sơ đồ mục 5 CLAUDE.md, kèm sitemap.xml (cả /en/) và robots.txt
  styles/global.css       Bảng màu, phông, hiệu ứng (thuần CSS, không JavaScript)
public/fonts/             Phông Be Vietnam Pro tự host (SIL OFL 1.1, kèm OFL.txt)
public/images/cong-cu/    Ảnh chụp màn hình từng công cụ (<slug>.webp, 1280×800)
public/og.png            Ảnh xem trước khi chia sẻ link (1200×630)
public/apple-touch-icon.png, favicon-32.png, favicon.svg   Biểu tượng
scripts/check-links.mjs   Kiểm tra sau build
.github/workflows/deploy.yml  Deploy GitHub Pages bằng withastro/action
```

## Thêm nội dung

**Dự án** – tạo `src/content/du-an/<slug-khong-dau>.md`:

```markdown
---
title: Kho lạnh bảo quản thủy sản
description: Mô tả ngắn một câu.
loaiHinh: Kho lạnh
vung: [Đồng bằng sông Cửu Long]
namBatDau: 2022
namKetThuc: 2023
soDuAn: 1
hangMuc: [Hệ thống lạnh NH3, Kho lạnh panel PIR]
moiChat: [NH3 (R717)]
vaiTro: Chủ trì thiết kế
thuTu: 4
en:                       # bản tiếng Anh, bắt buộc (trang /en/projects/<en.slug>/)
  slug: seafood-cold-store
  title: Seafood cold store
  description: One-sentence summary.
  loaiHinh: Cold store
  vung: [Mekong Delta]
  hangMuc: [NH3 refrigeration system, PIR panel cold room]
  body: |
    English text. Same rules: rounded figures, SI units, no client names.
---
Nội dung. Số liệu làm tròn, đơn vị SI (m³, kW, °C, tấn/mẻ). Không tên chủ đầu tư, không ảnh nhận diện công trình.
```

**Bài viết** – tạo `src/content/bai-viet/<slug-khong-dau>.md`. Bài `loai: ky-thuat` (mặc định) bắt buộc có `canCu`;
bài `loai: gioi-thieu` không chứa hệ số, công thức thì không cần; bài `loai: huong-dan` (hướng dẫn dùng công cụ) bắt buộc
có `congCu: <slug công cụ>`. Bản tiếng Anh đặt ở `src/content/articles-en/<english-slug>.md`, cùng frontmatter, thêm
`vi: <slug bài tiếng Việt>` để nút VI ⇄ EN dẫn đúng bài:

```markdown
---
title: Tiêu đề có dấu
description: Mô tả ngắn.
loai: ky-thuat
ngayDang: 2026-12-01
canCu:
  - ASHRAE Handbook – Refrigeration, chương ...
  - TCVN ...
nhap: false   # true để chưa đăng
---
```

**Công cụ mới** – thêm dòng vào bảng mục 6 CLAUDE.md và một mục trong `src/data/tools.ts` (`repo`, `slug` không dấu,
`slugEn` tiếng Anh, không trùng tên repo nào; `features`, `basis` lấy từ README/giao diện của công cụ, không tự đặt; khối
`en` là bản tiếng Anh). Nên viết kèm bài hướng dẫn `loai: huong-dan`. Thêm ảnh chụp màn hình
1280×800 vào `public/images/cong-cu/<slug>.webp`. Trang `/cong-cu/<slug>/` tự sinh khi build.
`name` giống hệt tên trên thanh trên và `<title>` của app; `group` (Tính toán, Máy nén, Giải nhiệt, Bay hơi, Sổ tay) quyết định
màu ô icon; `icon` là tên icon Lucide của app (khai báo ở `LUCIDE` trong `src/data/icons.ts`). Chuẩn chung: `CHUAN_UI_UX.md`
(thư mục code chung, nằm ngoài các repo). Ảnh chụp lấy ở giao diện sáng.

## Deploy

Push lên nhánh `main` → GitHub Actions build và deploy. Lần đầu cần đặt Settings > Pages > Source = **GitHub Actions**.
Site chính không đăng ký service worker và không dùng bộ nhớ trình duyệt, để không ảnh hưởng các PWA cùng origin.

## Giao diện

Hiệu ứng (chuyển trang, thẻ hiện dần khi cuộn, thanh tiến độ đọc, hover) đều bằng CSS, tự tắt khi thiết bị bật
"giảm chuyển động". Giao diện sáng – tối theo cài đặt thiết bị. Trình duyệt cũ không hỗ trợ sẽ hiển thị tĩnh, không mất nội dung.

## SEO và chia sẻ

- Mỗi trang có thẻ Open Graph (ảnh xem trước `og.png`; trang công cụ dùng ảnh chụp màn hình của công cụ đó).
- Dữ liệu có cấu trúc JSON-LD (`<script type="application/ld+json">`, chỉ là dữ liệu, trình duyệt không chạy):
  WebSite và Person (trang chủ, giới thiệu), Article/TechArticle (bài viết), SoftwareApplication (trang công cụ),
  BreadcrumbList (trang con).
- `sitemap.xml` (cả hai ngôn ngữ), `robots.txt`, nguồn RSS `rss.xml` và `en/rss.xml` tự sinh khi build.
- Mỗi trang có `<link rel="alternate" hreflang="vi|en|x-default">` trỏ tới trang tương ứng ở ngôn ngữ kia.
- Lighthouse (di động, đo tại máy, 2026-11-15): Truy cập 100, Thực hành tốt 100, SEO 100, Hiệu năng 80–100 tùy lần đo
  (trang không có JavaScript; dao động do máy đo). Kiểm tra lại trên site thật bằng PageSpeed Insights.

