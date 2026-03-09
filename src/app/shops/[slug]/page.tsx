import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, ArrowLeft, Info, Car, Train } from "lucide-react";
import { SHOPS_DATA } from "@/lib/shopsData";

export function generateStaticParams() {
    return SHOPS_DATA.map((shop) => ({
        slug: shop.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const shop = SHOPS_DATA.find((s) => s.slug === slug);

    if (!shop) {
        return { title: "店舗が見つかりません" };
    }

    return {
        title: `${shop.name} | JUST TAN 24`,
        description: shop.description,
    };
}

export default async function ShopDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const shop = SHOPS_DATA.find((s) => s.slug === slug);

    if (!shop) {
        notFound();
    }

    // 構造化データ (LocalBusiness)
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "HealthAndBeautyBusiness",
        "name": shop.name,
        "image": "https://justtan24.com/ogp.png", // 代表的な画像
        "@id": `https://justtan24.com/shops/${shop.slug}`,
        "url": `https://justtan24.com/shops/${shop.slug}`,
        "telephone": "", // 電話番号がない場合は空文字または省略
        "address": {
            "@type": "PostalAddress",
            "streetAddress": shop.address,
            "addressRegion": shop.region,
            "addressCountry": "JP"
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59"
        },
        "description": shop.description
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="pt-24 pb-16 md:pt-32 md:pb-24 bg-bg-primary min-h-screen">
                <div className="container-site">
                    {/* Breadcrumb / Back Link */}
                    <div className="mb-8">
                        <Link
                            href="/shops"
                            className="inline-flex items-center gap-2 text-cyan-400 text-sm font-medium hover:underline transition-colors hover:text-cyan-300"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            店舗一覧に戻る
                        </Link>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-12">
                        {/* ページヘッダー */}
                        <div className="text-center">
                            <h1 className="font-body text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                                {shop.name}
                            </h1>
                            <p className="text-white/80 leading-relaxed max-w-2xl mx-auto">
                                {shop.description}
                            </p>
                        </div>

                        {/* 店舗詳細情報カード */}
                        <div className="glossy-card rounded-3xl overflow-hidden border border-white/10 shadow-xl">
                            <div className="grid grid-cols-1 md:grid-cols-2">
                                {/* マップ側 */}
                                <div className="h-64 md:h-auto min-h-[350px] relative">
                                    <iframe
                                        src={`https://maps.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed&hl=ja`}
                                        className="absolute inset-0 w-full h-full border-0"
                                        loading="lazy"
                                        title={`${shop.name}の地図`}
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>

                                {/* 情報側 */}
                                <div className="p-8 bg-black/40 flex flex-col justify-center">
                                    <div className="space-y-8">
                                        <div>
                                            <h3 className="text-sm font-bold text-cyan-400 mb-2 flex items-center gap-2 border-b border-white/10 pb-2">
                                                <MapPin className="w-4 h-4" /> 所在地
                                            </h3>
                                            <p className="text-white/90 text-sm md:text-base leading-relaxed mt-3">
                                                {shop.address}
                                            </p>
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-bold text-cyan-400 mb-2 flex items-center gap-2 border-b border-white/10 pb-2">
                                                {shop.access.includes('駅') ? <Train className="w-4 h-4" /> : <Car className="w-4 h-4" />} アクセス
                                            </h3>
                                            <p className="text-white/90 text-sm md:text-base leading-relaxed mt-3">
                                                {shop.access}
                                            </p>
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-bold text-cyan-400 mb-2 flex items-center gap-2 border-b border-white/10 pb-2">
                                                <Clock className="w-4 h-4" /> 営業時間
                                            </h3>
                                            <p className="text-white/90 text-sm md:text-base font-medium mt-3">
                                                {shop.hours}
                                            </p>
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-bold text-cyan-400 mb-2 flex items-center gap-2 border-b border-white/10 pb-2">
                                                <Info className="w-4 h-4" /> 設備・特徴
                                            </h3>
                                            <ul className="flex flex-wrap gap-2 mt-4">
                                                {shop.features.map((feature, idx) => (
                                                    <li key={idx} className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-white/90 shadow-sm">
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                            <p className="text-white/70 text-sm mt-4">
                                                導入マシン: SUN SHOWER V6 ({shop.machines}台)
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="text-center pt-8 pb-12">
                            <Link
                                href="https://lstep.app/PxtgZg4"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary inline-flex items-center justify-center min-w-[280px]"
                            >
                                LINEで予約・登録する
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
