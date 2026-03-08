"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  englishTitle: string;
  japaneseTitle: string;
  subtitle?: string;
  align?: "center" | "left";
};

export function SectionHeading({
  englishTitle,
  japaneseTitle,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <motion.div
      className={`mb-12 md:mb-16 ${alignClass}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <p className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-text-primary/[0.04] uppercase tracking-wider select-none leading-none">
        {englishTitle}
      </p>
      <div
        className={`w-8 h-1 bg-accent mt-2 mb-4 ${align === "center" ? "mx-auto" : ""}`}
      />
      <h2 className="font-body text-xl md:text-2xl lg:text-3xl font-bold text-text-primary">
        {japaneseTitle}
      </h2>
      {subtitle && (
        <p className="mt-3 text-text-secondary text-sm md:text-base max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
