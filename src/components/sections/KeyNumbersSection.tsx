"use client";

import { motion } from "framer-motion";
import { KEY_NUMBERS } from "@/lib/constants";

export function KeyNumbersSection() {
  return (
    <section className="py-12 md:py-16 bg-bg-secondary border-y border-border-light">
      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
          {KEY_NUMBERS.map((item, i) => (
            <motion.div
              key={item.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <p className="font-number font-bold text-5xl md:text-6xl text-text-primary leading-none">
                {item.number}
                <span className="text-accent text-2xl md:text-3xl ml-1">
                  {item.unit}
                </span>
              </p>
              <p className="mt-2 font-bold text-text-primary text-base">
                {item.label}
              </p>
              <p className="mt-1 text-text-secondary text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
