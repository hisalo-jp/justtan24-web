import { SITE, NAV_ITEMS } from "@/lib/constants";
import { SHOPS_DATA } from "@/lib/shopsData";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-dark border-t border-white/5 text-white/80 pb-24 md:pb-0">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* ブランド情報 */}
          <div className="lg:col-span-1">
            <p className="font-display font-bold text-xl text-white mb-3">
              {SITE.name}
            </p>
            <p className="text-sm text-white/50 mb-4">{SITE.tagline}</p>
            <p className="text-xs text-white/40">
              運営: {SITE.company.name}
            </p>
          </div>

          {/* ナビゲーション */}
          <div>
            <p className="font-bold text-white text-sm mb-4 uppercase tracking-wider">
              Menu
            </p>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 店舗一覧 */}
          <div>
            <p className="font-bold text-white text-sm mb-4 uppercase tracking-wider">
              Shops
            </p>
            <ul className="space-y-3">
              {SHOPS_DATA.map((store) => (
                <li key={store.id}>
                  <Link
                    href={`/shops/${store.slug}`}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {store.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 法的ページ・その他 */}
          <div>
            <p className="font-bold text-white text-sm mb-4 uppercase tracking-wider">
              Legal
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="/privacy"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  プライバシーポリシー
                </a>
              </li>
              <li>
                <a
                  href="/legal"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  特定商取引法に基づく表記
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* コピーライト */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-xs text-white/40">
            &copy; {currentYear} {SITE.company.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
