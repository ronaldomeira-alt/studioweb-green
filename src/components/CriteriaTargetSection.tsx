"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export function CriteriaTargetSection() {
  const criteria = [
    "É empresário ou profissional liberal e quer parar de perder vendas para concorrentes com sites mais modernos.",
    "Quer parar de depender de indicações boca a boca ou redes sociais e ter um canal próprio gerando contatos todos os meses.",
    "Já investe ou deseja investir em tráfego pago (Google Ads ou Meta Ads) e precisa de uma Landing Page com taxa de conversão acima da média.",
    "Tem uma empresa consolidada, mas seu site atual é antigo, lento no celular ou passa uma imagem amadora para quem visita.",
    "É médico, advogado, dentista ou prestador de serviços e precisa transmitir autoridade de alto padrão imediatamente.",
    "Deseja receber notificações diárias de novos clientes clicando direto no seu WhatsApp comercial prontos para fechar contrato.",
  ];

  return (
    <section id="para-quem" className="py-24 bg-black relative z-10 bg-green-glow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title from reference image */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            O Site da StudioWeb{" "}
            <span className="text-[#00ff66] text-green-glow">
              é pra você que:
            </span>
          </h2>
        </div>

        {/* 2-Column Grid with 6 Cards matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {criteria.map((text, idx) => (
            <div
              key={idx}
              className="card-criteria p-5 sm:p-6 rounded-2xl flex items-start gap-4 group cursor-default"
            >
              {/* Green horizontal arrow matching reference */}
              <span className="text-[#00ff66] text-xl font-bold shrink-0 mt-0.5 group-hover:translate-x-1.5 transition-transform">
                ⟶
              </span>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Center Green Button from reference */}
        <div className="mt-14 flex flex-col items-center justify-center">
          <a
            href="https://wa.me/5583999520137?text=Ol%C3%A1!%20Me%20identifiquei%20com%20os%20pontos%20do%20site%20e%20quero%20um%20or%C3%A7amento%20para%20minha%20empresa."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-electric-green px-8 sm:px-10 py-4 rounded-lg text-sm sm:text-base font-black flex items-center justify-center gap-2 uppercase tracking-wider shadow-2xl"
          >
            <span>Quero alavancar minhas vendas agora!</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <p className="text-xs text-zinc-500 mt-2">
            Resposta rápida no WhatsApp em menos de 10 minutos
          </p>
        </div>
      </div>
    </section>
  );
}
