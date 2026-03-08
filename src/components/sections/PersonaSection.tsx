"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PERSONAS = [
    {
        id: "contest",
        title: "大会・コンテスト出場者",
        description: "極限まで絞り込んだ筋肉のカットを際立たせる、深みのある美しいブロンズ肌へ。最新のハイパワーマシンで、本番に向けた完璧なベース作りをサポートします。",
        image: "/images/persona_contest_1772867637633.png",
        color: "from-cyan-900/80 to-black/90",
        accent: "text-accent",
    },
    {
        id: "beauty",
        title: "美容・健康的な肌作り",
        description: "シミやムラのない、健康的で輝くような小麦肌を手に入れたい方へ。肌への負担を抑えながら、美しく均一なトーンを実現するコラーゲンランプ搭載マシンもご用意。",
        image: "/images/persona_beauty_1772867650259.png",
        color: "from-fuchsia-900/80 to-black/90",
        accent: "text-fuchsia-400",
    },
    {
        id: "maintenance",
        title: "日常のメンテナンス・リフレッシュ",
        description: "日照不足の解消や、免疫力アップ、疲労回復を目的とした日常的なケアに。完全個室のラグジュアリーな空間で、リラックスしながら健康的な身体づくりを。",
        image: "/images/premium_tanning_room_1772866817173.png",
        color: "from-emerald-900/80 to-black/90",
        accent: "text-emerald-400",
    },
];

export function PersonaSection() {
    const [activeId, setActiveId] = useState(PERSONAS[0].id);

    return (
        <section className="section-padding bg-black relative overflow-hidden">
            {/* 背景アウトラインテキスト */}
            <div className="bg-outline-text text-white/[0.02]">FOR YOU</div>

            <div className="container-site relative z-10">
                <SectionHeading
                    englishTitle="FOR YOU"
                    japaneseTitle="こんな方におすすめ"
                />

                <div className="max-w-6xl mx-auto h-[600px] md:h-[500px] flex flex-col md:flex-row gap-4">
                    {PERSONAS.map((persona) => {
                        const isActive = activeId === persona.id;

                        return (
                            <motion.div
                                key={persona.id}
                                className={`relative rounded-2xl overflow-hidden cursor-pointer glossy-card transition-all duration-500 ease-out flex ${isActive ? "md:flex-[3] flex-[3]" : "md:flex-[1] flex-[1]"
                                    }`}
                                onClick={() => setActiveId(persona.id)}
                                layout
                            >
                                {/* 背景画像 */}
                                <Image
                                    src={persona.image}
                                    alt={persona.title}
                                    fill
                                    className={`object-cover transition-transform duration-1000 ${isActive ? "scale-105 opacity-80" : "scale-100 opacity-40 grayscale-[50%]"
                                        }`}
                                    quality={85}
                                />

                                {/* グラデーションオーバーレイ */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-500 ${isActive ? persona.color : "from-black to-black/50"
                                        }`}
                                />

                                {/* コンテンツ */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    <div className={`transition-all duration-500 ${isActive ? "translate-y-0 opacity-100" : "translate-y-4 opacity-50"}`}>
                                        <h3 className={`font-bold text-xl md:text-2xl mb-3 flex items-center gap-2 ${isActive ? persona.accent : "text-white"}`}>
                                            {isActive && <span className="w-2 h-2 rounded-full bg-current animate-pulse" />}
                                            <span className={!isActive ? "md:-rotate-90 md:origin-left md:translate-y-full md:absolute md:bottom-8 md:text-lg whitespace-nowrap" : ""}>
                                                {persona.title}
                                            </span>
                                        </h3>

                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.p
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="text-text-secondary text-sm md:text-base leading-relaxed max-w-lg"
                                                >
                                                    {persona.description}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
