"use client";

import { motion } from "framer-motion";
import { Star, MessageCircle } from "lucide-react";
import { SITE, PRICING_PLANS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PricingSection() {
  return (
    <section id="pricing" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="container-site relative z-10">
        <div className="text-center mb-12 relative flex flex-col items-center justify-center">
          <h2 className="text-5xl md:text-7xl font-black text-white/[0.03] tracking-widest absolute uppercase">SERVICE</h2>
          <div className="w-px h-6 bg-white/20 mb-4" />
          <p className="text-lg md:text-xl font-bold relative z-10 text-white">サービス内容 / 料金</p>
        </div>

        <div className="text-center mb-8 text-white">
          <p className="font-bold text-sm md:text-base mb-2">サブスク利用・ビジター利用からお選びいただけます</p>
          <p className="text-xs text-text-muted">※記載金額は全て税込</p>
        </div>

        {/* PC Table */}
        <div className="hidden md:block w-full max-w-4xl mx-auto mb-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] rounded-2xl overflow-hidden glossy-card transition-all duration-700">
          <div className="grid grid-cols-[1.2fr_1.5fr_1.5fr_1fr] bg-bg-card text-center font-bold text-sm text-white">
            {/* Headers */}
            <div className="col-start-2 grid grid-cols-2 bg-gradient-to-b from-orange-600/80 to-orange-800/80 text-white py-3 shadow-inner border-b border-white/10">
              <div>施術時間</div>
              <div>サブスク利用</div>
            </div>
            <div className="col-start-3 grid grid-cols-2 bg-gradient-to-b from-cyan-600/80 to-cyan-800/80 text-white py-3 shadow-inner border-b border-white/10">
              <div>施術時間</div>
              <div>ビジター利用</div>
            </div>
            <div className="col-start-4 bg-white/5 text-text-secondary py-2 flex items-center justify-center border-b border-white/10">
              登録手数料
            </div>

            {/* Rows map */}
            {PRICING_PLANS.map((plan, idx) => (
              <div key={plan.id} className="contents">
                {/* Plan Name */}
                <div className="bg-black/60 text-white flex items-center justify-center p-3 text-sm border-b border-white/10">
                  {plan.name}
                </div>
                {/* Subscription */}
                <div className="grid grid-cols-2 bg-orange-950/20 border-b border-white/10">
                  <div className="flex items-center justify-center bg-black/20 text-text-secondary">{plan.duration}</div>
                  <div className="flex items-center justify-center text-lg">{plan.monthlyPriceDisplay}<span className="text-[10px] text-text-muted font-normal ml-1">円/月</span></div>
                </div>
                {/* Visitor */}
                <div className="grid grid-cols-2 bg-cyan-950/20 border-b border-white/10">
                  <div className="flex items-center justify-center bg-black/20 text-text-secondary">{plan.duration.replace("毎日", "")}</div>
                  <div className="flex items-center justify-center text-lg">{plan.visitorPriceDisplay}<span className="text-[10px] text-text-muted font-normal ml-1">円/回</span></div>
                </div>
                {idx === 0 && (
                  <div className="bg-white/5 flex items-center justify-center text-lg row-span-3 border-b border-white/10">
                    {plan.registrationFeeDisplay}円
                  </div>
                )}
              </div>
            ))}

            {/* Footer row */}
            <div className="col-span-1 bg-black/80 text-text-muted py-3 flex items-center justify-center">
              支払い方法
            </div>
            <div className="col-span-3 bg-white/5 text-text-secondary py-3 flex items-center justify-center">
              クレジットカードのみ
            </div>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-6 max-w-sm mx-auto mb-12">
          {PRICING_PLANS.map((plan) => (
            <div key={plan.id} className="glossy-card rounded-2xl overflow-hidden shadow-lg border border-white/10">
              <div className="bg-black/60 text-white text-center py-3 font-bold border-b border-white/5">
                {plan.name}
              </div>
              <div className="p-4 space-y-4">
                <div className="bg-orange-950/20 p-4 rounded-xl border border-orange-500/20 text-center">
                  <p className="text-orange-400 font-bold text-xs mb-1">サブスク利用 ({plan.duration})</p>
                  <p className="text-2xl font-black text-white">{plan.monthlyPriceDisplay}<span className="text-sm text-text-muted font-bold ml-1">円/月</span></p>
                </div>
                <div className="bg-cyan-950/20 p-4 rounded-xl border border-cyan-500/20 text-center">
                  <p className="text-cyan-400 font-bold text-xs mb-1">ビジター利用 ({plan.duration.replace("毎日", "")})</p>
                  <p className="text-xl font-black text-white">{plan.visitorPriceDisplay}<span className="text-sm font-bold ml-1 text-text-muted">円/回</span></p>
                </div>
              </div>
            </div>
          ))}
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-center font-bold text-white shadow-sm">
            登録手数料: 3,000円
          </div>
        </div>

        {/* CTA Area */}
        <div className="text-center mt-12 text-white">
          <p className="text-xl md:text-3xl font-black mb-6 tracking-tight">断然サブスク申し込みがお得！！</p>
          <p className="text-sm md:text-base font-bold mb-4">＼ 今すぐ相談＆お申し込み ／</p>
          <a
            href={SITE.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cta to-green-500 text-bg-primary font-bold px-12 py-5 text-lg transition-all duration-500 hover:brightness-125 neon-shadow-green hover:scale-[1.02] active:scale-95 w-full max-w-md mx-auto rounded-sm backdrop-blur-sm relative overflow-hidden group"
          >
            {/* ホバーシマー */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
            <MessageCircle className="w-5 h-5 fill-bg-primary relative z-10" />
            <span className="relative z-10">LINEでお問い合わせ</span>
          </a>
        </div>
      </div>
    </section>
  );
}
