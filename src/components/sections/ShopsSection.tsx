"use client";

import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import { STORES } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ShopsSection() {
  return (
    <section id="shops" className="section-padding bg-bg-secondary">
      <div className="container-site">
        <SectionHeading
          englishTitle="SHOPS"
          japaneseTitle="店舗一覧"
          subtitle="全店舗24時間365日営業・完全無人"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {STORES.map((store, i) => (
            <motion.div
              key={store.id}
              className="bg-white rounded-2xl overflow-hidden border border-border-light shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Googleマップ */}
              <div className="w-full h-48">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(store.mapQuery)}&output=embed&hl=ja`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  title={`${store.name}の地図`}
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* 店舗情報 */}
              <div className="p-5">
                <h3 className="font-bold text-text-primary text-lg mb-3">
                  {store.name}
                </h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <p className="text-text-secondary text-sm">
                      {store.address}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    <p className="text-text-secondary text-sm">
                      24時間営業（年中無休）
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
