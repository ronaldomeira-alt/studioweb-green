"use client";

import React, { useState } from "react";
import { Calculator, ArrowRight, Check } from "lucide-react";

export function PricingCalculator() {
  const [projectType, setProjectType] = useState<"landing" | "institucional" | "plataforma">("landing");
  const [urgency, setUrgency] = useState<"normal" | "urgente">("normal");

  const plans = {
    landing: {
      nome: "Landing Page de Alta Conversão",
      prazo: urgency === "urgente" ? "5 dias úteis" : "7 a 10 dias úteis",
      foco: "Google Ads, Meta Ads e vendas diretas no WhatsApp",
      beneficios: [
        "Design ultra-focado em conversão de clientes",
        "Redação persuasiva de venda completa",
        "Integração rápida com WhatsApp comercial",
      ],
    },
    institucional: {
      nome: "Site Institucional de Autoridade",
      prazo: urgency === "urgente" ? "8 dias úteis" : "12 a 14 dias úteis",
      foco: "Clínicas, consultórios, advogados e indústrias",
      beneficios: [
        "Multi-páginas completas (Quem Somos, Serviços, Contato)",
        "Otimização avançada para o Google (SEO)",
        "Painel administrativo simples incluso",
      ],
    },
    plataforma: {
      nome: "Catálogo ou Plataforma Web Sob Medida",
      prazo: urgency === "urgente" ? "12 dias úteis" : "15 a 20 dias úteis",
      foco: "Empresas com múltiplos produtos, cardápios ou agendamento",
      beneficios: [
        "Filtros interativos e visualização avançada",
        "Estrutura escalável em Next.js",
        "Área administrativa para gerenciar produtos",
      ],
    },
  };

  const current = plans[projectType];

  return (
    <section className="py-20 bg-black relative z-10 border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/40 border border-[#d4af37]/30 text-xs font-bold text-[#d4af37] uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Calculadora de Projeto
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Descubra a estrutura ideal para sua empresa
          </h2>
          <p className="mt-2 text-zinc-400 text-sm">
            Selecione o modelo desejado para visualizar prazo e diferenciais técnicos.
          </p>
        </div>

        <div className="bg-[#0b0d11] p-6 sm:p-8 rounded-2xl border border-white/10">
          {/* Project Type Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            {(
              [
                ["landing", "Landing Page"],
                ["institucional", "Site Institucional"],
                ["plataforma", "Catálogo / Plataforma"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setProjectType(key)}
                className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  projectType === key
                    ? "bg-gradient-to-r from-[#f5e6b3] via-[#d4af37] to-[#b8860b] text-black shadow-[0_0_20px_rgba(212,175,55,0.35)]"
                    : "bg-white/[0.04] text-zinc-300 hover:bg-white/[0.08] border border-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Details Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-4 border-t border-white/10">
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-xl font-bold text-white">{current.nome}</h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                <strong className="text-zinc-200">Recomendado para:</strong> {current.foco}
              </p>

              <div className="space-y-2 pt-2">
                {current.beneficios.map((b, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <Check className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 bg-black/60 p-5 rounded-xl border border-white/10 text-center flex flex-col justify-between">
              <div>
                <span className="text-[11px] text-zinc-400 uppercase tracking-wider block">
                  Prazo Estimado de Entrega
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#d4af37] block mt-1">
                  {current.prazo}
                </span>
                <span className="text-[10px] text-zinc-500 block mt-1">
                  Com tudo configurado e publicado no ar
                </span>
              </div>

              <div className="mt-6">
                <a
                  href={`https://wa.me/5583999520137?text=Ol%C3%A1!%20Simulei%20o%20projeto%20de%20${current.nome}%20no%20site%20da%20StudioWeb%20e%20gostaria%20de%20um%20or%C3%A7amento.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full py-3.5 px-4 rounded-lg text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Pedir Orçamento Deste Projeto</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
