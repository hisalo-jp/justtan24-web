"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { REPRESENTATIVE } from "@/lib/constants";

export function RepresentativeSection() {
  return (
    <section className="relative py-20 md:py-28 bg-bg-dark text-white overflow-hidden">
      {/* 装飾 */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/[0.06] blur-[120px]" />

      <div className="container-site relative z-10">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent font-display font-bold text-sm tracking-[0.2em] uppercase mb-6">
            MESSAGE
          </p>
          <h2 className="text-white text-xl md:text-2xl font-bold mb-10">
            代表挨拶
          </h2>

          {/* 代表者写真 */}
          <div className="relative w-40 h-40 rounded-full overflow-hidden mx-auto mb-8 border-2 border-white/20 shadow-xl">
            <Image
              src="/images/representative-new.jpg"
              alt={REPRESENTATIVE.name}
              fill
              className="object-cover"
              sizes="160px"
              priority
            />
          </div>

          <blockquote className="text-white/80 leading-loose text-sm md:text-base mb-8">
            {REPRESENTATIVE.message}
          </blockquote>

          <div>
            <p className="font-bold text-white">
              {REPRESENTATIVE.name}
            </p>
            <p className="text-white/50 text-sm">{REPRESENTATIVE.title}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
