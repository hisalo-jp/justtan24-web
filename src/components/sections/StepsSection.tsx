"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { MessageCircle, CreditCard, QrCode } from "lucide-react";
import { STEPS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  "message-circle": MessageCircle,
  "credit-card": CreditCard,
  "qr-code": QrCode,
};

export function StepsSection() {
  return (
    <section id="steps" className="section-padding bg-bg-secondary">
      <div className="container-site">
        <SectionHeading
          englishTitle="STEPS"
          japaneseTitle="ご利用までの流れ"
          subtitle="最短3分で申し込み完了。すぐにタンニングを始められます"
        />

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* 接続線（PCのみ） */}
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-border" />

            {STEPS.map((step, i) => {
              const IconComponent = iconMap[step.icon];
              return (
                <motion.div
                  key={step.number}
                  className="relative text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                  {/* ステップ番号 */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center mx-auto mb-5">
                    {IconComponent && <IconComponent className="w-6 h-6" />}
                  </div>
                  <span className="font-number font-bold text-sm text-accent">
                    STEP {step.number}
                  </span>
                  <h3 className="font-bold text-text-primary text-lg mt-2 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
