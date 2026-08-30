'use client';

import React from 'react';
import { Sparkles, Briefcase, FileText, Send, User, RefreshCw, Layers, Lock } from 'lucide-react';
import { UserProfile } from '@/lib/types';

interface HeaderProps {
  activeTab: 'jobs' | 'external' | 'resume' | 'applications';
  setActiveTab: (tab: 'jobs' | 'external' | 'resume' | 'applications') => void;
  profile: UserProfile;
  onOpenProfile: () => void;
  onRefreshJobs: () => void;
  isRefreshing: boolean;
  matchingCount: number;
  totalCount: number;
}

export function Header({
  activeTab,
  setActiveTab,
  profile,
  onOpenProfile,
  onRefreshJobs,
  isRefreshing,
  matchingCount,
  totalCount
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-dark-card/90 backdrop-blur-md border-b border-dark-border px-4 lg:px-8 py-3.5 no-print">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand & Logo */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('jobs')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white font-bold">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-white tracking-tight">RemoteMatch</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30">
                  Remote Jobs BR + AI
                </span>
              </div>
              <p className="text-xs text-slate-400">Vagas Remotas e Currículos Sob Medida</p>
            </div>
          </div>

          {/* Mobile Profile Trigger */}
          <button
            onClick={onOpenProfile}
            className="md:hidden flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs border border-slate-700 hover:border-emerald-500/50"
          >
            <User className="w-4 h-4 text-emerald-400" />
            <span>Perfil</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5 p-1 bg-slate-900/80 rounded-xl border border-slate-800/80 overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'jobs'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/25 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Vagas Remotas</span>
            {matchingCount > 0 && (
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  activeTab === 'jobs' ? 'bg-slate-950 text-emerald-400' : 'bg-emerald-500/20 text-emerald-400'
                }`}
              >
                {matchingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('external')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'external'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-md shadow-cyan-500/25 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Vaga Externa (LinkedIn/Sites)</span>
          </button>

          <button
            onClick={() => setActiveTab('resume')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'resume'
                ? 'bg-slate-700 text-white shadow-sm font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Currículo Padrão</span>
          </button>

          <button
            onClick={() => setActiveTab('applications')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'applications'
                ? 'bg-slate-700 text-white shadow-sm font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Minhas Candidaturas</span>
          </button>
        </nav>

        {/* Actions & Profile */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={onRefreshJobs}
            disabled={isRefreshing}
            title="Atualizar vagas do GitHub"
            className="p-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
          </button>

          <button
            onClick={async () => {
              await fetch('/api/auth/logout', { method: 'POST' });
              window.location.href = '/login';
            }}
            title="Bloquear sistema / Sair"
            className="p-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-slate-400 hover:text-rose-400 hover:border-rose-500/40 transition-colors"
          >
            <Lock className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2.5 pl-2.5 pr-3.5 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-emerald-500/50 transition-all text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold text-xs shadow-inner">
              {profile.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {profile.fullName.split(' ')[0]}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-medium">
                  {profile.seniority}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate max-w-[130px]">{profile.headline.split('|')[0]}</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
