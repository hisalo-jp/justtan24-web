"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Zap, Timer, User, Sun } from "lucide-react";
import { MACHINE } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  zap: Zap,
  timer: Timer,
  user: User,
  sun: Sun,
};

export function MachineSection() {
  return (
    <section id="machine" className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-accent/[0.03] blur-[120px]" />

      <div className="container-site relative z-10">
        <SectionHeading
          englishTitle="MACHINE"
          japaneseTitle="業界最強のタンニングマシン"
        />

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* マシン画像 */}
          <motion.div
            className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-border-light"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="/images/machine-neon-bg.jpg"
              alt="SUN SHOWER V6 タンニングマシン"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* マシン情報 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3 className="font-display font-bold text-2xl md:text-3xl text-text-primary mb-2">
              {MACHINE.name}
            </h3>
            <p className="text-accent font-bold text-sm mb-4">
              {MACHINE.type} / {MACHINE.wattage}
            </p>
            <p className="text-text-secondary leading-relaxed mb-8">
              {MACHINE.description}
            </p>

            {/* スペックカード */}
            <div className="grid grid-cols-2 gap-3">
              {MACHINE.features.map((feature, i) => {
                const IconComponent = iconMap[feature.icon];
                return (
                  <motion.div
                    key={feature.label}
                    className="bg-bg-secondary rounded-xl p-4 border border-border-light"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  >
                    {IconComponent && (
                      <IconComponent className="w-5 h-5 text-accent mb-2" />
                    )}
                    <p className="text-text-muted text-xs mb-1">
                      {feature.label}
                    </p>
                    <p className="font-bold text-text-primary text-sm">
                      {feature.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* スペック詳細 */}
            <div className="mt-6 p-4 bg-bg-secondary rounded-xl border border-border-light">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">ランプ数</span>
                <span className="font-bold text-text-primary font-number">
                  {MACHINE.lamps}
                </span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-text-muted">最大使用時間</span>
                <span className="font-bold text-text-primary font-number">
                  {MACHINE.maxTime}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
