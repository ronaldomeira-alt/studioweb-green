import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudioWeb | Criação de Sites Profissionais de Alta Performance",
  description:
    "Não dependa mais da sorte, e tenha um site que vende com previsibilidade. Criamos sites profissionais e landing pages em Next.js para alavancar suas vendas.",
  keywords: [
    "criação de sites",
    "desenvolvimento de sites",
    "landing page",
    "fazer site profissional",
    "site que vende",
    "StudioWeb",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth dark">
      <body className="bg-[#060709] text-slate-100 antialiased selection:bg-[#d4af37] selection:text-black">
        {children}
      </body>
    </html>
  );
}
