"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { SHOPS_DATA } from "@/lib/shopsData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JapanMap } from "@/components/ui/JapanMap";

export function ShopsSection() {
  return (
    <section id="shops" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="container-site">
        <SectionHeading
          englishTitle="NATIONWIDE"
          japaneseTitle="全国展開中"
          subtitle="続々と新店舗オープン予定"
        />

        <div className="flex flex-col lg:flex-row items-center justify-between mt-16 max-w-6xl mx-auto gap-12 lg:gap-20">

          {/* 左側：テキスト＆CTA */}
          <div className="w-full lg:w-5/12 text-center lg:text-left z-10">
            <motion.h3
              className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              日本の日焼け需要を、<br className="max-md:hidden" />全てカバーする。
            </motion.h3>

            <motion.p
              className="text-white/60 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              JUST TAN 24は「日焼けインフラ」として、東京・大阪・新潟・群馬に展開中。さらに2024年内には合計10店舗への出店を予定しています。<br /><br />
              日本全国、どこに住んでいても「安く、早く、24時間いつでも」焼ける環境を提供し続けます。
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link
                href="/shops"
                className="group inline-flex items-center justify-center gap-3 bg-white/5 border border-white/20 hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 w-full sm:w-auto"
              >
                店舗一覧ページを見る
                <ArrowRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* 右側：日本マップビジュアル */}
          <div className="w-full lg:w-7/12 mt-10 lg:mt-0 relative">
            <div className="absolute inset-0 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />
            <JapanMap />
          </div>

        </div>
      </div>
    </section>
  );
}
