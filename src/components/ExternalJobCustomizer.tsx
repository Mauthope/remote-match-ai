'use client';

import React, { useState } from 'react';
import { Sparkles, Link as LinkIcon, Building2, Briefcase, FileText, ArrowRight, Wand2, Check } from 'lucide-react';
import { Job, UserProfile } from '@/lib/types';

interface ExternalJobCustomizerProps {
  profile: UserProfile;
  onGenerateForExternalJob: (job: Partial<Job> & { title: string; body: string; company?: string; url?: string }) => void;
}

export function ExternalJobCustomizer({ profile, onGenerateForExternalJob }: ExternalJobCustomizerProps) {
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [jobDescription, setJobDescription] = useState('');

  const loadExample = (type: 'linkedin' | 'us' | 'fintech') => {
    if (type === 'linkedin') {
      setJobTitle('Senior Product Engineer (React, Next.js, Node.js & AI)');
      setCompany('Fintech Global');
      setJobUrl('https://www.linkedin.com/jobs/view/3920192831');
      setJobDescription(`Estamos buscando um(a) Senior Product Engineer para atuar no desenvolvimento de produtos voltados para o mercado financeiro com alta escala.

Responsabilidades:
- Construir interfaces web ultra responsivas com Next.js 14, React e TypeScript.
- Desenvolver microsserviços em Node.js e Python integrados a PostgreSQL e Redis.
- Integrar capacidades de Inteligência Artificial Generativa e LLMs para automatizar processos internos.
- Garantir alta cobertura de testes automatizados e arquitetura desacoplada.

Requisitos:
- Sólida experiência com TypeScript, React, Next.js e Node.js.
- Conhecimento em bancos SQL (PostgreSQL) e NoSQL.
- Experiência em ambientes Cloud (AWS/GCP) e Docker.
- Mentalidade orientada a produto, ownership e boa comunicação em times remotos.`);
    } else if (type === 'us') {
      setJobTitle('Staff Full-Stack AI Engineer (USD $6,000 - $8,500/month)');
      setCompany('Nexus AI Labs (US Remote)');
      setJobUrl('https://jobs.lever.co/nexus-ai/98234');
      setJobDescription(`Nexus AI is looking for a Staff Full-Stack AI Engineer to spearhead our next-generation LLM agent applications.

What You Will Do:
- Architect and scale end-to-end full-stack web applications with React, Next.js, Python, and FastAPIs.
- Design agentic workflows, RAG systems, and evaluation frameworks for LLM-driven features.
- Collaborate asynchronously with a global distributed engineering team.

Requirements:
- 5+ years of software engineering experience.
- Deep expertise with TypeScript, React, Python, PostgreSQL, and AWS.
- Hands-on experience with LLM APIs (OpenAI, Anthropic, Gemini) and RAG pipelines.
- Fluent English communication.`);
    } else {
      setJobTitle('Especialista em Engenharia de Software / Tech Lead');
      setCompany('Banco Digital Brasil');
      setJobUrl('https://bancodigital.gupy.io/job/128392');
      setJobDescription(`Procuramos uma liderança técnica para conduzir arquiteturas de alta disponibilidade e baixa latência.

Principais atribuições:
- Desenhar arquitetura de microsserviços distribuídos e resilientes.
- Mentoria técnica do time e definição de padrões de qualidade e testes.
- Atuação com Node.js, TypeScript, Docker, Kubernetes, CI/CD e mensageria (Kafka/RabbitMQ).
- Boas práticas de segurança, observabilidade e performance.`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobDescription.trim()) return;

    const title = jobTitle.trim() || 'Oportunidade de Engenharia de Software';
    const comp = company.trim() || 'Empresa Contratante';

    onGenerateForExternalJob({
      id: `ext-${Date.now()}`,
      title,
      company: comp,
      body: jobDescription,
      url: jobUrl.trim() || undefined,
      repository: 'Vaga Externa (LinkedIn / Site)',
      repositoryName: 'Vaga Externa',
      category: 'geral',
      isRemote: true,
      labels: ['Personalizada'],
      seniority: profile.seniority,
      contractType: /usd|\$|us remote/i.test(jobDescription) ? 'Internacional' : 'PJ',
      currency: /usd|\$|us remote/i.test(jobDescription) ? 'USD' : 'BRL',
      techStack: []
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Introduction Card */}
      <div className="bg-gradient-to-br from-cyan-950/40 via-dark-card to-slate-900 border border-cyan-500/30 rounded-2xl p-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0 shadow-md shadow-cyan-500/10">
            <Wand2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">Personalizador de Vagas Externas com IA</h2>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                LinkedIn • Gupy • Sites de Empresas
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Encontrou uma vaga incrível fora da plataforma? Basta colar a descrição ou os requisitos abaixo.
              Nosso Agente de IA analisará a vaga e criará instantaneamente um <strong>Currículo Sob Medida (ATS)</strong>, uma <strong>Carta de Apresentação</strong> e um <strong>Pitch</strong> focados nos objetivos da empresa!
            </p>
          </div>
        </div>

        {/* Quick Example Loaders */}
        <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-2 flex-wrap text-xs">
          <span className="text-slate-400 font-medium">Testar com exemplos rápidos:</span>
          <button
            type="button"
            onClick={() => loadExample('linkedin')}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            LinkedIn Senior Product
          </button>
          <button
            type="button"
            onClick={() => loadExample('us')}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-700/50 transition-colors"
          >
            Vaga Internacional USD ($)
          </button>
          <button
            type="button"
            onClick={() => loadExample('fintech')}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-700/50 transition-colors"
          >
            Tech Lead / Especialista
          </button>
        </div>
      </div>

      {/* Main Customizer Form */}
      <form onSubmit={handleSubmit} className="bg-dark-card border border-dark-border rounded-2xl p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Job Title */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
              <span>Título da Vaga / Cargo</span>
            </label>
            <input
              type="text"
              placeholder="ex: Senior Full Stack Engineer (React/Node)"
              value={jobTitle}
              onChange={e => setJobTitle(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Nome da Empresa</span>
            </label>
            <input
              type="text"
              placeholder="ex: Nubank, Stripe, TechCorp"
              value={company}
              onChange={e => setCompany(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Job URL (Optional) */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <LinkIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Link da Vaga / Inscrição (Opcional)</span>
          </label>
          <input
            type="url"
            placeholder="https://www.linkedin.com/jobs/view/... ou link da página de carreiras"
            value={jobUrl}
            onChange={e => setJobUrl(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Job Description Text Area */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Descrição Completa ou Requisitos da Vaga <span className="text-rose-400">*</span></span>
            </label>
            <span className="text-[11px] text-slate-400">Cole o texto copiado do LinkedIn/site</span>
          </div>
          <textarea
            rows={8}
            required
            placeholder="Cole aqui a descrição da vaga, requisitos técnicos, responsabilidades, tecnologias pedidas, etc..."
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans leading-relaxed resize-y"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex items-center justify-end">
          <button
            type="submit"
            disabled={!jobDescription.trim()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none"
          >
            <Sparkles className="w-4 h-4 fill-slate-950 text-slate-950" />
            <span>Gerar Currículo & Pitch Sob Medida para esta Vaga</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
