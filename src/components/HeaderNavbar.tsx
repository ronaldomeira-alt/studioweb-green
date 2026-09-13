"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeaderNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Typographic Brand matching reference */}
        <a href="#" className="flex items-center gap-1 group">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
            STUDIO
          </span>
          <span className="text-xl sm:text-2xl font-black tracking-tight text-gold-gradient drop-shadow-[0_0_12px_rgba(212,175,55,0.4)]">
            WEB
          </span>
        </a>

        {/* Reference pill text badge */}
        <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-white/10 text-xs text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse shadow-[0_0_8px_#d4af37]" />
          <span>+140 sites profissionais entregues com excelência técnica</span>
        </div>

        {/* Navigation links & CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#vantagens"
            className="hidden sm:inline-block text-xs font-semibold text-zinc-300 hover:text-[#d4af37] transition-colors uppercase tracking-wider"
          >
            Vantagens
          </a>
          <a
            href="#para-quem"
            className="hidden sm:inline-block text-xs font-semibold text-zinc-300 hover:text-[#d4af37] transition-colors uppercase tracking-wider"
          >
            Para Quem É
          </a>
          <a
            href="#incluso"
            className="hidden md:inline-block text-xs font-semibold text-zinc-300 hover:text-[#d4af37] transition-colors uppercase tracking-wider"
          >
            O que está Incluso
          </a>

          <a
            href="https://wa.me/5583999520137?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20para%20criar%20um%20site%20profissional%20para%20minha%20empresa."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-black flex items-center gap-2 cursor-pointer uppercase tracking-wider"
          >
            <span>Quero Meu Site</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
