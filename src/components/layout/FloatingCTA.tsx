"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/constants";

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // ヒーローセクションを超えたら表示
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="p-3 bg-bg-primary/95 backdrop-blur-sm border-t border-border">
        <a
          href={SITE.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-cta text-white font-bold py-3.5 rounded-xl text-base hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-cta/20"
        >
          <MessageCircle className="w-5 h-5" />
          {SITE.ctaText}
        </a>
      </div>
    </div>
  );
}
