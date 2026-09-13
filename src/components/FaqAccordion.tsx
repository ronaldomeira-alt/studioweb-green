"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export function FaqAccordion() {
  const faqs = [
    {
      q: "Em quanto tempo meu site profissional estará pronto?",
      a: "Nosso prazo médio de entrega varia de 7 a 14 dias úteis, dependendo do tipo de projeto (Landing Page ou Site Institucional). O prazo começa a contar a partir do briefing inicial.",
    },
    {
      q: "Eu preciso contratar hospedagem separada?",
      a: "Não. Nós configuramos sua aplicação em infraestrutura de nuvem global de altíssima velocidade (Vercel/Cloudflare) com custo zero ou insignificante de servidor e certificado SSL de segurança já incluso.",
    },
    {
      q: "Vou conseguir alterar textos e fotos depois?",
      a: "Sim. Nossos projetos contam com painel administrativo simples e intuitivo para que você ou sua equipe possam fazer alterações diárias de conteúdo sem precisar saber programar.",
    },
    {
      q: "Qual a garantia de que vou gostar do resultado?",
      a: "Trabalhamos com garantia de 100% de satisfação. O site passa por etapas de aprovação de design e ajustes até ficar exatamente como você imaginou.",
    },
    {
      q: "Como faço para solicitar um orçamento agora?",
      a: "Basta clicar em qualquer botão do site para ser direcionado ao nosso WhatsApp oficial. Faremos um diagnóstico rápido e enviaremos uma proposta personalizada.",
    },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 bg-black relative z-10 border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-zinc-400 mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#d4af37]" />
            Dúvidas Frequentes
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className="bg-[#0b0d11] rounded-xl border border-white/10 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : index)}
                  className="w-full px-6 py-4.5 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-white">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 transition-transform duration-200 shrink-0 ml-3 ${
                      isOpen ? "rotate-180 text-[#d4af37]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
