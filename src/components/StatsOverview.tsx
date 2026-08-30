'use client';

import React from 'react';
import { Target, Briefcase, Zap, CheckCircle2, TrendingUp } from 'lucide-react';
import { Job, UserProfile } from '@/lib/types';

interface StatsOverviewProps {
  jobs: Job[];
  profile: UserProfile;
  applicationsCount: number;
}

export function StatsOverview({ jobs, profile, applicationsCount }: StatsOverviewProps) {
  const highMatchJobs = jobs.filter(j => (j.matchScore || 0) >= 75);
  const internationalJobs = jobs.filter(j => j.contractType === 'Internacional' || j.currency === 'USD');

  // Top matching skills found in active jobs
  const techFrequency: { [key: string]: number } = {};
  jobs.forEach(j => {
    j.techStack.forEach(t => {
      techFrequency[t] = (techFrequency[t] || 0) + 1;
    });
  });

  const trendingTechs = Object.entries(techFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name]) => name);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
      {/* Total Jobs */}
      <div className="bg-dark-card border border-dark-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-sm hover:border-slate-700 transition-colors">
        <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
          <Briefcase className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs text-slate-400 font-medium">Vagas no Ecossistema</p>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xl font-black text-white">{jobs.length}</span>
            <span className="text-[10px] text-slate-400 font-medium">remotas ativas</span>
          </div>
        </div>
      </div>

      {/* High Match */}
      <div className="bg-dark-card border border-emerald-500/30 bg-gradient-to-br from-dark-card to-emerald-950/20 rounded-2xl p-4 flex items-center gap-3.5 shadow-sm">
        <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
          <Target className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs text-emerald-400 font-semibold">Alta Compatibilidade</p>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xl font-black text-white">{highMatchJobs.length}</span>
            <span className="text-[10px] text-emerald-400/80 font-medium">com seu perfil</span>
          </div>
        </div>
      </div>

      {/* International / USD Jobs */}
      <div className="bg-dark-card border border-dark-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-sm hover:border-slate-700 transition-colors">
        <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
          <Zap className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs text-slate-400 font-medium">Internacional (USD)</p>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xl font-black text-white">{internationalJobs.length}</span>
            <span className="text-[10px] text-cyan-400 font-medium">oportunidades</span>
          </div>
        </div>
      </div>

      {/* Applications Tracked */}
      <div className="bg-dark-card border border-dark-border/80 rounded-2xl p-4 flex items-center gap-3.5 shadow-sm hover:border-slate-700 transition-colors">
        <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs text-slate-400 font-medium">Candidaturas Geradas</p>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-xl font-black text-white">{applicationsCount}</span>
            <span className="text-[10px] text-purple-400 font-medium">salvas no histórico</span>
          </div>
        </div>
      </div>
    </div>
  );
}
