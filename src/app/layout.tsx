import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RemoteMatch AI — Vagas Remotas & Currículo Sob Medida com IA',
  description:
    'Agregador inteligente de vagas remotas do Brasil (Remote Jobs BR) com motor de match de habilidades e agente de IA para gerar currículos personalizados sob medida para cada vaga.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="min-h-screen bg-[#0B0F19] text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
