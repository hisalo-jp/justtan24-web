import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { SHOPS_DATA } from "@/lib/shopsData";

export const metadata: Metadata = {
    title: "店舗一覧",
    description: "JUST TAN 24の店舗一覧です。各店舗の詳細情報、アクセス、営業時間などをご確認いただけます。",
};

export default function ShopsPage() {
    const shops = SHOPS_DATA;

    return (
        <div className="pt-24 pb-16 md:pt-32 md:pb-24 bg-bg-primary min-h-screen">
            <div className="container-site">
                {/* ページヘッダー */}
                <div className="text-center mb-12">
                    <p className="font-display text-5xl md:text-7xl font-bold text-text-primary/[0.04] uppercase tracking-wider select-none leading-none">
                        SHOPS
                    </p>
                    <div className="w-8 h-1 bg-accent mt-2 mb-4 mx-auto" />
                    <h1 className="font-body text-2xl md:text-3xl font-bold text-text-primary">
                        店舗一覧
                    </h1>
                    <p className="mt-3 text-text-secondary text-sm">
                        お近くのJUST TAN 24店舗をお探しください。<br />全店舗24時間365日営業・完全無人
                    </p>
                </div>

                {/* 店舗一覧 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {shops.map((store) => (
                        <Link
                            key={store.id}
                            href={`/shops/${store.slug}`}
                            className="group glossy-card rounded-2xl overflow-hidden border border-white/10 shadow-lg hover:shadow-cyan-500/10 transition-all duration-500 flex flex-col"
                        >
                            {/* Googleマップ（サムネイル代わり） */}
                            <div className="w-full h-48 relative overflow-hidden pointer-events-none">
                                <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply group-hover:bg-black/20 transition-colors duration-500" />
                                <iframe
                                    src={`https://maps.google.com/maps?q=${encodeURIComponent(store.mapQuery)}&output=embed&hl=ja`}
                                    className="w-full h-full border-0 relative z-0 transform scale-[1.10]"
                                    loading="lazy"
                                    title={`${store.name}の地図`}
                                    referrerPolicy="no-referrer-when-downgrade"
                                    tabIndex={-1}
                                />
                            </div>

                            {/* 店舗情報 */}
                            <div className="p-6 bg-black/40 flex-1 flex flex-col justify-start">
                                <h2 className="font-bold text-white text-lg mb-3 group-hover:text-cyan-400 transition-colors">
                                    {store.name}
                                </h2>
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                                        <p className="text-white/80 text-sm leading-relaxed">
                                            {store.address}<br />
                                            <span className="text-xs text-white/50">{store.access}</span>
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Clock className="w-5 h-5 text-cyan-400 shrink-0" />
                                        <p className="text-white/80 text-sm font-medium">
                                            {store.hours}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-auto flex items-center justify-end pt-4 border-t border-white/10">
                                    <span className="text-sm font-bold text-white/80 group-hover:text-white transition-colors mr-2">店舗詳細を見る</span>
                                    <ArrowRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-2 transition-transform duration-300" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
