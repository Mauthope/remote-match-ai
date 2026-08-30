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

  const exportAsMarkdown = () => {
    const md = `# ${profile.fullName}
**${profile.headline}**
${profile.email} | ${profile.phone} | ${profile.location}
Akiom.ai | calcforgetools.com | GitHub: ${profile.github || ''}

---

## 🎯 Resumo Profissional
${profile.summary}

## 🛠️ Competências Técnicas & Tecnologias
- **IA & Automação:** Akiom.ai (Agentes Autônomos), Engenharia de Prompts (Gemini/Whisper/OpenAI), Transcrição de Voz, Webhooks Meta WhatsApp API, Asaas API.
- **Desenvolvimento Full-Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js, Python, Supabase (PostgreSQL, RLS, Realtime), REST APIs, Docker, Git.
- **Engenharia & Melhoria Contínua:** LeanFlow (Custo Evitado), Lean Manufacturing, Kaizen, 5S, Mapeamento de Fluxo de Valor (VSM), OEE e Cronoanálise.

## 💼 Experiência Profissional & Principais Projetos
${profile.experiences.map(e => `### ${e.position} — ${e.company} (${e.startDate} - ${e.endDate})
${e.description}
${e.highlights.map(h => `- ${h}`).join('\n')}
*Tecnologias:* ${e.technologies.join(', ')}
`).join('\n')}

## 🎓 Formação Acadêmica
- **Pós-Graduação em Engenharia de Segurança do Trabalho**
- **Bacharelado em Engenharia Bioenergética**
- **Desenvolvimento Full-Stack & Arquitetura SaaS** (Habilidade prática autodidata com projetos em produção)

## 🌐 Idiomas
- **Português:** Nativo
- **Inglês:** Básico (Leitura técnica)
`;
    handleCopy(md, 'markdown');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Controls */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-lg font-bold text-white">Currículo Padrão (Master CV)</h2>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Formato 1 Página A4
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Seu currículo mestre pronto para impressão em 1 página PDF ou compartilhamento público isolado.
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

      {/* The Printable Master Resume Canvas (Tight 1-Page A4) */}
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
              className="text-emerald-700 font-bold hover:underline flex items-center gap-1"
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
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-blue-700 font-semibold hover:underline">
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
