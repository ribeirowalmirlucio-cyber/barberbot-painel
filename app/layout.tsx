import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BarberBot — Painel",
  description: "Painel administrativo da Minha Barbearia",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className={`${geist.className} h-full bg-zinc-950 text-zinc-100`}>{children}</body>
    </html>
  );
}
