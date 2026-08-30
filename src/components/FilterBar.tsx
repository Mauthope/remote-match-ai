'use client';

import React from 'react';
import { Search, Filter, SlidersHorizontal, Check, X, ShieldCheck } from 'lucide-react';
import { JobFilterState, RepositorySource } from '@/lib/types';
import { REPOSITORY_SOURCES } from '@/lib/github-jobs';

interface FilterBarProps {
  filters: JobFilterState;
  setFilters: React.Dispatch<React.SetStateAction<JobFilterState>>;
  totalJobs: number;
  filteredCount: number;
}

const COMMON_TECHS = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL',
  'Docker', 'AWS', 'Tailwind', 'GraphQL', 'Java', 'Vue'
];

export function FilterBar({ filters, setFilters, totalJobs, filteredCount }: FilterBarProps) {
  const toggleTech = (tech: string) => {
    setFilters(prev => {
      const exists = prev.selectedTechs.includes(tech);
      return {
        ...prev,
        selectedTechs: exists
          ? prev.selectedTechs.filter(t => t !== tech)
          : [...prev.selectedTechs, tech]
      };
    });
  };

  const clearAllFilters = () => {
    setFilters({
      searchQuery: '',
      selectedTechs: [],
      seniority: 'all',
      contractType: 'all',
      category: 'all',
      sourceRepo: 'all',
      minMatchScore: 0,
      onlyMatching: false,
      currency: 'all',
      sortBy: 'match'
    });
  };

  const hasActiveFilters =
    filters.searchQuery ||
    filters.selectedTechs.length > 0 ||
    filters.seniority !== 'all' ||
    filters.sourceRepo !== 'all' ||
    filters.onlyMatching ||
    filters.minMatchScore > 0 ||
    filters.currency !== 'all';

  return (
    <div className="bg-dark-card border border-dark-border rounded-2xl p-4 mb-6 shadow-sm">
      {/* Top Row: Search and Match Toggle */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 mb-4">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por cargo, empresa, requisitos ou stack (ex: Next.js, Python, Sênior)..."
            value={filters.searchQuery}
            onChange={e => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/50 transition-all"
          />
          {filters.searchQuery && (
            <button
              onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Filter: Only Matching Profile */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setFilters(prev => ({ ...prev, onlyMatching: !prev.onlyMatching }))}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
              filters.onlyMatching
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-sm shadow-emerald-500/10'
                : 'bg-slate-900/80 text-slate-300 border-slate-700/80 hover:border-slate-600'
            }`}
          >
            <ShieldCheck className={`w-4 h-4 ${filters.onlyMatching ? 'text-emerald-400' : 'text-slate-400'}`} />
            <span>Apenas vagas com Match (≥50%)</span>
          </button>

          {/* Sort By Dropdown */}
          <select
            value={filters.sortBy}
            onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
            className="bg-slate-900/80 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-slate-200 font-medium focus:outline-none focus:border-emerald-500"
          >
            <option value="match">Mais compatíveis (Match)</option>
            <option value="recent">Mais recentes</option>
          </select>
        </div>
      </div>

      {/* Second Row: Dropdowns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-3 border-t border-dark-border/60">
        {/* Seniority */}
        <div>
          <label className="block text-[11px] text-slate-400 mb-1 font-medium">Senioridade</label>
          <select
            value={filters.seniority}
            onChange={e => setFilters(prev => ({ ...prev, seniority: e.target.value }))}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">Todas as Senioridades</option>
            <option value="Júnior">Júnior</option>
            <option value="Pleno">Pleno</option>
            <option value="Sênior">Sênior</option>
            <option value="Especialista">Especialista / Lead</option>
          </select>
        </div>

        {/* Source Repository */}
        <div>
          <label className="block text-[11px] text-slate-400 mb-1 font-medium">Repositório Fonte</label>
          <select
            value={filters.sourceRepo}
            onChange={e => setFilters(prev => ({ ...prev, sourceRepo: e.target.value }))}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">Todos os Repositórios</option>
            {REPOSITORY_SOURCES.map(r => (
              <option key={r.id} value={r.repo}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Currency / Tipo */}
        <div>
          <label className="block text-[11px] text-slate-400 mb-1 font-medium">Moeda / Modelo</label>
          <select
            value={filters.currency}
            onChange={e => setFilters(prev => ({ ...prev, currency: e.target.value }))}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">Brasil & Internacional</option>
            <option value="USD">Internacional (USD)</option>
            <option value="BRL">Nacional (BRL / PJ / CLT)</option>
          </select>
        </div>

        {/* Min Match Threshold */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-[11px] text-slate-400 font-medium">Match Mínimo</label>
            <span className="text-[11px] font-bold text-emerald-400">
              {filters.minMatchScore > 0 ? `${filters.minMatchScore}%` : 'Qualquer'}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="90"
            step="10"
            value={filters.minMatchScore}
            onChange={e => setFilters(prev => ({ ...prev, minMatchScore: Number(e.target.value) }))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>
      </div>

      {/* Tech Tags Quick Filter */}
      <div className="mt-3.5 pt-3 border-t border-dark-border/60 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] text-slate-400 mr-1 font-medium">Filtrar por stack:</span>
          {COMMON_TECHS.map(tech => {
            const active = filters.selectedTechs.includes(tech);
            return (
              <button
                key={tech}
                onClick={() => toggleTech(tech)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                  active
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-[11px] text-rose-400 hover:text-rose-300 font-medium flex items-center gap-1 ml-auto"
          >
            <X className="w-3.5 h-3.5" />
            <span>Limpar filtros</span>
          </button>
        )}
      </div>

      {/* Counter notice */}
      <div className="mt-2 text-right">
        <span className="text-[11px] text-slate-400">
          Mostrando <strong className="text-white">{filteredCount}</strong> de {totalJobs} vagas
        </span>
      </div>
    </div>
  );
}
