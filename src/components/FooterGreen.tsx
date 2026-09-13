"use client";

import React from "react";

export function FooterGreen() {
  return (
    <footer className="py-12 bg-black border-t border-white/10 text-zinc-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-base text-white">STUDIO</span>
          <span className="font-black text-base text-gold-gradient">WEB</span>
          <span className="text-zinc-600">|</span>
          <span>Desenvolvimento de Sites Profissionais de Alta Performance</span>
        </div>

        <div>
          © {new Date().getFullYear()} StudioWeb. Todos os direitos reservados.
        </div>

        <div className="flex items-center gap-4 text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Termos</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
        </div>
      </div>
    </footer>
  );
}
