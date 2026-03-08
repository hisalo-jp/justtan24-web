"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-black">
      {/* プレミアムバックグラウンド */}
      <div className="absolute inset-0">
        <Image
          src="/images/premium_tanning_room_1772866817173.png"
          alt="Premium Tanning Room"
          fill
          className="object-cover opacity-40 brightness-50"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />
      </div>

      {/* 巨大なBACKGROUND TEXT */}
      <div className="bg-outline-text text-white/[0.03]">CONTACT</div>

      {/* 装飾 */}
      <div className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-accent/[0.04] blur-[120px]" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[300px] h-[300px] rounded-full bg-accent/[0.03] blur-[100px]" />

      <div className="container-site relative z-10 text-center">
        <motion.div
          className="max-w-3xl mx-auto p-10 md:p-14 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-display font-bold text-sm tracking-[0.3em] uppercase mb-4">
            START YOUR TANNING LIFE
          </p>
          <h2 className="text-white text-3xl md:text-5xl font-black mb-6 drop-shadow-lg">
            極上の日焼け体験を、今すぐ
          </h2>
          <p className="text-white/80 font-bold text-sm md:text-base mb-10 max-w-lg mx-auto leading-relaxed">
            LINEで友だち追加するだけで、最短3分で申し込み完了。
            <br className="hidden md:block" />
            24時間いつでも、あなたのペースで最高クラスのタンニングを始められます。
          </p>

          <a
            href={SITE.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#00B900] to-[#009900] text-white font-bold px-12 py-5 rounded-sm text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,185,0,0.4)] hover:scale-105 active:scale-95 w-full max-w-md mx-auto relative overflow-hidden group"
          >
            {/* ホバー時の光のエフェクト */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
            <MessageCircle className="w-6 h-6 fill-white relative z-10" />
            <span className="relative z-10">LINEで無料相談・予約</span>
            <ArrowRight className="w-5 h-5 ml-2 relative z-10" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
