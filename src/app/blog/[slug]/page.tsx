import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { DUMMY_BLOG_POSTS } from "@/lib/blogData";

export function generateStaticParams() {
  return DUMMY_BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = DUMMY_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return {
      title: "記事が見つかりません",
    };
  }
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = DUMMY_BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24 bg-bg-primary min-h-screen">
      <div className="container-site text-text-primary">
        <div className="max-w-3xl mx-auto">
          {/* パンくず */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium hover:underline mb-8 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="w-4 h-4" />
            ブログ一覧に戻る
          </Link>

          {/* 記事全体を包むダークカード */}
          <article className="glossy-card rounded-3xl overflow-hidden border border-white/10 shadow-xl">
            {/* サムネイル画像 */}
            <div className="w-full aspect-[21/9] md:aspect-[16/9] relative bg-black">
              <Image
                src={post.thumbnail}
                alt={post.title}
                fill
                className="object-cover opacity-80"
                priority
              />
            </div>

            <div className="p-8 md:p-12 bg-black/40">
              <header className="mb-10">
                <span className="inline-block text-xs font-bold text-cyan-400 bg-cyan-400/10 px-3 py-1.5 rounded-full border border-cyan-400/20 mb-6">
                  {post.category}
                </span>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                  {post.title}
                </h1>
                <div className="flex items-center text-white/50 text-sm font-medium">
                  <Clock className="w-4 h-4 mr-2" />
                  <time>{post.publishedAt}</time>
                </div>
              </header>

              {/* 記事本文 */}
              <div
                className="prose prose-invert prose-cyan max-w-none text-white/80 leading-relaxed
                           prose-headings:text-white prose-headings:font-bold prose-h3:text-xl prose-h3:mt-10 prose-h3:mb-5
                           prose-p:mb-6 prose-ul:mb-6 prose-li:mb-2 prose-strong:text-white"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
