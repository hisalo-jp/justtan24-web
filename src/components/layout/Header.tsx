"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SITE, NAV_ITEMS } from "@/lib/constants";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // メニュー開閉時のスクロール制御
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-bg-primary/95 backdrop-blur-md shadow-sm border-b border-border-light"
          : "bg-transparent"
      }`}
    >
      <div className="container-site flex items-center justify-between h-16 md:h-20">
        {/* ロゴ */}
        <a
          href="/"
          className="font-display font-bold text-lg md:text-xl tracking-tight text-text-primary"
        >
          {SITE.name}
        </a>

        {/* PC ナビゲーション */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-text-secondary hover:text-accent transition-colors text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href={SITE.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cta text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:brightness-110 hover:shadow-lg shadow-cta/20 transition-all duration-300 active:scale-95"
          >
            {SITE.ctaText}
          </a>
        </nav>

        {/* SP ハンバーガーボタン */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-text-primary"
          aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* SP メニュー */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-bg-primary/98 backdrop-blur-lg z-40">
          <nav className="container-site py-8 flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-4 text-text-primary text-lg font-medium border-b border-border-light hover:text-accent transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={SITE.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center bg-cta text-white font-bold py-4 rounded-xl text-base hover:brightness-110 transition-all"
            >
              {SITE.ctaText}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
