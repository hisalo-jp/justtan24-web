import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { DUMMY_BLOG_POSTS } from "@/lib/blogData";

export const metadata: Metadata = {
  title: "ブログ",
  description:
    "日焼けサロンの使い方、効果、アフターケアなど、タンニングに関する情報をお届けします。",
};

export default function BlogPage() {
  const posts = DUMMY_BLOG_POSTS;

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
              className="group glossy-card rounded-3xl overflow-hidden border border-white/10 shadow-lg hover:shadow-cyan-500/10 transition-all duration-500 flex flex-col"
            >
              {/* サムネイル */}
              <div className="w-full aspect-[16/9] bg-black/50 relative overflow-hidden">
                <Image
                  src={post.thumbnail}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* コンテンツ */}
              <div className="p-6 bg-black/40 flex-1 flex flex-col justify-start">
                <div className="mb-4">
                  <span className="inline-block text-xs font-bold text-cyan-400 bg-cyan-400/10 px-3 py-1.5 rounded-full border border-cyan-400/20">
                    {post.category}
                  </span>
                </div>
                <h2 className="font-bold text-white text-base md:text-lg mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h2>
                <p className="text-white/70 text-sm line-clamp-2 mb-6 leading-relaxed flex-1">
                  {post.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                  <time className="text-white/40 text-xs font-number font-medium">
                    {post.publishedAt}
                  </time>
                  <ArrowRight className="w-5 h-5 text-cyan-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
