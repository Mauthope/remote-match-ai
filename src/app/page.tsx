'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Briefcase,
  AlertCircle,
  RefreshCw,
  Search,
  Filter,
  CheckCircle2,
  Send,
  User,
  Zap,
  Building2,
  FileText,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { Header } from '@/components/Header';
import { StatsOverview } from '@/components/StatsOverview';
import { FilterBar } from '@/components/FilterBar';
import { JobCard } from '@/components/JobCard';
import { JobDetailsModal } from '@/components/JobDetailsModal';
import { ResumeTailorModal } from '@/components/ResumeTailorModal';
import { MasterResumeView } from '@/components/MasterResumeView';
import { ExternalJobCustomizer } from '@/components/ExternalJobCustomizer';
import { ApplicationsTracker } from '@/components/ApplicationsTracker';
import { ProfileModal } from '@/components/ProfileModal';
import { DEFAULT_USER_PROFILE } from '@/lib/default-profile';
import { rankJobsForProfile } from '@/lib/matching-engine';
import { ApplicationRecord, Job, JobFilterState, UserProfile } from '@/lib/types';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'external' | 'resume' | 'applications'>('jobs');
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Modals state
  const [selectedJobForDetails, setSelectedJobForDetails] = useState<Job | null>(null);
  const [selectedJobForResume, setSelectedJobForResume] = useState<
    (Partial<Job> & { title: string; body: string; company?: string; url?: string; repository?: string }) | null
  >(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Saved applications state
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);

  // Filters state
  const [filters, setFilters] = useState<JobFilterState>({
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

  // Load profile and applications from localStorage on mount
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('remote_match_user_profile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        if (
          parsed.id !== 'mauricio-prestes-grigol-v6' ||
          !parsed.headline?.includes('Especialista em IA') ||
          !parsed.summary?.includes('desenvolvimento') ||
          JSON.stringify(parsed.projects || []).includes('github.com/Mauthope/lean-flow-system')
        ) {
          setProfile(DEFAULT_USER_PROFILE);
          localStorage.setItem('remote_match_user_profile', JSON.stringify(DEFAULT_USER_PROFILE));
        } else {
          setProfile(parsed);
        }
      } else {
        setProfile(DEFAULT_USER_PROFILE);
        localStorage.setItem('remote_match_user_profile', JSON.stringify(DEFAULT_USER_PROFILE));
      }

      const savedApps = localStorage.getItem('remote_match_applications');
      if (savedApps) {
        setApplications(JSON.parse(savedApps));
      }
    } catch (e) {
      console.warn('LocalStorage load error:', e);
    }
  }, []);

  // Fetch jobs on mount
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setIsLoadingJobs(true);
    setError(null);
    try {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      if (data.success && Array.isArray(data.jobs)) {
        setJobs(data.jobs);
      } else {
        throw new Error(data.error || 'Erro ao carregar vagas');
      }
    } catch (err: any) {
      console.error('Fetch jobs error:', err);
      setError('Não foi possível sincronizar as vagas em tempo real. Exibindo dados locais disponíveis.');
    } finally {
      setIsLoadingJobs(false);
      setIsRefreshing(false);
    }
  };

  const handleRefreshJobs = () => {
    setIsRefreshing(true);
    fetchJobs();
  };

  const handleSaveProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    try {
      localStorage.setItem('remote_match_user_profile', JSON.stringify(newProfile));
    } catch (e) {
      console.error('Failed to save profile in localStorage:', e);
    }
  };

  const handleSaveApplication = (record: ApplicationRecord) => {
    setApplications(prev => {
      const filtered = prev.filter(a => a.id !== record.id);
      const updated = [record, ...filtered];
      try {
        localStorage.setItem('remote_match_applications', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save applications in localStorage:', e);
      }
      return updated;
    });
  };

  const handleUpdateApplicationStatus = (id: string, status: ApplicationRecord['status']) => {
    setApplications(prev => {
      const updated = prev.map(a => (a.id === id ? { ...a, status } : a));
      try {
        localStorage.setItem('remote_match_applications', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const handleDeleteApplication = (id: string) => {
    setApplications(prev => {
      const updated = prev.filter(a => a.id !== id);
      try {
        localStorage.setItem('remote_match_applications', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  // Rank jobs with Profile Match Engine whenever jobs or profile changes
  const rankedJobs = useMemo(() => {
    return rankJobsForProfile(jobs, profile);
  }, [jobs, profile]);

  // Apply UI Filters to the ranked jobs
  const filteredJobs = useMemo(() => {
    return rankedJobs.filter(job => {
      // Search text query
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesCompany = job.company.toLowerCase().includes(q);
        const matchesBody = job.body.toLowerCase().includes(q);
        const matchesStack = job.techStack.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCompany && !matchesBody && !matchesStack) return false;
      }

      // Seniority
      if (filters.seniority !== 'all') {
        if (job.seniority !== filters.seniority) return false;
      }

      // Repo source
      if (filters.sourceRepo !== 'all') {
        if (job.repository !== filters.sourceRepo) return false;
      }

      // Currency
      if (filters.currency !== 'all') {
        if (job.currency !== filters.currency) return false;
      }

      // Selected tech stacks (AND filter)
      if (filters.selectedTechs.length > 0) {
        const hasAllSelected = filters.selectedTechs.every(tech =>
          job.techStack.some(t => t.toLowerCase().includes(tech.toLowerCase()) || tech.toLowerCase().includes(t.toLowerCase()))
        );
        if (!hasAllSelected) return false;
      }

      // Min match percentage
      if (filters.minMatchScore > 0) {
        if ((job.matchScore || 0) < filters.minMatchScore) return false;
      }

      // Only matching toggle (>=50%)
      if (filters.onlyMatching) {
        if ((job.matchScore || 0) < 50) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'match') {
        return (b.matchScore || 0) - (a.matchScore || 0);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [rankedJobs, filters]);

  const matchingCount = useMemo(() => {
    return rankedJobs.filter(j => (j.matchScore || 0) >= 50).length;
  }, [rankedJobs]);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onRefreshJobs={handleRefreshJobs}
        isRefreshing={isRefreshing}
        matchingCount={matchingCount}
        totalCount={jobs.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6">
        {/* TAB 1: VAGAS REMOTAS (FEED MATCH) */}
        {activeTab === 'jobs' && (
          <div>
            {/* Quick Hero Banner */}
            <div className="mb-6 bg-gradient-to-r from-emerald-950/50 via-slate-900 to-cyan-950/40 border border-emerald-500/30 rounded-2xl p-5 lg:p-6 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500 text-slate-950">
                    MATCH ATIVO
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold">
                    Perfil: {profile.headline}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Vagas Remotas Selecionadas para o Seu Perfil
                </h1>
                <p className="text-xs sm:text-sm text-slate-300">
                  Integração em tempo real com os repositórios oficiais do <strong>Remote Jobs Brasil</strong>. Encontre oportunidades compatíveis e gere currículos personalizados com IA em 1 clique.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={() => setActiveTab('external')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition-colors shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Colar Vaga Externa</span>
                </button>

                <button
                  onClick={() => setIsProfileModalOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition-all shadow-md shadow-emerald-500/20"
                >
                  <User className="w-4 h-4" />
                  <span>Ajustar Habilidades</span>
                </button>
              </div>
            </div>

            {/* Stats Overview */}
            <StatsOverview
              jobs={rankedJobs}
              profile={profile}
              applicationsCount={applications.length}
            />

            {/* Filters Bar */}
            <FilterBar
              filters={filters}
              setFilters={setFilters}
              totalJobs={jobs.length}
              filteredCount={filteredJobs.length}
            />

            {/* Error notice if any */}
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
                <button onClick={fetchJobs} className="font-bold underline ml-2">
                  Tentar novamente
                </button>
              </div>
            )}

            {/* Jobs Cards Feed */}
            {isLoadingJobs ? (
              <div className="p-16 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 animate-spin">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-slate-300">
                  Carregando e calculando compatibilidade das vagas remotas...
                </p>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="bg-dark-card border border-dark-border rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
                  <Search className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white">Nenhuma vaga encontrada com estes filtros</h3>
                  <p className="text-xs text-slate-400">
                    Tente desmarcar alguns filtros ou reduzir a exigência de compatibilidade mínima de match.
                  </p>
                </div>
                <button
                  onClick={() =>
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
                    })
                  }
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold hover:bg-slate-700 transition-colors"
                >
                  Limpar todos os filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredJobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onViewDetails={job => setSelectedJobForDetails(job)}
                    onTailorResume={job => setSelectedJobForResume(job)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: VAGA EXTERNA (LINKEDIN / EMPRESAS) */}
        {activeTab === 'external' && (
          <ExternalJobCustomizer
            profile={profile}
            onGenerateForExternalJob={customJob => {
              setSelectedJobForResume(customJob);
            }}
          />
        )}

        {/* TAB 3: CURRÍCULO PADRÃO (MASTER CV) */}
        {activeTab === 'resume' && (
          <MasterResumeView
            profile={profile}
            onEditProfile={() => setIsProfileModalOpen(true)}
          />
        )}

        {/* TAB 4: MINHAS CANDIDATURAS */}
        {activeTab === 'applications' && (
          <ApplicationsTracker
            applications={applications}
            onUpdateStatus={handleUpdateApplicationStatus}
            onDeleteApplication={handleDeleteApplication}
            onViewTailoredResume={app => {
              setSelectedJobForResume({
                id: app.jobId,
                title: app.jobTitle,
                company: app.company,
                body: app.tailoredResume.customSummary,
                url: app.jobUrl,
                repository: app.source
              });
            }}
            onNewApplication={() => setActiveTab('jobs')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-border py-6 px-4 text-center text-xs text-slate-500 no-print">
        <p>
          RemoteMatch AI • Integrado ao ecossistema <strong>Remote Jobs Brasil</strong> (GitHub Issues) • Powered by Next.js &amp; AI
        </p>
      </footer>

      {/* Modals */}
      <JobDetailsModal
        job={selectedJobForDetails}
        onClose={() => setSelectedJobForDetails(null)}
        onTailorResume={job => {
          setSelectedJobForDetails(null);
          setSelectedJobForResume(job);
        }}
      />

      <ResumeTailorModal
        job={selectedJobForResume}
        profile={profile}
        isOpen={!!selectedJobForResume}
        onClose={() => setSelectedJobForResume(null)}
        onSaveApplication={handleSaveApplication}
      />

      <ProfileModal
        profile={profile}
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onSaveProfile={handleSaveProfile}
      />
    </div>
  );
}
