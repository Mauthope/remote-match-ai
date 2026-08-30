'use client';

import React from 'react';
import {
  Briefcase,
  CheckCircle2,
  Calendar,
  ExternalLink,
  Trash2,
  Printer,
  FileText,
  Building2,
  Search,
  Sparkles
} from 'lucide-react';
import { ApplicationRecord, TailoredResume } from '@/lib/types';

interface ApplicationsTrackerProps {
  applications: ApplicationRecord[];
  onUpdateStatus: (id: string, status: ApplicationRecord['status']) => void;
  onDeleteApplication: (id: string) => void;
  onViewTailoredResume: (app: ApplicationRecord) => void;
  onNewApplication: () => void;
}

const STATUS_COLORS: { [key in ApplicationRecord['status']]: string } = {
  Gerado: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Candidatado: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'Em Análise': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Entrevista: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Oferta: 'bg-green-400/20 text-green-300 border-green-400/40',
  Rejeitado: 'bg-rose-500/20 text-rose-400 border-rose-500/30'
};

export function ApplicationsTracker({
  applications,
  onUpdateStatus,
  onDeleteApplication,
  onViewTailoredResume,
  onNewApplication
}: ApplicationsTrackerProps) {
  if (applications.length === 0) {
    return (
      <div className="bg-dark-card border border-dark-border rounded-2xl p-12 text-center max-w-2xl mx-auto space-y-4 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
          <FileText className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white">Nenhuma candidatura registrada ainda</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Quando você clicar em &quot;Inscrever-se &amp; Gerar CV&quot; em qualquer vaga ou colar uma oportunidade externa, você poderá salvar e acompanhar o status de cada processo aqui!
          </p>
        </div>
        <button
          onClick={onNewApplication}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-bold shadow-md shadow-emerald-500/20 hover:scale-[1.02] transition-all"
        >
          <Sparkles className="w-4 h-4 fill-slate-950" />
          <span>Explorar Vagas Compatíveis</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-5 shadow-sm flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Rastreador de Candidaturas & Currículos Gerados</h2>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {applications.length} salvas
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Acompanhe o funil de cada vaga e acesse os currículos e cartas customizados a qualquer momento.
          </p>
        </div>
      </div>

      {/* Applications List */}
      <div className="grid grid-cols-1 gap-3">
        {applications.map(app => (
          <div
            key={app.id}
            className="bg-dark-card border border-dark-border rounded-2xl p-5 hover:border-slate-700 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm"
          >
            {/* Job Details */}
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                {/* Status selector */}
                <select
                  value={app.status}
                  onChange={e => onUpdateStatus(app.id, e.target.value as any)}
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold border focus:outline-none cursor-pointer ${STATUS_COLORS[app.status]}`}
                >
                  <option value="Gerado">Gerado</option>
                  <option value="Candidatado">Candidatado</option>
                  <option value="Em Análise">Em Análise</option>
                  <option value="Entrevista">Em Entrevista</option>
                  <option value="Oferta">Oferta Recebida 🎉</option>
                  <option value="Rejeitado">Encerrado</option>
                </select>

                <span className="text-xs text-slate-400 font-mono">Fonte: {app.source}</span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(app.appliedAt).toLocaleDateString('pt-BR')}
                </span>
              </div>

              <h4 className="text-base font-bold text-white leading-snug">{app.jobTitle}</h4>

              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1 text-slate-300 font-medium">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  {app.company}
                </span>

                <span className="text-emerald-400 font-medium">
                  ATS Score: {app.tailoredResume.atsScore}%
                </span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-dark-border">
              <button
                onClick={() => onViewTailoredResume(app)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 hover:border-slate-600 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <span>Ver CV Personalizado</span>
              </button>

              {app.jobUrl && (
                <a
                  href={app.jobUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 transition-colors"
                  title="Abrir link da vaga"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              <button
                onClick={() => onDeleteApplication(app.id)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-rose-400 border border-slate-700 hover:border-rose-500/40 transition-colors"
                title="Excluir candidatura"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
