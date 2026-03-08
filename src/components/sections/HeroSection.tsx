"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Play } from "lucide-react";
import { SITE, HERO } from "@/lib/constants";

/* --- ユーザー提供のビデオデータ (Kling AI スタイル) --- */
const VIDEO_DATA = [
  {
    id: "sunlight",
    src: "/images/videos/Serene_Sunlight_Benefits_Video.mp4",
    poster: "/images/concept_sunlight_face_close_1772869033213.png", // 代替ポスター
    title: "光と安らぎ (Serene Sunlight)",
    prompt: "A cinematic close-up of a person with perfectly glowing bronze skin, their face tilted slightly upward towards a brilliant, warm golden beam of natural sunlight... representing the mental and physical benefits of UV light.",
  },
  {
    id: "beach_couple",
    src: "/images/videos/Video Project 1.mp4",
    poster: "/images/concept_beach_caucasian_couple_1772869264992.png",
    title: "アクティブライフ (Active Life)",
    prompt: "A cinematic tracking shot of a young Caucasian man and woman, both with healthy, deep sun-kissed tanned skin, walking together along a beautiful coastline...",
  },
  {
    id: "kling_sample",
    src: "/images/videos/kling_20260307_作品__4074_0.mp4",
    poster: "/images/concept_beach_japanese_woman_1772869250244.png",
    title: "最高峰の肌作り (Peak Tanning)",
    prompt: "A cinematic wide shot of a fit, young Japanese woman with glowing, beautifully sun-tanned bronze skin, walking along a pristine white sand beach at sunset...",
  },
];

/* 3Dは重いので SSR を無効化して遅延読み込み */
const HeroParticles = dynamic(
  () =>
    import("@/components/ui/HeroParticles").then((mod) => mod.HeroParticles),
  { ssr: false },
);

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // 動画再生終了時のハンドラー
  const handleVideoEnded = () => {
    setCurrentIndex((prev) => (prev + 1) % VIDEO_DATA.length);
  };

  const currentVideo = VIDEO_DATA[currentIndex];
  return (
    <section className="relative h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-bg-dark">
      {/* プレミアム・シネマティック動画背景 (クロスフェード) */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentVideo.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <video
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnded}
              className="object-cover w-full h-full opacity-60 contrast-125 saturate-50"
              poster={currentVideo.poster}
              key={currentVideo.src} // ソース変更での強制リロード回避
            >
              <source src={currentVideo.src} type="video/mp4" />
            </video>
          </motion.div>
        </AnimatePresence>

        {/* ダークオーバーレイ＆グラデーション */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg-dark via-bg-dark/60 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg-dark/80 to-transparent" />
      </div>
      {/* メインのコンテント領域（フルスクリーン中央寄せ、カードなし） */}
      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-6 md:px-12 h-full flex flex-col items-center justify-center pb-32 text-center">
        <div className="max-w-4xl pt-20 flex flex-col items-center">
          {/* 特徴バッジ（横並び） */}
          <motion.div
            className="flex flex-wrap justify-center gap-2.5 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {HERO.badges.map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-1.5 bg-white/5 border border-white/20 text-white font-bold text-xs md:text-sm px-4 py-1.5 rounded-full backdrop-blur-md shadow-lg"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                {badge.label}
              </span>
            ))}
          </motion.div>

          {/* メインコピー — Kling風 超大型・ソリッドタイポグラフィ */}
          <motion.h1
            className="font-display text-center text-5xl md:text-6xl lg:text-[5.5rem] font-bold text-white leading-[1.05] mb-6 whitespace-pre-line tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {HERO.mainCopy.replace("日焼け体験を、", "日焼け体験を\n")}
          </motion.h1>

          {/* サブコピー */}
          <motion.p
            className="text-center text-white/90 font-bold text-base md:text-xl leading-relaxed mb-10 max-w-2xl drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            {HERO.subCopy}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a
              href={SITE.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cta to-green-500 text-bg-primary font-bold px-10 py-4 md:px-14 md:py-5 rounded-full text-lg transition-all duration-300 hover:brightness-125 hover:scale-[1.02] neon-shadow-green active:scale-95 tracking-wide ring-1 ring-white/20"
            >
              <MessageCircle className="w-5 h-5" />
              今すぐ申し込む
            </a>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
