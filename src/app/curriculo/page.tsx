'use client';

import React, { useState, useEffect } from 'react';
import {
  Printer,
  Copy,
  Check,
  Share2,
  ExternalLink,
  MessageCircle,
  Mail,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { DEFAULT_USER_PROFILE } from '@/lib/default-profile';
import { UserProfile } from '@/lib/types';

export default function CurriculoPublicPage() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [copied, setCopied] = useState(false);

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

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 py-6 sm:py-10 px-3 sm:px-6">
      {/* Floating Action Bar (Hidden on Print) */}
      <div className="max-w-3xl mx-auto mb-6 bg-slate-900/90 border border-slate-800 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            href="/"
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            title="Voltar ao Painel de Vagas"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-sm font-bold text-white leading-tight">Currículo Oficial • Mauricio Prestes Grigol</h1>
            <p className="text-[11px] text-emerald-400 font-medium">Formato 1 Página A4 Otimizado</p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
          <a
            href="https://wa.me/5549988971962?text=Olá%20Mauricio,%20vi%20seu%20currículo%20e%20gostaria%20de%20conversar."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-600/30 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copiado!' : 'Copiar Link'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20 hover:scale-[1.02] transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Salvar PDF (1 Página)</span>
          </button>
        </div>
      </div>

      {/* The Printable Master Resume Canvas (Formatted precisely for 1-Page A4) */}
      <div className="max-w-3xl mx-auto bg-white text-slate-900 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl printable-resume border border-slate-200 select-text leading-snug">
        {/* Header Block */}
        <div className="border-b border-slate-900 pb-2.5 mb-2.5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h1 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
              {profile.fullName}
            </h1>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
              {profile.headline}
            </span>
          </div>

          <div className="flex items-center flex-wrap gap-y-1 gap-x-2.5 text-[11px] text-slate-700 mt-1.5 font-medium">
            <span>{profile.email}</span>
            <span>•</span>
            <span>{profile.phone}</span>
            <span>•</span>
            <span>{profile.location}</span>
            <span>•</span>
            <a
              href="https://calcforgetools.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 font-bold hover:underline"
            >
              Akiom.ai
            </a>
            <span>•</span>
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
                <span>•</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-semibold hover:underline"
                >
                  GitHub
                </a>
              </>
            )}
          </div>
        </div>

        {/* Resumo Profissional */}
        <div className="section-block mb-2.5">
          <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">
            Resumo Profissional
          </h2>
          <p className="text-[10px] sm:text-[10.5px] text-slate-800 leading-relaxed text-justify">
            {profile.summary}
          </p>
        </div>

        {/* Habilidades & Competências */}
        <div className="section-block mb-2.5">
          <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">
            Competências Técnicas & Tecnologias
          </h2>
          <div className="text-[10px] sm:text-[10.5px] text-slate-800 space-y-0.5 leading-tight">
            <p>
              <strong className="text-slate-950 font-bold">IA & Automação:</strong> Akiom.ai (Agentes Autônomos), Engenharia de Prompts (Gemini/Whisper/OpenAI), Transcrição de Voz, Webhooks Meta WhatsApp API, Asaas API.
            </p>
            <p>
              <strong className="text-slate-950 font-bold">Desenvolvimento Full-Stack:</strong> Next.js (App Router, Server Actions), React, TypeScript, Tailwind CSS, Node.js, Python, Supabase (PostgreSQL, RLS, Realtime), REST APIs, Docker, Git.
            </p>
            <p>
              <strong className="text-slate-950 font-bold">Engenharia & Melhoria Contínua:</strong> LeanFlow (Custo Evitado), Lean Manufacturing, Kaizen, 5S, Mapeamento de Fluxo de Valor (VSM), OEE e Cronoanálise.
            </p>
          </div>
        </div>

        {/* Experiências Profissionais & Projetos */}
        <div className="section-block mb-2.5">
          <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5">
            Experiência Profissional & Principais Projetos
          </h2>
          <div className="space-y-2">
            {profile.experiences.slice(0, 3).map(exp => (
              <div key={exp.id} className="space-y-0.5">
                <div className="flex items-baseline justify-between gap-1">
                  <h3 className="text-[10.5px] sm:text-[11px] font-bold text-slate-950">
                    {exp.position} <span className="font-semibold text-emerald-800">| {exp.company}</span>
                  </h3>
                  <span className="text-[9.5px] text-slate-600 font-semibold shrink-0">{exp.startDate} – {exp.endDate}</span>
                </div>
                <p className="text-[9.5px] sm:text-[10px] text-slate-700 leading-tight">{exp.description}</p>
                <ul className="list-disc list-outside pl-3.5 space-y-0.5 text-[9.5px] sm:text-[10px] text-slate-800">
                  {exp.highlights.slice(0, 2).map((h, i) => (
                    <li key={i} className="leading-tight">{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Formação Acadêmica & Idiomas (2 Columns) */}
        <div className="section-block grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-200">
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">
              Formação Acadêmica & Competências
            </h2>
            <div className="space-y-1 text-[9.5px] sm:text-[10px] text-slate-800">
              <div>
                <p className="font-bold text-slate-950">Pós-Graduação em Engenharia de Segurança do Trabalho</p>
                <p className="text-slate-600">Especialização Concluída</p>
              </div>
              <div>
                <p className="font-bold text-slate-950">Bacharelado em Engenharia Bioenergética</p>
                <p className="text-slate-600">Graduação Concluída</p>
              </div>
              <div>
                <p className="font-bold text-slate-950">Desenvolvimento Full-Stack & Arquitetura SaaS</p>
                <p className="text-slate-600">Habilidade prática autodidata com projetos em produção</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">
              Idiomas & Links do Ecossistema
            </h2>
            <div className="space-y-1 text-[9.5px] sm:text-[10px] text-slate-800">
              <p>
                <strong className="font-bold text-slate-950">Português:</strong> Nativo • <strong className="font-bold text-slate-950">Inglês:</strong> Básico (Leitura técnica)
              </p>
              <p>
                <strong className="font-bold text-slate-950">Akiom.ai:</strong> Plataforma universal autônoma de IA via WhatsApp
              </p>
              <p>
                <strong className="font-bold text-slate-950">LeanFlow:</strong> Sistema Lean & Custo Evitado (Em Desenvolvimento)
              </p>
              <p>
                <strong className="font-bold text-slate-950">CalcForgeTools:</strong> calcforgetools.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
