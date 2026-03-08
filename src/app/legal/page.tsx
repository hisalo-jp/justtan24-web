import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記",
  description: `${SITE.name}の特定商取引法に基づく表記です。`,
};

export default function LegalPage() {
  return (
    <div className="pt-24 pb-16 md:pt-32 md:pb-24 bg-bg-primary min-h-screen">
      <div className="container-site">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-8">
            特定商取引法に基づく表記
          </h1>
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-border-light shadow-sm">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-border-light">
                <tr>
                  <th className="py-4 pr-4 text-left font-bold text-text-primary align-top w-1/3">
                    事業者名
                  </th>
                  <td className="py-4 text-text-secondary">
                    {SITE.company.name}
                  </td>
                </tr>
                <tr>
                  <th className="py-4 pr-4 text-left font-bold text-text-primary align-top">
                    代表者
                  </th>
                  <td className="py-4 text-text-secondary">
                    {SITE.company.representative}
                  </td>
                </tr>
                <tr>
                  <th className="py-4 pr-4 text-left font-bold text-text-primary align-top">
                    サービス名
                  </th>
                  <td className="py-4 text-text-secondary">{SITE.name}</td>
                </tr>
                <tr>
                  <th className="py-4 pr-4 text-left font-bold text-text-primary align-top">
                    サービス内容
                  </th>
                  <td className="py-4 text-text-secondary">
                    無人セルフ日焼けサロンの運営
                  </td>
                </tr>
                <tr>
                  <th className="py-4 pr-4 text-left font-bold text-text-primary align-top">
                    お支払い方法
                  </th>
                  <td className="py-4 text-text-secondary">
                    クレジットカード
                  </td>
                </tr>
                <tr>
                  <th className="py-4 pr-4 text-left font-bold text-text-primary align-top">
                    お問い合わせ
                  </th>
                  <td className="py-4 text-text-secondary">
                    LINE公式アカウントよりお問い合わせください
                  </td>
                </tr>
                <tr>
                  <th className="py-4 pr-4 text-left font-bold text-text-primary align-top">
                    URL
                  </th>
                  <td className="py-4 text-text-secondary">{SITE.url}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
