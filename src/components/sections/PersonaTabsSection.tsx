"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { SITE, PERSONA_TABS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tabImages: Record<string, string> = {
  beginner: "/images/persona-beginner.jpg",
  contest: "/images/persona-contest.jpg",
  beauty: "/images/persona-beauty.jpg",
  skin: "/images/persona-skin.jpg",
  maintenance: "/images/persona-maintenance.jpg",
};

export function PersonaTabsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const currentTab = PERSONA_TABS[activeTab];

  return (
    <section id="about" className="section-padding bg-bg-primary">
      <div className="container-site">
        <SectionHeading
          englishTitle="FOR YOU"
          japaneseTitle="あなたの目的に合った使い方"
          subtitle="タップして、あなたに合ったプランをチェック"
        />

        {/* タブボタン */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-10 md:mb-12 scrollbar-hide md:justify-center md:flex-wrap">
          {PERSONA_TABS.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(i)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                activeTab === i
                  ? "bg-accent text-white shadow-md shadow-accent/20"
                  : "bg-border-light text-text-secondary hover:bg-border hover:text-text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* タブコンテンツ */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-w-5xl mx-auto"
          >
            {/* ヒーロー画像 + 見出し */}
            <div className="relative rounded-2xl overflow-hidden mb-8">
              <div className="relative aspect-[21/9] md:aspect-[3/1]">
                <Image
                  src={tabImages[currentTab.id] || "/images/persona-beginner.jpg"}
                  alt={currentTab.label}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 960px"
                />
                {/* グラデーションオーバーレイ */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              </div>
              {/* テキストオーバーレイ */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-xl md:text-3xl font-bold text-white whitespace-pre-line leading-snug">
                  {currentTab.heading}
                </h3>
                {"subHeading" in currentTab && currentTab.subHeading && (
                  <p className="text-white/80 text-sm md:text-base mt-2 max-w-2xl">
                    {currentTab.subHeading}
                  </p>
                )}
              </div>
            </div>

            {/* ポイントカード */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentTab.points.map((point, i) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-border-light shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent flex items-center justify-center text-sm font-bold font-number">
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-text-primary mb-2">
                        {point.title}
                      </h4>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 医療免責事項（お肌のお悩みタブのみ） */}
            {"disclaimer" in currentTab && currentTab.disclaimer && (
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-300 rounded-xl">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-yellow-800 leading-relaxed">
                    {currentTab.disclaimer}
                  </p>
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="mt-8 text-center">
              <a
                href={SITE.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-cta text-white font-bold px-8 py-3.5 rounded-xl text-base transition-all duration-300 hover:brightness-110 hover:shadow-lg shadow-cta/20 active:scale-95"
              >
                {currentTab.ctaText}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
