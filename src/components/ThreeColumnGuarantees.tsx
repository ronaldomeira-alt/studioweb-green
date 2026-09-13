"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export function ThreeColumnGuarantees() {
  const items = [
    {
      title: "Entrega rápida no seu domínio!",
      desc: "Desenvolvimento ágil e publicação no ar entre 7 e 14 dias úteis.",
    },
    {
      title: "Garantia de 100% de satisfação!",
      desc: "Ajustamos o layout e os elementos até você aprovar cada detalhe.",
    },
    {
      title: "Hospedagem Inclusa + SSL Grátis!",
      desc: "Servidores globais de alta velocidade sem mensalidades obrigatórias.",
    },
  ];

  return (
    <section id="vantagens" className="py-8 bg-black border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-[#090b0e] border border-white/10 hover:border-[#00ff66]/50 transition-all duration-300 group"
            >
              {/* Green diagonal arrow matching reference ↗ */}
              <div className="flex items-center justify-between mb-4">
                <ArrowUpRight className="w-6 h-6 text-[#00ff66] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                <span className="text-[10px] font-mono text-zinc-500 uppercase">
                  Garantia 0{index + 1}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 group-hover:text-[#00ff66] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
