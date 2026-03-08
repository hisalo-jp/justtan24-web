import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// microCMS接続後に動的メタデータに切り替え
export const metadata: Metadata = {
  title: "ブログ記事",
  description: "JustTan24のブログ記事です。",
};

export default function BlogPostPage() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24 bg-bg-primary min-h-screen">
      <div className="container-site">
        <div className="max-w-3xl mx-auto">
          {/* パンくず */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            ブログ一覧に戻る
          </Link>

          {/* プレースホルダ */}
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-border-light shadow-sm">
            <span className="inline-block text-xs font-bold text-accent bg-accent/10 px-2.5 py-1 rounded-full mb-4">
              カテゴリ
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              ブログ記事タイトル
            </h1>
            <time className="text-text-muted text-sm font-number block mb-8">
              2026-02-01
            </time>
            <div className="prose prose-stone max-w-none">
              <p className="text-text-secondary leading-relaxed">
                この記事はmicroCMS接続後に動的コンテンツに切り替わります。
                microCMSの管理画面から記事を作成・編集してください。
              </p>
              <p className="text-text-secondary leading-relaxed mt-4">
                環境変数 <code>MICROCMS_SERVICE_DOMAIN</code> と{" "}
                <code>MICROCMS_API_KEY</code> を設定し、
                <code>src/lib/microcms.ts</code>{" "}
                のクライアントを利用して記事を取得します。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
