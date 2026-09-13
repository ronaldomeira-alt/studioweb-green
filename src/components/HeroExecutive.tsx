"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, DollarSign, ArrowRight, ShieldCheck, Zap } from "lucide-react";

export function HeroExecutive() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden bg-black bg-green-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* 1. Top Section from Reference: Strategist with Left & Right Notification Stacks */}
        <div className="relative mx-auto max-w-5xl flex flex-col items-center justify-center mb-10 sm:mb-14">
          <div className="relative w-full flex items-center justify-center">
            {/* Left Stack: Meeting Scheduled Cards (staggered & semi-transparent) */}
            <div className="hidden md:flex flex-col gap-2.5 absolute left-0 lg:left-4 z-20 w-64 lg:w-72">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 0.95, x: 0 }}
                transition={{ duration: 0.6 }}
                className="glass-notif p-2.5 sm:p-3 rounded-xl flex items-center gap-3 border border-white/15"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-[#00ff66] shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    Reunião Agendada
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66] animate-ping" />
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    Você agendou com um potencial cliente!
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 0.75, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="glass-notif p-2.5 sm:p-3 rounded-xl flex items-center gap-3 border border-white/10 opacity-75 scale-95"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-[#00ff66] shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Reunião Agendada</div>
                  <div className="text-[10px] text-zinc-400">
                    Novo lead solicitou proposta no site
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 0.5, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="glass-notif p-2 rounded-xl flex items-center gap-3 border border-white/5 opacity-50 scale-90"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-950/60 flex items-center justify-center text-[#00ff66] shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-zinc-300">Contato Recebido</div>
                  <div className="text-[9px] text-zinc-500">
                    Cliente clicou no WhatsApp do site
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Central Portrait of Strategist / Web Engineer (Matching Reference Studio Atmosphere) */}
            <div className="relative z-10 w-52 h-52 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border border-white/20 shadow-[0_0_60px_rgba(0,255,102,0.2)] bg-gradient-to-b from-zinc-800 to-black p-1">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                  alt="Especialista em Sites StudioWeb"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-75" />
              </div>
            </div>

            {/* Right Stack: Payment Received Cards (staggered & semi-transparent) */}
            <div className="hidden md:flex flex-col gap-2.5 absolute right-0 lg:right-4 z-20 w-64 lg:w-72">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 0.95, x: 0 }}
                transition={{ duration: 0.6 }}
                className="glass-notif p-2.5 sm:p-3 rounded-xl flex items-center gap-3 border border-white/15"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-[#00ff66] shrink-0 font-bold text-xs">
                  Pix
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    Transferência Recebida
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66] animate-ping" />
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    Você recebeu um pix de <strong className="text-[#00ff66]">R$ 5.000</strong> do cliente!
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 0.75, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="glass-notif p-2.5 sm:p-3 rounded-xl flex items-center gap-3 border border-white/10 opacity-75 scale-95"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-[#00ff66] shrink-0 font-bold text-xs">
                  Pix
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Transferência Recebida</div>
                  <div className="text-[10px] text-zinc-400">
                    Você recebeu um pix de <strong className="text-[#00ff66]">R$ 3.500</strong> do cliente!
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 0.5, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="glass-notif p-2 rounded-xl flex items-center gap-3 border border-white/5 opacity-50 scale-90"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-950/60 flex items-center justify-center text-[#00ff66] shrink-0 font-bold text-[10px]">
                  Pix
                </div>
                <div>
                  <div className="text-[11px] font-bold text-zinc-300">Transferência Recebida</div>
                  <div className="text-[9px] text-zinc-500">
                    Contrato aprovado diretamente pelo site
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 2. Main Title & Action Split Layout (Exact match with reference) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Display Headline */}
          <div className="lg:col-span-7 space-y-3 text-left">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#00ff66]">
              DO DESIGN AO CÓDIGO DE ALTA PERFORMANCE
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Não dependa mais da sorte,{" "}
              <span className="text-[#00ff66] text-green-glow block">
                e tenha um site que vende com previsibilidade.
              </span>
            </h1>
          </div>

          {/* Right Column: Sub-copy and High-Voltage Green Button */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Do design à publicação final, criamos sites profissionais, landing pages e plataformas em Next.js para transformar visitantes em reuniões agendadas e clientes pagantes todos os dias.
            </p>

            <div>
              <a
                href="https://wa.me/5583999520137?text=Ol%C3%A1!%20Quero%20alavancar%20minhas%20vendas%20com%20um%20novo%20site%20da%20StudioWeb."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-electric-green w-full py-4 px-6 rounded-lg text-sm sm:text-base font-black flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                <span>Quero alavancar minhas vendas agora!</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <p className="text-[11px] text-zinc-500 text-center mt-2">
                Clique no botão acima e solicite seu orçamento sem compromisso!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
