"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { COMPARISON } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ComparisonSection() {
  return (
    <section className="section-padding bg-bg-secondary">
      <div className="container-site">
        <SectionHeading
          englishTitle="COMPARE"
          japaneseTitle={COMPARISON.heading}
          subtitle="同じ頻度で通った場合のコストとサービスを比較"
        />

        <div className="max-w-3xl mx-auto">
          {/* PC: テーブル形式 */}
          <motion.div
            className="hidden md:block w-full max-w-4xl mx-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] rounded-2xl overflow-hidden glossy-card transition-all duration-700"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* ヘッダー */}
            <div className="grid grid-cols-[1.5fr_1fr_1fr] bg-bg-card text-center text-sm text-white">
              <div className="p-5" />
              <div className="p-5 text-center bg-gradient-to-b from-cyan-600/80 to-cyan-800/80 shadow-inner border-b border-white/10">
                <p className="text-white font-bold text-sm uppercase tracking-wider mb-1">
                  JUST TAN 24
                </p>
              </div>
              <div className="p-5 text-center bg-black/60 border-b border-white/10 flex items-center justify-center">
                <p className="text-text-muted/80 text-xs uppercase tracking-wider mb-1">
                  一般的な日焼けサロン
                </p>
              </div>
            </div>

            {/* 行 */}
            {COMPARISON.items.map((item, i) => (
              <div
                key={item.label}
                className={`grid grid-cols-[1.5fr_1fr_1fr] ${i !== COMPARISON.items.length - 1
                    ? "border-b border-white/10"
                    : ""
                  }`}
              >
                <div className="p-5 flex items-center bg-black/40">
                  <p className="text-sm font-bold text-text-secondary">
                    {item.label}
                  </p>
                </div>
                {/* JUST TAN 24 (Left) */}
                <div className="p-5 flex items-center justify-center bg-cyan-950/20 border-r border-white/10">
                  <div className="flex items-center gap-2 relative z-10">
                    <Check className="w-5 h-5 text-cyan-400" />
                    <p
                      className={`text-sm ${item.highlight ? "font-black text-cyan-300" : "font-bold text-text-primary"}`}
                    >
                      {item.justtan}
                    </p>
                  </div>
                </div>
                {/* 一般的なサロン (Right) */}
                <div className="p-5 flex items-center justify-center bg-black/20">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 text-text-muted/40" />
                    <p className="text-sm text-text-muted/60 line-through decoration-1">
                      {item.competitor}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* SP: カード形式 */}
          <div className="md:hidden space-y-6 max-w-sm mx-auto">
            {COMPARISON.items.map((item, i) => (
              <motion.div
                key={item.label}
                className="glossy-card rounded-2xl overflow-hidden shadow-lg border border-white/10"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {/* Label Header */}
                <div className="bg-black/60 text-white text-center py-3 font-bold text-sm border-b border-white/5">
                  {item.label}
                </div>

                <div className="p-4 space-y-4">
                  {/* JUST TAN 24 */}
                  <div className="bg-cyan-950/20 p-4 rounded-xl border border-cyan-500/20 flex flex-col items-center">
                    <p className="text-cyan-400 font-bold text-[10px] mb-2 tracking-widest uppercase">JUST TAN 24</p>
                    <div className="flex items-center justify-center gap-2 w-full">
                      <Check className="w-5 h-5 text-cyan-400 shrink-0" />
                      <p
                        className={`text-base ${item.highlight ? "font-black text-white" : "font-bold text-text-primary"}`}
                      >
                        {item.justtan}
                      </p>
                    </div>
                  </div>

                  {/* 一般的なサロン */}
                  <div className="bg-black/20 p-4 rounded-xl border border-white/5 flex flex-col items-center">
                    <p className="text-text-muted/60 font-bold text-[10px] mb-2 tracking-wide">一般的な日焼けサロン</p>
                    <div className="flex items-center justify-center gap-2 w-full">
                      <X className="w-4 h-4 text-text-muted/40 shrink-0" />
                      <p className="text-sm text-text-muted/60 line-through decoration-1">
                        {item.competitor}
                      </p>
                    </div>
                  </div>
                </div>

                {"justTanNote" in item && item.justTanNote && (
                  <p className="text-[10px] text-text-muted/80 pb-4 px-4 text-center">
                    {item.justTanNote}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
