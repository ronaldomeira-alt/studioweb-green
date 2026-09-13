"use client";

import React from "react";
import { HeaderNavbar } from "@/components/HeaderNavbar";
import { HeroExecutive } from "@/components/HeroExecutive";
import { ThreeColumnGuarantees } from "@/components/ThreeColumnGuarantees";
import { CriteriaTargetSection } from "@/components/CriteriaTargetSection";
import { WhatIsIncludedSection } from "@/components/WhatIsIncludedSection";
import { PricingCalculator } from "@/components/PricingCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FooterGreen } from "@/components/FooterGreen";
import { FloatingWhatsAppGreen } from "@/components/FloatingWhatsAppGreen";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-slate-100 relative overflow-x-hidden selection:bg-[#00ff66] selection:text-black">
      {/* Navbar */}
      <HeaderNavbar />

      {/* Hero Section matching reference (Portrait + Meeting & Pix Glass Notification Stacks) */}
      <HeroExecutive />

      {/* 3-Column Guarantees Bar with Diagonal Arrows ↗ */}
      <ThreeColumnGuarantees />

      {/* Criteria Section matching reference: "O Site da StudioWeb é pra você que:" with 6 cards and ⟶ */}
      <CriteriaTargetSection />

      {/* Inclusions & Offer Section matching reference: "Tudo que você vai ter acesso" with checklist & white card */}
      <WhatIsIncludedSection />

      {/* Interactive Project Calculator */}
      <PricingCalculator />

      {/* Frequently Asked Questions */}
      <FaqAccordion />

      {/* Footer */}
      <FooterGreen />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsAppGreen />
    </main>
  );
}
