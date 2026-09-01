'use client';

import React from 'react';
import { UserProfile } from '@/lib/types';

interface ResumeDocumentProps {
  profile: UserProfile;
}

export function ResumeDocument({ profile }: ResumeDocumentProps) {
  return (
    <div className="printable-resume bg-white text-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 shadow-2xl border border-slate-200/80 select-text font-sans leading-snug w-full mx-auto transition-all">
      {/* 1. Header Block */}
      <header className="border-b-2 border-slate-900 pb-3 mb-3">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-950 tracking-tight uppercase leading-tight">
            {profile.fullName}
          </h1>
          <span className="text-xs sm:text-sm font-bold text-emerald-800 tracking-wide">
            {profile.headline.split('|')[0]}
          </span>
        </div>

        <div className="flex items-center flex-wrap gap-y-1.5 gap-x-2 text-xs sm:text-[11.5px] text-slate-700 mt-2 font-medium">
          <span>{profile.email}</span>
          <span className="text-slate-400 hidden sm:inline">•</span>
          <span>{profile.phone}</span>
          <span className="text-slate-400 hidden sm:inline">•</span>
          <span>{profile.location}</span>
          <span className="text-slate-400 hidden sm:inline">•</span>
          <a
            href="https://calcforgetools.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 font-bold hover:underline"
          >
            Akiom.ai
          </a>
          <span className="text-slate-400 hidden sm:inline">•</span>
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
              <span className="text-slate-400 hidden sm:inline">•</span>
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

      {/* 2. Resumo Profissional */}
      <section className="mb-3">
        <h2 className="text-xs sm:text-[12px] font-black uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5 flex items-center justify-between">
          <span>Resumo Profissional</span>
        </h2>
        <p className="text-xs sm:text-[11.5px] text-slate-800 leading-relaxed text-left sm:text-justify">
          {profile.summary}
        </p>
      </section>

      {/* 3. Competências Técnicas & Tecnologias */}
      <section className="mb-3">
        <h2 className="text-xs sm:text-[12px] font-black uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5">
          Competências Técnicas &amp; Tecnologias
        </h2>
        <div className="text-xs sm:text-[11px] text-slate-800 space-y-1.5 sm:space-y-0.5 leading-snug">
          <p>
            <strong className="text-slate-950 font-bold">Inteligência Artificial &amp; Automação:</strong> Akiom.ai (Agentes Autônomos), Engenharia de Prompts (Gemini / Whisper / OpenAI), Transcrição de Voz, Webhooks da Meta WhatsApp Cloud API (HMAC SHA-256), Asaas Payment Gateway.
          </p>
          <p>
            <strong className="text-slate-950 font-bold">Desenvolvimento Full-Stack:</strong> Next.js (App Router, Server Actions), React, TypeScript, Tailwind CSS, Node.js, Python, Supabase (PostgreSQL, RLS, Realtime), REST APIs, Docker, Git &amp; GitHub Actions, Vercel.
          </p>
          <p>
            <strong className="text-slate-950 font-bold">Engenharia &amp; Metodologias Lean:</strong> LeanFlow (Custo Evitado), Lean Manufacturing, Kaizen, 5S, Mapeamento de Fluxo de Valor (VSM), OEE e Cronoanálise de Processos.
          </p>
        </div>
      </section>

      {/* 4. Experiências Profissionais & Principais Projetos */}
      <section className="mb-3">
        <h2 className="text-xs sm:text-[12px] font-black uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5">
          Experiência Profissional &amp; Principais Projetos
        </h2>
        <div className="space-y-2.5 sm:space-y-2">
          {profile.experiences.slice(0, 3).map((exp) => (
            <div key={exp.id} className="space-y-0.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-1">
                <h3 className="text-xs sm:text-[12px] font-bold text-slate-950">
                  {exp.position} <span className="text-emerald-800 font-semibold">— {exp.company}</span>
                </h3>
                <span className="text-[11px] sm:text-[10.5px] text-slate-600 font-semibold shrink-0">{exp.startDate} – {exp.endDate}</span>
              </div>
              <p className="text-xs sm:text-[11px] text-slate-700 leading-snug">{exp.description}</p>
              <ul className="list-disc list-outside pl-4 space-y-0.5 text-xs sm:text-[11px] text-slate-800 mt-1">
                {exp.highlights.slice(0, 2).map((bullet, bIdx) => (
                  <li key={bIdx} className="leading-snug">{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Formação Acadêmica & Idiomas (Stacked on Mobile, 2 Columns on Desktop) */}
      <footer className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-3 pt-2 border-t border-slate-300">
        <div>
          <h2 className="text-xs sm:text-[12px] font-black uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1">
            Formação Acadêmica
          </h2>
          <div className="space-y-1 text-xs sm:text-[11px] text-slate-800">
            <div>
              <p className="font-bold text-slate-950">Pós-Graduação em Engenharia de Segurança do Trabalho</p>
              <p className="text-slate-600 text-[11px] sm:text-[10px]">Especialização Concluída</p>
            </div>
            <div>
              <p className="font-bold text-slate-950">Bacharelado em Engenharia Bioenergética</p>
              <p className="text-slate-600 text-[11px] sm:text-[10px]">Graduação Concluída</p>
            </div>
            <div>
              <p className="font-bold text-slate-950">Desenvolvimento Full-Stack &amp; IA Aplicada</p>
              <p className="text-slate-600 text-[11px] sm:text-[10px]">Competência prática e autodidata com produtos em produção</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xs sm:text-[12px] font-black uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5 mb-1">
            Idiomas &amp; Informações
          </h2>
          <div className="space-y-1 sm:space-y-0.5 text-xs sm:text-[11px] text-slate-800">
            <p>
              <strong className="font-bold text-slate-950">Português:</strong> Nativo
            </p>
            <p>
              <strong className="font-bold text-slate-950">Inglês:</strong> Básico (Leitura técnica)
            </p>
            <p>
              <strong className="font-bold text-slate-950">Akiom.ai:</strong> Plataforma autônoma de IA via WhatsApp
            </p>
            <p>
              <strong className="font-bold text-slate-950">LeanFlow:</strong> Sistema Lean &amp; Custo Evitado (Em Dev)
            </p>
            <p>
              <strong className="font-bold text-slate-950">CalcForgeTools:</strong> calcforgetools.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
