import { createClient } from "microcms-js-sdk";
import type {
  MicroCMSQueries,
  MicroCMSImage,
  MicroCMSDate,
} from "microcms-js-sdk";

// microCMS クライアント
export const client = createClient({
  serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN!,
  apiKey: process.env.MICROCMS_API_KEY!,
});

// ブログ記事の型定義
export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  body: string;
  eyecatch?: MicroCMSImage;
  category: string;
  description: string;
} & MicroCMSDate;

// ブログ記事一覧を取得
export async function getBlogPosts(queries?: MicroCMSQueries) {
  return client.getList<BlogPost>({
    endpoint: "blog",
    queries: { limit: 10, orders: "-publishedAt", ...queries },
  });
}

// スラッグからブログ記事を取得
export async function getBlogPostBySlug(slug: string) {
  const data = await client.getList<BlogPost>({
    endpoint: "blog",
    queries: { filters: `slug[equals]${slug}`, limit: 1 },
  });
  return data.contents[0] || null;
}

// 全スラッグを取得（SSG用）
export async function getAllBlogSlugs() {
  const data = await client.getList<BlogPost>({
    endpoint: "blog",
    queries: { fields: ["slug"], limit: 100 },
  });
  return data.contents.map((p) => p.slug);
}
