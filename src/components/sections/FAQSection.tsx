"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 px-1 text-left group"
      >
        <span className="font-bold text-white text-sm md:text-base pr-4 group-hover:text-cyan-400 transition-colors">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 shrink-0 text-white/40 transition-transform duration-300 ${isOpen ? "rotate-180 text-cyan-400" : ""
            }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-5" : "max-h-0"
          }`}
      >
        <p className="px-1 text-white/80 text-sm leading-relaxed font-medium">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="section-padding bg-bg-primary">
      <div className="container-site">
        <SectionHeading
          englishTitle="FAQ"
          japaneseTitle="よくあるご質問"
        />

        <motion.div
          className="max-w-3xl mx-auto glossy-card rounded-3xl p-6 md:p-8 md:px-10 border border-white/10 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem
              key={i}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
