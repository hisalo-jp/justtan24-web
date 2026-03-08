"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { REASONS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasonImages: Record<string, string> = {
  "01": "/images/premium_fitness_model_1772866830640.png",
  "02": "/images/reason-machine-solid.jpg",
  "03": "/images/reason-24h.jpg",
  "04": "/images/premium_booking_app_line.jpg",
};

export function ReasonsSection() {
  return (
    <section className="section-padding bg-black relative overflow-hidden">
      {/* 巨大な背景アウトラインテキスト */}
      <div className="bg-outline-text text-white/[0.03]">REASON</div>

      {/* 装飾グラデーション */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/[0.02] blur-[100px]" />

      <div className="container-site relative z-10">
        <SectionHeading
          englishTitle="REASON"
          japaneseTitle="選ばれる4つの理由"
        />

        <div className="max-w-5xl mx-auto space-y-10 md:space-y-16">
          {REASONS.map((reason, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={reason.number}
                className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-6 md:gap-10 items-center`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {/* 画像 */}
                <div className="w-full md:w-1/2 group">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glossy-card hover:neon-shadow-cyan transition-shadow duration-500">
                    <Image
                      src={reasonImages[reason.number] || "/images/premium_tanning_room_1772866817173.png"}
                      alt={reason.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                {/* テキスト */}
                <div className="w-full md:w-1/2 flex flex-col items-start px-2">
                  <div className="flex items-end gap-3 mb-4">
                    <span className="text-accent text-glow-cyan font-number font-black text-5xl leading-none">
                      {reason.number}
                    </span>
                    <span className="text-white/30 font-display font-bold text-sm tracking-[0.15em] uppercase mb-1">
                      REASON
                    </span>
                  </div>
                  <h3 className="font-black text-white text-2xl md:text-3xl mb-4 leading-tight drop-shadow-md">
                    {reason.title}
                  </h3>
                  <p className="text-white/70 font-bold text-sm md:text-base leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
