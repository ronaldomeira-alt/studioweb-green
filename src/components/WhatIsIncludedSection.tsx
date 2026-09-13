"use client";

import React from "react";
import { Check, ShieldCheck, ArrowRight, Zap, Award } from "lucide-react";

export function WhatIsIncludedSection() {
  const inclusions = [
    "Design exclusivo e sob medida (zero templates genéricos ou temas prontos)",
    "Redação comercial persuasiva (copywriting) inclusa para engajar seu cliente",
    "Código ultra-veloz em Next.js com carregamento instantâneo em menos de 0.5s",
    "100% responsivo e calibrado para qualquer tamanho de smartphone ou desktop",
    "Botões estratégicos de ação com direcionamento imediato para o seu WhatsApp",
    "Otimização completa para os mecanismos de busca do Google (SEO)",
    "Certificado de Segurança SSL e configuração profissional do domínio",
    "Painel administrativo simples para você atualizar fotos e textos sem depender de ninguém",
  ];

  return (
    <section id="incluso" className="py-24 bg-[#050608] relative z-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title from reference image */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Tudo que{" "}
            <span className="text-gold-gradient text-gold-glow">
              você vai ter acesso
            </span>{" "}
            na entrega do seu site
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto">
            Além do código-fonte ser 100% de sua propriedade, cuidamos de cada detalhe técnico e visual para você não se preocupar com nada:
          </p>
        </div>

        {/* 2-Column Split: Inclusions checklist + High-contrast Offer card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Dark Inclusions Checklist */}
          <div className="lg:col-span-7 bg-[#0b0d11] p-7 sm:p-9 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase tracking-widest text-[#d4af37]">
                PACOTE COMPLETO DE DESENVOLVIMENTO
              </span>
              <ul className="space-y-3.5 pt-2">
                {inclusions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-zinc-200 text-sm sm:text-base">
                    <div className="w-5 h-5 rounded bg-amber-950/50 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-500">
              <span>Sem custos ocultos ou taxas surpresa</span>
              <span className="text-[#d4af37] font-semibold">Garantia StudioWeb</span>
            </div>
          </div>

          {/* Right Column: High-Contrast Offer Card (Matching reference white card) */}
          <div className="lg:col-span-5 bg-white text-zinc-900 p-7 sm:p-9 rounded-2xl shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-amber-700" />
                Oportunidade de Mercado
              </div>

              <h3 className="text-2xl font-black text-zinc-900 leading-tight">
                Seu site no ar em até 14 dias com acompanhamento direto.
              </h3>

              <p className="text-zinc-700 text-sm leading-relaxed">
                Diferente de agências tradicionais que levam meses para entregar um site lento e cheio de problemas, nossa engenharia entrega sua presença digital pronta para vender com nota 100 no Google e sem mensalidades obrigatórias.
              </p>

              <div className="p-4 rounded-xl bg-zinc-100 border border-zinc-200 space-y-2 text-xs text-zinc-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <strong className="text-zinc-800">Garantia Total:</strong> Ajustes até sua aprovação.
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-600" />
                  <strong className="text-zinc-800">Código 100% Seu:</strong> Sem dependência de agência.
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://wa.me/5583999520137?text=Ol%C3%A1!%20Vi%20tudo%20o%20que%20est%C3%A1%20incluso%20no%20site%20da%20StudioWeb%20e%20quero%20solicitar%20uma%20proposta."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-lg bg-black text-[#d4af37] hover:bg-zinc-900 hover:text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl cursor-pointer transition-all hover:scale-[1.02]"
              >
                <span>Solicitar Minha Proposta</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-zinc-500 text-center mt-2">
                Atendimento direto com o especialista
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
