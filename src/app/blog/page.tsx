import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "ブログ",
  description:
    "日焼けサロンの使い方、効果、アフターケアなど、タンニングに関する情報をお届けします。",
};

// microCMS未接続時のプレースホルダ記事
const PLACEHOLDER_POSTS = [
  {
    id: "1",
    slug: "first-tanning-guide",
    title: "日焼けサロン初体験ガイド｜入店から退店までの流れを徹底解説",
    description: "初めて日焼けサロンに行く方のための完全ガイド。持ち物、マシンの使い方、適切な時間まで詳しく解説します。",
    category: "初心者向け",
    publishedAt: "2026-02-01",
  },
  {
    id: "2",
    slug: "tanning-machine-types",
    title: "縦型？横型？日焼けマシンの種類と選び方を完全解説",
    description: "日焼けマシンにはスタンディング式とベッド式があります。それぞれの特徴と選び方を解説します。",
    category: "知識",
    publishedAt: "2026-01-25",
  },
  {
    id: "3",
    slug: "vitamin-d-tanning",
    title: "日焼けサロンの意外な健康効果｜ビタミンD生成とセロトニン分泌",
    description: "紫外線を浴びることで得られるビタミンDの生成やセロトニン分泌について科学的に解説します。",
    category: "健康",
    publishedAt: "2026-01-15",
  },
];

export default function BlogPage() {
  // microCMS接続後は getBlogPosts() で取得に切り替え
  const posts = PLACEHOLDER_POSTS;

  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24 bg-bg-primary min-h-screen">
      <div className="container-site">
        {/* ページヘッダー */}
        <div className="text-center mb-12">
          <p className="font-display text-5xl md:text-7xl font-bold text-text-primary/[0.04] uppercase tracking-wider select-none leading-none">
            BLOG
          </p>
          <div className="w-8 h-1 bg-accent mt-2 mb-4 mx-auto" />
          <h1 className="font-body text-2xl md:text-3xl font-bold text-text-primary">
            ブログ
          </h1>
          <p className="mt-3 text-text-secondary text-sm">
            日焼けに関する知識やお役立ち情報をお届けします
          </p>
        </div>

        {/* 記事一覧 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-border-light shadow-sm hover:shadow-md transition-all"
            >
              {/* サムネイル */}
              <div className="w-full aspect-[16/9] bg-bg-secondary flex items-center justify-center">
                <FileText className="w-10 h-10 text-accent/20" />
              </div>

              {/* コンテンツ */}
              <div className="p-5">
                <span className="inline-block text-xs font-bold text-accent bg-accent/10 px-2.5 py-1 rounded-full mb-3">
                  {post.category}
                </span>
                <h2 className="font-bold text-text-primary text-base mb-2 group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-text-secondary text-sm line-clamp-2 mb-3">
                  {post.description}
                </p>
                <div className="flex items-center justify-between">
                  <time className="text-text-muted text-xs font-number">
                    {post.publishedAt}
                  </time>
                  <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
