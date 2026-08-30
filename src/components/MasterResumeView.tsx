'use client';

import React, { useState } from 'react';
import {
  Printer,
  Copy,
  Check,
  Edit,
  Share2,
  FileText,
  ExternalLink,
  Link as LinkIcon,
  MessageCircle
} from 'lucide-react';
import Link from 'next/link';
import { UserProfile } from '@/lib/types';

interface MasterResumeViewProps {
  profile: UserProfile;
  onEditProfile: () => void;
}

export function MasterResumeView({ profile, onEditProfile }: MasterResumeViewProps) {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPublicLink = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const shareUrl = `${origin}/curriculo`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedType('link');
    setTimeout(() => setCopiedType(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Controls */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-lg font-bold text-white">Currículo Padrão (Master CV)</h2>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Formato Executivo 1 Página A4
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Seu currículo oficial sincronizado, pronto para impressão e compartilhamento público.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Link to public page */}
          <Link
            href="/curriculo"
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
            title="Abrir página isolada de compartilhamento"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span>Abrir Página Pública</span>
          </Link>

          <button
            onClick={handleCopyPublicLink}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
            title="Copiar link direto para envio a recrutadores"
          >
            {copiedType === 'link' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <LinkIcon className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{copiedType === 'link' ? 'Link Copiado!' : 'Copiar Link Público'}</span>
          </button>

          <button
            onClick={onEditProfile}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
          >
            <Edit className="w-3.5 h-3.5 text-emerald-400" />
            <span>Editar Perfil</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20 hover:scale-[1.02] transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir 1 Página (PDF)</span>
          </button>
        </div>
      </div>

      {/* Executive Clean Resume Sheet (A4 Proportion) */}
      <div className="max-w-4xl mx-auto bg-white text-slate-900 rounded-2xl p-6 sm:p-10 md:p-12 shadow-2xl printable-resume border border-slate-200 select-text font-sans">
        
        {/* Header Block */}
        <header className="border-b border-slate-300 pb-3 mb-3.5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              {profile.fullName}
            </h1>
            <span className="text-xs sm:text-sm font-bold text-emerald-800 tracking-wide">
              {profile.headline.split('|')[0]}
            </span>
          </div>

          <div className="cv-contact flex items-center flex-wrap gap-y-1.5 gap-x-3 text-xs text-slate-600 mt-2 font-medium">
            <span>{profile.email}</span>
            <span className="text-slate-300">•</span>
            <span>{profile.phone}</span>
            <span className="text-slate-300">•</span>
            <span>{profile.location}</span>
            <span className="text-slate-300">•</span>
            <a
              href="https://calcforgetools.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 font-bold hover:underline"
            >
              Akiom.ai
            </a>
            <span className="text-slate-300">•</span>
            <a
              href={profile.website || 'https://calcforgetools.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 font-bold hover:underline"
            >
              calcforgetools.com
            </a>
            {profile.github && (
              <>
                <span className="text-slate-300">•</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-semibold hover:underline"
                >
                  GitHub: Mauthope
                </a>
              </>
            )}
          </div>
        </header>

        {/* 1. Resumo Profissional */}
        <section className="cv-section mb-3.5">
          <h2 className="cv-section-title text-xs font-extrabold uppercase tracking-wider text-emerald-800 border-b border-slate-200 pb-1 mb-1.5">
            Resumo Profissional
          </h2>
          <p className="cv-body text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify">
            {profile.summary}
          </p>
        </section>

        {/* 2. Competências Técnicas & Tecnologias */}
        <section className="cv-section mb-3.5">
          <h2 className="cv-section-title text-xs font-extrabold uppercase tracking-wider text-emerald-800 border-b border-slate-200 pb-1 mb-1.5">
            Competências Técnicas &amp; Tecnologias
          </h2>
          <div className="cv-body text-xs sm:text-[12.5px] text-slate-700 space-y-1 leading-snug">
            <p>
              <strong className="text-slate-900 font-bold">Inteligência Artificial &amp; Automação:</strong> Akiom.ai (Agentes Autônomos), Engenharia de Prompts (Gemini / Whisper / OpenAI), Transcrição de Áudio e Voz, Webhooks da Meta WhatsApp Cloud API (HMAC SHA-256), Asaas Payment Gateway.
            </p>
            <p>
              <strong className="text-slate-900 font-bold">Desenvolvimento Full-Stack:</strong> Next.js (App Router, Server Actions), React, TypeScript, Tailwind CSS, Node.js, Python, Supabase (PostgreSQL, RLS, Realtime), REST APIs, Docker, Git &amp; GitHub Actions, Vercel.
            </p>
            <p>
              <strong className="text-slate-900 font-bold">Engenharia &amp; Melhoria Contínua:</strong> LeanFlow (Custo Evitado), Lean Manufacturing, Kaizen, 5S, Mapeamento de Fluxo de Valor (VSM), OEE e Cronoanálise de Processos.
            </p>
          </div>
        </section>

        {/* 3. Experiências & Projetos em Produção */}
        <section className="cv-section mb-3.5">
          <h2 className="cv-section-title text-xs font-extrabold uppercase tracking-wider text-emerald-800 border-b border-slate-200 pb-1 mb-2">
            Experiência Profissional &amp; Principais Projetos
          </h2>
          <div className="space-y-3">
            {profile.experiences.slice(0, 3).map((exp) => (
              <div key={exp.id} className="space-y-0.5">
                <div className="flex items-baseline justify-between gap-1 flex-wrap">
                  <h3 className="cv-item-title text-xs sm:text-[13px] font-bold text-slate-900">
                    {exp.position} <span className="cv-item-company text-emerald-800 font-semibold">— {exp.company}</span>
                  </h3>
                  <span className="cv-item-date text-[11px] text-slate-500 font-medium shrink-0">{exp.startDate} – {exp.endDate}</span>
                </div>
                <p className="cv-body text-xs text-slate-600 leading-snug">{exp.description}</p>
                <ul className="list-disc list-outside pl-4 space-y-0.5 text-xs text-slate-700">
                  {exp.highlights.slice(0, 2).map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-snug">{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Formação Acadêmica & Idiomas (2 Columns) */}
        <footer className="cv-section grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
          <div>
            <h2 className="cv-section-title text-xs font-extrabold uppercase tracking-wider text-emerald-800 border-b border-slate-200 pb-1 mb-1.5">
              Formação Acadêmica
            </h2>
            <div className="cv-body space-y-1.5 text-xs text-slate-700">
              <div>
                <p className="font-bold text-slate-900">Pós-Graduação em Engenharia de Segurança do Trabalho</p>
                <p className="text-slate-500 text-[11px]">Especialização Concluída</p>
              </div>
              <div>
                <p className="font-bold text-slate-900">Bacharelado em Engenharia Bioenergética</p>
                <p className="text-slate-500 text-[11px]">Graduação Concluída</p>
              </div>
              <div>
                <p className="font-bold text-slate-900">Desenvolvimento Full-Stack &amp; IA Aplicada</p>
                <p className="text-slate-500 text-[11px]">Competência prática e autodidata com produtos em produção</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="cv-section-title text-xs font-extrabold uppercase tracking-wider text-emerald-800 border-b border-slate-200 pb-1 mb-1.5">
              Idiomas &amp; Informações
            </h2>
            <div className="cv-body space-y-1 text-xs text-slate-700">
              <p>
                <strong className="font-bold text-slate-900">Português:</strong> Nativo
              </p>
              <p>
                <strong className="font-bold text-slate-900">Inglês:</strong> Básico (Leitura técnica)
              </p>
              <p>
                <strong className="font-bold text-slate-900">Akiom.ai:</strong> Plataforma autônoma de IA via WhatsApp
              </p>
              <p>
                <strong className="font-bold text-slate-900">LeanFlow:</strong> Sistema Lean &amp; Custo Evitado (Em Dev)
              </p>
              <p>
                <strong className="font-bold text-slate-900">CalcForgeTools:</strong> calcforgetools.com
              </p>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
