'use client';

import React from 'react';
import { Sparkles, ExternalLink, Building2, MapPin, DollarSign, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { Job } from '@/lib/types';

interface JobCardProps {
  job: Job;
  onViewDetails: (job: Job) => void;
  onTailorResume: (job: Job) => void;
}

export function JobCard({ job, onViewDetails, onTailorResume }: JobCardProps) {
  const matchScore = job.matchScore || 0;

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
    if (score >= 60) return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40';
    if (score >= 40) return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
    return 'bg-slate-800 text-slate-400 border-slate-700';
  };

  const timeAgo = (dateStr: string) => {
    const now = new Date();
    const date = new Date(dateStr);
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    if (diffHours < 24) return `Hoje / ${diffHours}h atrás`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Ontem';
    return `${diffDays} dias atrás`;
  };

  return (
    <div className="bg-dark-card border border-dark-border rounded-2xl p-5 hover:border-slate-700 transition-all duration-200 flex flex-col justify-between group shadow-sm hover:shadow-md hover:shadow-emerald-950/10">
      <div>
        {/* Top Header Row: Match badge & Repo badge */}
        <div className="flex items-center justify-between gap-2 mb-3">
          {/* Match Score */}
          <div className="flex items-center gap-1.5">
            <div className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getMatchColor(matchScore)}`}>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{matchScore}% Match</span>
            </div>
            {matchScore >= 80 && (
              <span className="text-[10px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950">
                Ideal
              </span>
            )}
          </div>

          {/* Source Repo */}
          <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700 font-mono">
            {job.repository}
          </span>
        </div>

        {/* Job Title */}
        <h3
          onClick={() => onViewDetails(job)}
          className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2 cursor-pointer leading-snug"
          title={job.title}
        >
          {job.title}
        </h3>

        {/* Company & Meta info */}
        <div className="flex items-center flex-wrap gap-y-1.5 gap-x-3 mt-2 text-xs text-slate-400">
          <div className="flex items-center gap-1 font-medium text-slate-300">
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate max-w-[160px]">{job.company}</span>
          </div>

          <div className="flex items-center gap-1 text-emerald-400">
            <MapPin className="w-3.5 h-3.5" />
            <span>100% Remoto</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>{timeAgo(job.createdAt)}</span>
          </div>
        </div>

        {/* Badges: Seniority, Salary, Contract */}
        <div className="flex items-center flex-wrap gap-1.5 mt-3">
          <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
            {job.seniority}
          </span>

          <span
            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
              job.currency === 'USD'
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
            }`}
          >
            {job.salaryText ? job.salaryText : job.contractType}
          </span>

          {job.contractType === 'Internacional' && (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
              🌍 Vaga Internacional (USD)
            </span>
          )}
        </div>

        {/* Tech Stack matching tags */}
        <div className="mt-4 pt-3 border-t border-dark-border/60">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-slate-400 font-medium">Requisitos & Stacks:</span>
            {job.matchedSkills && job.matchedSkills.length > 0 && (
              <span className="text-emerald-400 font-semibold text-[10px]">
                {job.matchedSkills.length} em comum
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1">
            {/* Matched skills first (highlighted) */}
            {job.matchedSkills?.slice(0, 5).map(tech => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
              >
                ✓ {tech}
              </span>
            ))}

            {/* Other required techs */}
            {job.techStack
              ?.filter(t => !job.matchedSkills?.includes(t))
              .slice(0, 3)
              .map(tech => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-400 border border-slate-700/60"
                >
                  {tech}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-5 pt-3 border-t border-dark-border flex items-center justify-between gap-2">
        <button
          onClick={() => onViewDetails(job)}
          className="text-xs text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-slate-800 transition-colors font-medium"
        >
          Ver Descrição
        </button>

        {/* Main Action: Inscrever-se & Personalizar Currículo */}
        <button
          onClick={() => onTailorResume(job)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-sm shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Sparkles className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
          <span>Inscrever-se & Gerar CV</span>
        </button>
      </div>
    </div>
  );
}
