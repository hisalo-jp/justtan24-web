"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckSquare, Play } from "lucide-react";
import { REASONS } from "@/lib/constants";

export function AboutSection() {
    return (
        <section id="about" className="py-20 md:py-32 bg-white relative overflow-hidden">
            {/* うっすらとした背景装飾 */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-accent/5 to-transparent pointer-events-none" />

            <div className="container-site relative z-10">
                {/* セクションタイトル */}
                <div className="flex flex-col items-center text-center mb-12 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center justify-center gap-3"
                    >
                        {/* 太陽アイコンの代わりの装飾（CSSで表現するかアイコンを使用） */}
                        <svg width="40" height="40" viewBox="0 0 100 100" className="text-black" fill="currentColor">
                            <path d="M50 0L52 15L64 8L58 21L76 19L65 31L85 35L71 43L93 50L75 55L91 67L74 68L83 82L66 77L69 93L53 82L50 98L47 82L31 93L34 77L17 82L26 68L9 67L25 55L7 50L29 43L15 35L35 31L24 19L42 21L36 8L48 15L50 0Z" />
                        </svg>
                        <div className="flex flex-col items-start">
                            <span className="text-sm md:text-base font-bold text-gray-800 tracking-wider">
                                サブスクの日焼けサロン
                            </span>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-black tracking-tight mt-1">
                                JUST TAN 24 <span className="text-2xl md:text-3xl font-medium tracking-normal align-middle">とは</span>
                            </h2>
                        </div>
                    </motion.div>
                </div>

                {/* 2カラムレイアウト */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
                    {/* 左側：画像 */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="relative aspect-[4/3] w-full max-w-2xl mx-auto overflow-hidden rounded-sm shadow-2xl"
                    >
                        <Image
                            src="/images/about-machine.jpg"
                            alt="JUST TAN 24の最新タンニングマシン"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                    </motion.div>

                    {/* 右側：特徴リスト＆CTA */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col"
                    >
                        <ul className="flex flex-col gap-5 md:gap-7 mb-10">
                            {REASONS.map((reason, index) => (
                                <li key={index} className="flex items-center gap-4">
                                    <div className="flex-shrink-0">
                                        <CheckSquare className="w-6 h-6 md:w-8 md:h-8 text-[#00E5FF]" strokeWidth={2.5} />
                                    </div>
                                    <span className="text-base md:text-xl font-bold text-black">
                                        {reason.title}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <a
                            href="#shops"
                            className="inline-flex items-center justify-between bg-black text-white font-bold text-lg md:text-xl px-8 py-5 md:py-6 w-full max-w-md hover:bg-gray-900 transition-colors duration-300 group"
                        >
                            <span className="flex-1 text-center">店舗一覧を見る</span>
                            <Play className="w-5 h-5 fill-white text-white group-hover:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
