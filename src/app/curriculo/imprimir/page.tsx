'use client';

import React, { useEffect, useState } from 'react';
import { DEFAULT_USER_PROFILE } from '@/lib/default-profile';
import { UserProfile } from '@/lib/types';

export default function CurriculoImprimirPage() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('remote_match_user_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.fullName?.includes('Mauricio')) {
          setProfile(parsed);
        }
      }
    } catch (e) {
      console.warn(e);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      window.print();
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white text-slate-900 min-h-screen p-6 font-sans text-xs leading-snug max-w-4xl mx-auto flex flex-col justify-between" style={{ height: '268mm', maxHeight: '268mm' }}>
      <style jsx global>{`
        @page {
          size: A4 portrait;
          margin: 6mm 10mm;
        }
        html, body {
          background-color: #ffffff !important;
          color: #0f172a !important;
          margin: 0 !important;
          padding: 0 !important;
          overflow: hidden;
        }
      `}</style>

      <div>
        {/* Header */}
        <div className="border-b-2 border-slate-900 pb-2 mb-2">
          <div className="flex justify-between items-baseline gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-950 uppercase tracking-tight">
              {profile.fullName}
            </h1>
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
              {profile.headline.split('|')[0]}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-xs text-slate-700 mt-1 font-medium">
            <span>{profile.email}</span>
            <span className="text-slate-400">•</span>
            <span>{profile.phone}</span>
            <span className="text-slate-400">•</span>
            <span>{profile.location}</span>
            <span className="text-slate-400">•</span>
            <span className="text-emerald-800 font-bold">Akiom.ai</span>
            <span className="text-slate-400">•</span>
            <span className="text-emerald-800 font-bold">calcforgetools.com</span>
            {profile.github && (
              <>
                <span className="text-slate-400">•</span>
                <span className="text-blue-800 font-semibold">GitHub: Mauthope</span>
              </>
            )}
          </div>
        </div>

        {/* 1. Resumo */}
        <div className="mb-2.5">
          <h2 className="text-xs font-black uppercase text-slate-950 border-b border-slate-300 pb-0.5 mb-1">
            Resumo Profissional
          </h2>
          <p className="text-[11px] text-slate-800 text-justify leading-relaxed">
            {profile.summary}
          </p>
        </div>

        {/* 2. Competências */}
        <div className="mb-2.5">
          <h2 className="text-xs font-black uppercase text-slate-950 border-b border-slate-300 pb-0.5 mb-1">
            Competências Técnicas &amp; Tecnologias
          </h2>
          <div className="text-[10.5px] text-slate-800 space-y-0.5 leading-snug">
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
        </div>

        {/* 3. Experiência */}
        <div className="mb-2.5">
          <h2 className="text-xs font-black uppercase text-slate-950 border-b border-slate-300 pb-0.5 mb-1.5">
            Experiência Profissional &amp; Principais Projetos
          </h2>
          <div className="space-y-2">
            {profile.experiences.slice(0, 3).map((exp) => (
              <div key={exp.id} className="space-y-0.5">
                <div className="flex justify-between items-baseline gap-1">
                  <h3 className="text-xs font-bold text-slate-950">
                    {exp.position} <span className="text-emerald-800 font-semibold">— {exp.company}</span>
                  </h3>
                  <span className="text-[10px] text-slate-600 font-semibold shrink-0">{exp.startDate} – {exp.endDate}</span>
                </div>
                <p className="text-[10.5px] text-slate-700 leading-tight">{exp.description}</p>
                <ul className="list-disc list-outside pl-3.5 space-y-0.5 text-[10px] text-slate-800">
                  {exp.highlights.slice(0, 2).map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Formação & Idiomas (Bottom Fixed in 1 Page) */}
      <div className="grid grid-cols-2 gap-3 pt-1.5 border-t border-slate-300">
        <div>
          <h2 className="text-xs font-black uppercase text-slate-950 border-b border-slate-300 pb-0.5 mb-1">
            Formação Acadêmica
          </h2>
          <div className="space-y-1 text-[10.5px] text-slate-800">
            <div>
              <p className="font-bold text-slate-950">Pós-Graduação em Engenharia de Segurança do Trabalho</p>
              <p className="text-slate-600 text-[9.5px]">Especialização Concluída</p>
            </div>
            <div>
              <p className="font-bold text-slate-950">Bacharelado em Engenharia Bioenergética</p>
              <p className="text-slate-600 text-[9.5px]">Graduação Concluída</p>
            </div>
            <div>
              <p className="font-bold text-slate-950">Desenvolvimento Full-Stack &amp; IA Aplicada</p>
              <p className="text-slate-600 text-[9.5px]">Competência prática e autodidata com produtos em produção</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-black uppercase text-slate-950 border-b border-slate-300 pb-0.5 mb-1">
            Idiomas &amp; Informações
          </h2>
          <div className="space-y-0.5 text-[10.5px] text-slate-800">
            <p><strong className="font-bold text-slate-950">Português:</strong> Nativo</p>
            <p><strong className="font-bold text-slate-950">Inglês:</strong> Básico (Leitura técnica)</p>
            <p><strong className="font-bold text-slate-950">Akiom.ai:</strong> Plataforma autônoma de IA via WhatsApp</p>
            <p><strong className="font-bold text-slate-950">LeanFlow:</strong> Sistema Lean &amp; Custo Evitado (Em Dev)</p>
            <p><strong className="font-bold text-slate-950">CalcForgeTools:</strong> calcforgetools.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
