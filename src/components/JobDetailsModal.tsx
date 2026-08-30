'use client';

import React from 'react';
import { X, Sparkles, ExternalLink, Building2, MapPin, DollarSign, Calendar, CheckCircle2, ShieldCheck, Mail } from 'lucide-react';
import { Job } from '@/lib/types';

interface JobDetailsModalProps {
  job: Job | null;
  onClose: () => void;
  onTailorResume: (job: Job) => void;
}

export function JobDetailsModal({ job, onClose, onTailorResume }: JobDetailsModalProps) {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto no-print">
      <div className="bg-dark-card border border-dark-border w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] my-auto">
        {/* Modal Header */}
        <div className="p-6 border-b border-dark-border bg-slate-900/80 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {job.matchScore || 0}% Match com seu Perfil
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                {job.repository} #{job.issueNumber}
              </span>
              {job.salaryText && (
                <span className="text-xs px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-semibold border border-emerald-500/20">
                  {job.salaryText}
                </span>
              )}
            </div>

            <h2 className="text-xl font-black text-white leading-tight">{job.title}</h2>

            <div className="flex items-center flex-wrap gap-4 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1 text-slate-300 font-medium">
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
                {job.company}
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <MapPin className="w-3.5 h-3.5" />
                100% Remoto
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(job.createdAt).toLocaleDateString('pt-BR')}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Header Banner */}
        <div className="px-6 py-3 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-cyan-950/40 border-b border-dark-border/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-300">
            <span className="font-semibold text-emerald-400">Pronto para se candidatar?</span> Deixe nosso Agente de IA criar um currículo sob medida para esta oportunidade.
          </div>

          <button
            onClick={() => {
              onClose();
              onTailorResume(job);
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-md shadow-emerald-500/20 transition-all shrink-0"
          >
            <Sparkles className="w-4 h-4 fill-slate-950 text-slate-950" />
            <span>✨ Inscrever-se & Gerar CV</span>
          </button>
        </div>

        {/* Modal Body: Full Job Description */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-200 text-sm leading-relaxed">
          {/* Tech Stack Match Analysis */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Análise de Compatibilidade da Stack</span>
            </h4>

            <div className="flex flex-wrap gap-1.5">
              {job.matchedSkills?.map(skill => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {skill} (No seu perfil)
                </span>
              ))}

              {job.techStack
                ?.filter(t => !job.matchedSkills?.includes(t))
                .map(skill => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 text-slate-400 border border-slate-700"
                  >
                    + {skill}
                  </span>
                ))}
            </div>

            {job.matchReason && (
              <p className="text-xs text-slate-400 italic pt-1">{job.matchReason}</p>
            )}
          </div>

          {/* Full description */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Descrição Completa da Vaga</h4>
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-300 leading-relaxed max-h-96 overflow-y-auto select-text">
              {job.body || 'Nenhuma descrição detalhada fornecida na issue.'}
            </div>
          </div>

          {/* Application links */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {job.applyEmail && (
                <a
                  href={`mailto:${job.applyEmail}?subject=Candidatura: ${encodeURIComponent(job.title)}`}
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-medium px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Enviar E-mail ({job.applyEmail})</span>
                </a>
              )}
            </div>

            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 underline underline-offset-4"
            >
              <span>Ver Issue Original no GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-dark-border bg-slate-900/60 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Fechar
          </button>

          <button
            onClick={() => {
              onClose();
              onTailorResume(job);
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-md shadow-emerald-500/25 transition-all"
          >
            <Sparkles className="w-4 h-4 fill-slate-950 text-slate-950" />
            <span>Gerar Currículo Especial para esta Vaga</span>
          </button>
        </div>
      </div>
    </div>
  );
}
