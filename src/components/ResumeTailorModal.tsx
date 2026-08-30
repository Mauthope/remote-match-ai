'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Printer,
  Copy,
  Check,
  Send,
  ExternalLink,
  Sparkles,
  FileText,
  Mail,
  HelpCircle,
  Briefcase,
  Layers,
  MessageCircle,
  Lightbulb,
  CheckCircle2,
  MessageSquare
} from 'lucide-react';
import { Job, UserProfile, TailoredResume, ApplicationRecord } from '@/lib/types';
import { generateTailoredResume } from '@/lib/ai-agent';
import { ResumeDocument } from './ResumeDocument';
import { printResumeDocument } from '@/lib/print-resume';

interface ResumeTailorModalProps {
  job: (Partial<Job> & { title: string; body: string; company?: string; url?: string; repository?: string }) | null;
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSaveApplication?: (record: ApplicationRecord) => void;
}

export function ResumeTailorModal({
  job,
  profile,
  isOpen,
  onClose,
  onSaveApplication
}: ResumeTailorModalProps) {
  const [activeTab, setActiveTab] = useState<'resume' | 'coverLetter' | 'pitch' | 'tips'>('resume');
  const [tailoredResume, setTailoredResume] = useState<TailoredResume | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (isOpen && job) {
      setIsLoading(true);
      setIsSaved(false);
      setActiveTab('resume');

      // Call API or fallback to local AI agent
      fetch('/api/ai/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ job, profile })
      })
        .then(res => res.json())
        .then(async data => {
          if (data.success && data.tailoredResume) {
            setTailoredResume(data.tailoredResume);
          } else {
            // Fallback to local agent
            const fallback = await generateTailoredResume({ job, profile });
            setTailoredResume(fallback);
          }
        })
        .catch(async err => {
          console.warn('AI API error, using local fallback:', err);
          const fallback = await generateTailoredResume({ job, profile });
          setTailoredResume(fallback);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setTailoredResume(null);
    }
  }, [isOpen, job, profile]);

  if (!isOpen || !job) return null;

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handlePrint = () => {
    printResumeDocument(profile);
  };

  const handleApplyClick = () => {
    if (onSaveApplication && tailoredResume) {
      const appRecord: ApplicationRecord = {
        id: `app-${Date.now()}`,
        jobId: job.id || `custom-${Date.now()}`,
        jobTitle: job.title,
        company: job.company || 'Empresa Confidencial',
        jobUrl: job.url || job.applyUrl || 'https://calcforgetools.com',
        source: job.repository || 'Vaga Externa',
        appliedAt: new Date().toISOString(),
        status: 'Candidatado',
        notes: `Candidatura enviada com Currículo Padrão e Carta Sob Medida.`,
        tailoredResume: tailoredResume
      };
      onSaveApplication(appRecord);
      setIsSaved(true);
    }

    if (job.url) {
      window.open(job.url, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-dark-card border border-dark-border rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-dark-border flex items-center justify-between gap-3 bg-slate-900/60 no-print">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-emerald-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base font-bold text-white leading-tight">
                  Candidatura: {job.title}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Currículo Padrão (1 Página A4)
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {job.company || 'Empresa Contratante'} • Match de {job.matchScore || 85}% com seu perfil
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-4 sm:px-6 pt-3 border-b border-dark-border bg-slate-900/30 overflow-x-auto no-print">
          <button
            onClick={() => setActiveTab('resume')}
            className={`flex items-center gap-2 pb-3 px-3 text-xs font-bold border-b-2 transition-all shrink-0 ${
              activeTab === 'resume'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Currículo Padrão (1 Pág. PDF)</span>
          </button>

          <button
            onClick={() => setActiveTab('coverLetter')}
            className={`flex items-center gap-2 pb-3 px-3 text-xs font-bold border-b-2 transition-all shrink-0 ${
              activeTab === 'coverLetter'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Carta de Apresentação</span>
          </button>

          <button
            onClick={() => setActiveTab('pitch')}
            className={`flex items-center gap-2 pb-3 px-3 text-xs font-bold border-b-2 transition-all shrink-0 ${
              activeTab === 'pitch'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>Pitch Rápido (LinkedIn/E-mail)</span>
          </button>

          <button
            onClick={() => setActiveTab('tips')}
            className={`flex items-center gap-2 pb-3 px-3 text-xs font-bold border-b-2 transition-all shrink-0 ${
              activeTab === 'tips'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Dicas para Entrevista</span>
          </button>
        </div>

        {/* Modal Body */}
        {isLoading ? (
          <div className="p-12 text-center space-y-4 my-auto">
            <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <div>
              <p className="text-sm font-bold text-white">Preparando pacote de candidatura com IA...</p>
              <p className="text-xs text-slate-400 mt-1">
                Analisando requisitos da vaga na {job.company || 'empresa'} e gerando carta de apresentação sob medida.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-950/40">
              {/* TAB 1: CURRÍCULO PADRÃO (EXATA 1 PÁGINA A4) */}
              {activeTab === 'resume' && (
                <div className="max-w-4xl mx-auto">
                  <ResumeDocument profile={profile} />
                </div>
              )}

              {/* TAB 2: CARTA DE APRESENTAÇÃO */}
              {activeTab === 'coverLetter' && tailoredResume && (
                <div className="max-w-2xl mx-auto space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-white">Carta de Apresentação Sob Medida</h3>
                      <p className="text-xs text-slate-400">Personalizada para {job.company || 'a empresa'} e {job.title}</p>
                    </div>
                    <button
                      onClick={() => handleCopy(tailoredResume.coverLetter, 'coverLetter')}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      {copiedType === 'coverLetter' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedType === 'coverLetter' ? 'Copiado!' : 'Copiar Texto'}</span>
                    </button>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-xs sm:text-sm text-slate-200 font-mono whitespace-pre-line leading-relaxed shadow-inner">
                    {tailoredResume.coverLetter}
                  </div>
                </div>
              )}

              {/* TAB 3: PITCH RÁPIDO */}
              {activeTab === 'pitch' && tailoredResume && (
                <div className="max-w-2xl mx-auto space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-white">Pitch Curto para Mensagem Direta</h3>
                      <p className="text-xs text-slate-400">Ideal para LinkedIn InMail ou mensagem ao recrutador</p>
                    </div>
                    <button
                      onClick={() => handleCopy(tailoredResume.pitchEmail, 'pitch')}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      {copiedType === 'pitch' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedType === 'pitch' ? 'Copiado!' : 'Copiar Pitch'}</span>
                    </button>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-xs sm:text-sm text-slate-200 font-mono whitespace-pre-line leading-relaxed shadow-inner">
                    {tailoredResume.pitchEmail}
                  </div>
                </div>
              )}

              {/* TAB 4: DICAS PARA ENTREVISTA */}
              {activeTab === 'tips' && tailoredResume && (
                <div className="max-w-2xl mx-auto space-y-4">
                  <h3 className="text-sm font-bold text-white">Preparação Estratégica para Entrevista Técnica</h3>

                  <div className="grid grid-cols-1 gap-3">
                    <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-1.5">
                      <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
                        Pontos Fortes a Destacar
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                        {(tailoredResume.interviewTips?.keyStrengthsToEmphasize || []).map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/20 space-y-1.5">
                      <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wide">
                        Perguntas Inteligentes para Fazer
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                        {(tailoredResume.interviewTips?.questionsToAskRecruiter || []).map((q, i) => (
                          <li key={i}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="p-4 sm:p-5 border-t border-dark-border bg-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-3 no-print">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Salvar PDF (1 Pág. A4)</span>
                </button>

                <a
                  href="/curriculo"
                  target="_blank"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Ver Link Público</span>
                </a>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
                >
                  Fechar
                </button>

                <button
                  onClick={handleApplyClick}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-extrabold shadow-lg shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>{isSaved ? 'Candidatura Registrada ✓' : 'Abrir Vaga & Candidatar-se'}</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
