"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { REVIEWS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

const avatarImages: Record<string, string> = {
  "review-1": "/images/testimonial-1.jpg",
  "review-2": "/images/testimonial-2.jpg",
};

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-bg-primary">
      <div className="container-site">
        <SectionHeading
          englishTitle="VOICE"
          japaneseTitle="お客様の声"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              className="bg-white rounded-2xl p-7 border border-border-light shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <Quote className="w-8 h-8 text-accent/20 mb-4" />
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                {review.text}
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border-light">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={avatarImages[review.id] || "/images/testimonial-1.jpg"}
                    alt={review.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="font-bold text-text-primary text-sm">
                    {review.name}
                  </p>
                  <p className="text-text-muted text-xs">
                    {review.role} / {review.plan}ご利用
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
