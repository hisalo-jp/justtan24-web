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
            className="hidden md:block bg-white rounded-2xl border border-border-light shadow-sm overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* ヘッダー */}
            <div className="grid grid-cols-3 bg-bg-secondary border-b border-border-light">
              <div className="p-5" />
              <div className="p-5 text-center">
                <p className="text-text-muted text-xs uppercase tracking-wider mb-1">
                  一般的な日焼けサロン
                </p>
              </div>
              <div className="p-5 text-center bg-accent/5 border-l border-accent/10">
                <p className="text-accent font-bold text-xs uppercase tracking-wider mb-1">
                  JUST TAN 24
                </p>
              </div>
            </div>

            {/* 行 */}
            {COMPARISON.items.map((item, i) => (
              <div
                key={item.label}
                className={`grid grid-cols-3 ${
                  i !== COMPARISON.items.length - 1
                    ? "border-b border-border-light"
                    : ""
                }`}
              >
                <div className="p-5 flex items-center">
                  <p className="text-sm font-medium text-text-primary">
                    {item.label}
                  </p>
                </div>
                <div className="p-5 flex items-center justify-center">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 text-text-muted/50" />
                    <p className="text-sm text-text-muted">
                      {item.competitor}
                    </p>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-center bg-accent/[0.03] border-l border-accent/10">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-accent" />
                    <p
                      className={`text-sm ${item.highlight ? "font-bold text-accent" : "font-medium text-text-primary"}`}
                    >
                      {item.justtan}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* SP: カード形式 */}
          <div className="md:hidden space-y-3">
            {COMPARISON.items.map((item, i) => (
              <motion.div
                key={item.label}
                className="bg-white rounded-xl p-5 border border-border-light shadow-sm"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <p className="text-xs text-text-muted font-medium mb-3">
                  {item.label}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 text-text-muted/40" />
                    <p className="text-sm text-text-muted line-through">
                      {item.competitor}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-accent" />
                    <p
                      className={`text-sm ${item.highlight ? "font-bold text-accent" : "font-bold text-text-primary"}`}
                    >
                      {item.justtan}
                    </p>
                  </div>
                </div>
                {"justTanNote" in item && item.justTanNote && (
                  <p className="text-xs text-text-muted mt-1 text-right">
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
