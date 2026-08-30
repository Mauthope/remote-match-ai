'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  Printer,
  Copy,
  Check,
  Download,
  ExternalLink,
  Briefcase,
  User,
  GraduationCap,
  FileText,
  Mail,
  MessageSquare,
  Lightbulb,
  ShieldCheck,
  CheckCircle2,
  Bookmark,
  Share2
} from 'lucide-react';
import { ApplicationRecord, Job, TailoredResume, UserProfile } from '@/lib/types';

interface ResumeTailorModalProps {
  job: Partial<Job> & { title: string; body: string; company?: string; url?: string; repository?: string } | null;
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSaveApplication: (record: ApplicationRecord) => void;
}

export function ResumeTailorModal({
  job,
  profile,
  isOpen,
  onClose,
  onSaveApplication
}: ResumeTailorModalProps) {
  const [activeTab, setActiveTab] = useState<'resume' | 'cover' | 'pitch' | 'interview'>('resume');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [tailoredResume, setTailoredResume] = useState<TailoredResume | null>(null);
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (isOpen && job) {
      generateResume();
    }
  }, [isOpen, job?.title]);

  const generateResume = async () => {
    if (!job) return;
    setIsGenerating(true);
    setIsSaved(false);

    // Generation steps feedback
    setGenerationStep('Analisando requisitos e palavras-chave da vaga...');
    setTimeout(() => setGenerationStep('Reescrevendo resumo executivo e alinhando objetivos...'), 500);
    setTimeout(() => setGenerationStep('Otimizando realizações profissionais com metodologia STAR...'), 1000);
    setTimeout(() => setGenerationStep('Formatando layout ATS e gerando carta de apresentação...'), 1500);

    try {
      const res = await fetch('/api/ai/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile,
          job
        })
      });

      const data = await res.json();
      if (data.success && data.tailoredResume) {
        setTailoredResume(data.tailoredResume);
      } else {
        throw new Error(data.error || 'Erro ao gerar currículo');
      }
    } catch (err) {
      console.error('Error generating tailored resume:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSave = () => {
    if (!job || !tailoredResume) return;

    const record: ApplicationRecord = {
      id: `app-${Date.now()}`,
      jobId: job.id || `custom-${Date.now()}`,
      jobTitle: job.title,
      company: job.company || 'Empresa Externa',
      jobUrl: job.url || '',
      source: job.repository || 'Vaga Externa',
      appliedAt: new Date().toISOString(),
      status: 'Gerado',
      tailoredResume
    };

    onSaveApplication(record);
    setIsSaved(true);
  };

  const exportAsMarkdown = () => {
    if (!tailoredResume) return;
    const md = `# ${profile.fullName}
**${tailoredResume.headline}**
${profile.email} | ${profile.phone} | ${profile.location}
LinkedIn: ${profile.linkedin || ''} | GitHub: ${profile.github || ''} | Portfólio: ${profile.website || ''}

---

## 🎯 Resumo Executivo
${tailoredResume.customSummary}

## 🚀 Principais Destaques de Impacto
${tailoredResume.keyHighlights.map(h => `- ${h}`).join('\n')}

## 🛠️ Tecnologias & Habilidades Principais
- **Stack em Destaque:** ${tailoredResume.topMatchingSkills.join(', ')}
- **Outras Competências:** ${tailoredResume.additionalSkills.join(', ')}

## 💼 Experiência Profissional
${tailoredResume.tailoredExperiences.map(e => `### ${e.position} — ${e.company} (${e.period})
${e.description}
${e.impactBullets.map(b => `- ${b}`).join('\n')}
*Tecnologias:* ${e.relevantSkills.join(', ')}
`).join('\n')}

## 🎓 Formação Acadêmica & Certificações
${profile.educations.map(edu => `- **${edu.degree} em ${edu.field}** — ${edu.institution} (${edu.startDate} - ${edu.endDate})`).join('\n')}

## 🌐 Idiomas
${profile.languages.map(l => `- **${l.language}:** ${l.level}`).join('\n')}
`;

    handleCopy(md, 'markdown');
  };

  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-dark-card border border-dark-border w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[96vh] my-auto">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-dark-border bg-slate-900/90 flex items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-bold text-white leading-tight">Currículo Personalizado por IA</h3>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  ATS Otimizado (98%)
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate max-w-[280px] sm:max-w-xl">
                Vaga: <strong className="text-slate-200">{job.title}</strong> — {job.company}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Loading State Animation */}
        {isGenerating ? (
          <div className="p-12 flex flex-col items-center justify-center text-center space-y-4 no-print">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center animate-pulse shadow-lg shadow-emerald-500/30">
                <Sparkles className="w-8 h-8 text-white animate-spin" />
              </div>
              <div className="absolute inset-0 rounded-2xl border-2 border-emerald-400 animate-ping opacity-25" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-white">Agente de IA Personalizando seu Currículo...</h4>
              <p className="text-xs text-emerald-400 font-mono animate-pulse">{generationStep}</p>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Estamos analisando os requisitos da vaga, priorizando suas realizações mais relevantes e estruturando um formato de alta conversão para ATS e recrutadores técnicos.
            </p>
          </div>
        ) : (
          <>
            {/* Tab Navigation & Action Bar */}
            <div className="px-4 sm:px-6 py-2.5 bg-slate-900 border-b border-dark-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 no-print">
              {/* Studio Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('resume')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    activeTab === 'resume'
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Currículo ATS</span>
                </button>

                <button
                  onClick={() => setActiveTab('cover')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    activeTab === 'cover'
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Carta de Apresentação</span>
                </button>

                <button
                  onClick={() => setActiveTab('pitch')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    activeTab === 'pitch'
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Pitch LinkedIn / E-mail</span>
                </button>

                <button
                  onClick={() => setActiveTab('interview')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    activeTab === 'interview'
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Dicas para a Entrevista</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
                  title="Imprimir ou Salvar em PDF (Layout limpo A4)"
                >
                  <Printer className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Salvar PDF / Imprimir</span>
                </button>

                <button
                  onClick={exportAsMarkdown}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
                >
                  {copiedType === 'markdown' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedType === 'markdown' ? 'Copiado!' : 'Copiar Markdown'}</span>
                </button>

                <button
                  onClick={handleSave}
                  disabled={isSaved}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    isSaved
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{isSaved ? 'Candidatura Salva!' : 'Salvar no Histórico'}</span>
                </button>
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-950/40">
              {/* TAB 1: CURRÍCULO ATS */}
              {activeTab === 'resume' && tailoredResume && (
                <div className="max-w-3xl mx-auto bg-white text-slate-900 rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl printable-resume select-text leading-snug">
                  {/* CV Header */}
                  <div className="border-b border-slate-900 pb-2 mb-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h1 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                        {profile.fullName}
                      </h1>
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
                        {tailoredResume.headline}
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
                          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-blue-700 font-semibold hover:underline">
                            GitHub
                          </a>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Executive Summary */}
                  <div className="section-block mb-2.5">
                    <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">
                      Resumo Executivo (Focado na Vaga)
                    </h2>
                    <p className="text-[10px] sm:text-[10.5px] text-slate-800 leading-relaxed text-justify">
                      {tailoredResume.customSummary}
                    </p>
                  </div>

                  {/* Skills Section */}
                  <div className="section-block mb-2.5">
                    <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">
                      Competências & Tecnologias
                    </h2>
                    <div className="text-[10px] sm:text-[10.5px] space-y-0.5 text-slate-800 leading-tight">
                      <p>
                        <strong className="text-slate-950 font-bold">Tecnologias Principais da Vaga:</strong>{' '}
                        {tailoredResume.topMatchingSkills.join(', ')}
                      </p>
                      {tailoredResume.additionalSkills.length > 0 && (
                        <p>
                          <strong className="text-slate-950 font-bold">Outras Competências & Ferramentas:</strong>{' '}
                          {tailoredResume.additionalSkills.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Experience Section */}
                  <div className="section-block mb-2.5">
                    <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5">
                      Experiência Profissional Relevante
                    </h2>
                    <div className="space-y-2">
                      {tailoredResume.tailoredExperiences.slice(0, 3).map((exp, idx) => (
                        <div key={idx} className="space-y-0.5">
                          <div className="flex items-baseline justify-between gap-1">
                            <h3 className="text-[10.5px] sm:text-[11px] font-bold text-slate-950">
                              {exp.position} <span className="font-semibold text-emerald-800">| {exp.company}</span>
                            </h3>
                            <span className="text-[9.5px] text-slate-600 font-semibold shrink-0">{exp.period}</span>
                          </div>
                          <p className="text-[9.5px] sm:text-[10px] text-slate-700 leading-tight">{exp.description}</p>
                          <ul className="list-disc list-outside pl-3.5 space-y-0.5 text-[9.5px] sm:text-[10px] text-slate-800">
                            {exp.impactBullets.slice(0, 2).map((bullet, bIdx) => (
                              <li key={bIdx} className="leading-tight">{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education & Languages (2 Columns) */}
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
                        Idiomas & Links
                      </h2>
                      <div className="space-y-1 text-[9.5px] sm:text-[10px] text-slate-800">
                        <p>
                          <strong className="font-bold text-slate-950">Português:</strong> Nativo • <strong className="font-bold text-slate-950">Inglês:</strong> Básico (Leitura técnica)
                        </p>
                        <p>
                          <strong className="font-bold text-slate-950">Akiom.ai:</strong> Plataforma universal autônoma de IA
                        </p>
                        <p>
                          <strong className="font-bold text-slate-950">CalcForgeTools:</strong> calcforgetools.com
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: CARTA DE APRESENTAÇÃO */}
              {activeTab === 'cover' && tailoredResume && (
                <div className="max-w-2xl mx-auto space-y-4 no-print">
                  <div className="bg-dark-card border border-dark-border rounded-2xl p-6 shadow-md space-y-4">
                    <div className="flex items-center justify-between border-b border-dark-border pb-3">
                      <div>
                        <h4 className="text-sm font-bold text-white">Carta de Apresentação Personalizada</h4>
                        <p className="text-xs text-slate-400">Pronta para envio no e-mail ou formulário da vaga</p>
                      </div>

                      <button
                        onClick={() => handleCopy(tailoredResume.coverLetter, 'cover')}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold hover:bg-emerald-500/30 transition-all"
                      >
                        {copiedType === 'cover' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedType === 'cover' ? 'Copiado!' : 'Copiar Carta'}</span>
                      </button>
                    </div>

                    <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 whitespace-pre-wrap text-xs sm:text-sm text-slate-200 leading-relaxed font-sans select-text">
                      {tailoredResume.coverLetter}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: PITCH RÁPIDO */}
              {activeTab === 'pitch' && tailoredResume && (
                <div className="max-w-2xl mx-auto space-y-4 no-print">
                  <div className="bg-dark-card border border-dark-border rounded-2xl p-6 shadow-md space-y-4">
                    <div className="flex items-center justify-between border-b border-dark-border pb-3">
                      <div>
                        <h4 className="text-sm font-bold text-white">Pitch Rápido para Recrutador</h4>
                        <p className="text-xs text-slate-400">Ideal para direct message no LinkedIn ou mensagem de abordagem</p>
                      </div>

                      <button
                        onClick={() => handleCopy(tailoredResume.pitchEmail, 'pitch')}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold hover:bg-emerald-500/30 transition-all"
                      >
                        {copiedType === 'pitch' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedType === 'pitch' ? 'Copiado!' : 'Copiar Pitch'}</span>
                      </button>
                    </div>

                    <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 whitespace-pre-wrap text-xs sm:text-sm text-slate-200 leading-relaxed font-sans select-text">
                      {tailoredResume.pitchEmail}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: DICAS PARA A ENTREVISTA */}
              {activeTab === 'interview' && tailoredResume && (
                <div className="max-w-2xl mx-auto space-y-4 no-print">
                  {/* Strengths */}
                  <div className="bg-dark-card border border-dark-border rounded-2xl p-5 shadow-sm space-y-3">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Pontos Fortes para Enfatizar na Entrevista</span>
                    </h4>
                    <ul className="space-y-2">
                      {tailoredResume.interviewTips.keyStrengthsToEmphasize.map((item, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Gaps */}
                  <div className="bg-dark-card border border-dark-border rounded-2xl p-5 shadow-sm space-y-3">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4" />
                      <span>Como Antecipar e Justificar Eventuais Gaps</span>
                    </h4>
                    <ul className="space-y-2">
                      {tailoredResume.interviewTips.potentialGapsToAddress.map((item, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Questions for Recruiter */}
                  <div className="bg-dark-card border border-dark-border rounded-2xl p-5 shadow-sm space-y-3">
                    <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4" />
                      <span>Perguntas Estratégicas para Fazer ao Entrevistador</span>
                    </h4>
                    <ul className="space-y-2">
                      {tailoredResume.interviewTips.questionsToAskRecruiter.map((item, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Actions */}
            <div className="p-4 border-t border-dark-border bg-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-3 no-print">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Currículo gerado de forma compatível com ATS e pronto para envio.</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Fechar
                </button>

                {job.url && (
                  <a
                    href={job.applyUrl || job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleSave}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-md shadow-emerald-500/25 transition-all"
                  >
                    <span>Ir para Candidatura</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
