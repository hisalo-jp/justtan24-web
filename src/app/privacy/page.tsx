import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: `${SITE.name}のプライバシーポリシーです。`,
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24 bg-bg-primary min-h-screen">
      <div className="container-site">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-8">
            プライバシーポリシー
          </h1>
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-border-light shadow-sm space-y-6 text-text-secondary text-sm leading-relaxed">
            <section>
              <h2 className="font-bold text-text-primary text-lg mb-3">
                個人情報の利用目的
              </h2>
              <p>
                {SITE.company.name}
                （以下「当社」）は、お客様よりお預かりした個人情報を、以下の目的のために利用いたします。
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>サービスの提供・運営</li>
                <li>お問い合わせへの対応</li>
                <li>サービスの改善・新サービスの開発</li>
                <li>キャンペーンやお知らせの配信</li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-text-primary text-lg mb-3">
                個人情報の第三者提供
              </h2>
              <p>
                当社は、法令に基づく場合を除き、お客様の同意なく個人情報を第三者に提供することはありません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-text-primary text-lg mb-3">
                個人情報の管理
              </h2>
              <p>
                当社は、お客様の個人情報を正確かつ最新の状態に保ち、個人情報への不正アクセス・紛失・破損・改ざん・漏洩などを防止するため、適切な措置を講じます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-text-primary text-lg mb-3">
                お問い合わせ
              </h2>
              <p>
                個人情報の取り扱いに関するお問い合わせは、LINE公式アカウントよりご連絡ください。
              </p>
            </section>

            <p className="text-text-muted text-xs pt-4 border-t border-border-light">
              制定日: 2024年1月1日 / {SITE.company.name}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
