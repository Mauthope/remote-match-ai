'use client';

import React, { useState } from 'react';
import {
  X,
  User,
  Sparkles,
  Briefcase,
  GraduationCap,
  Plus,
  Trash2,
  Check,
  Globe,
  Github,
  Linkedin,
  Key,
  ShieldCheck
} from 'lucide-react';
import { UserProfile, UserSkill, WorkExperience, Education } from '@/lib/types';
import { PROFILE_PRESETS } from '@/lib/default-profile';

interface ProfileModalProps {
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSaveProfile: (profile: UserProfile) => void;
}

export function ProfileModal({ profile, isOpen, onClose, onSaveProfile }: ProfileModalProps) {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [activeTab, setActiveTab] = useState<'info' | 'skills' | 'experience' | 'education' | 'ai'>('info');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<UserSkill['category']>('frontend');
  const [newSkillLevel, setNewSkillLevel] = useState<UserSkill['level']>('Avançado');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleApplyPreset = (presetKey: string) => {
    const preset = PROFILE_PRESETS[presetKey];
    if (!preset) return;
    setFormData(prev => ({
      ...prev,
      headline: preset.headline || prev.headline,
      desiredRoles: preset.desiredRoles || prev.desiredRoles,
      summary: preset.summary || prev.summary
    }));
  };

  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    const exists = formData.skills.some(s => s.name.toLowerCase() === newSkillName.trim().toLowerCase());
    if (exists) return;

    setFormData(prev => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          name: newSkillName.trim(),
          category: newSkillCategory,
          level: newSkillLevel
        }
      ]
    }));
    setNewSkillName('');
  };

  const handleRemoveSkill = (skillName: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.name !== skillName)
    }));
  };

  const handleAddExperience = () => {
    const newExp: WorkExperience = {
      id: `exp-${Date.now()}`,
      company: 'Nova Empresa',
      position: 'Desenvolvedor(a) de Software',
      startDate: '2023-01',
      endDate: 'Presente',
      isCurrent: true,
      description: 'Responsável pelo desenvolvimento e manutenção de sistemas...',
      highlights: ['Implementei melhorias de performance e escalabilidade.'],
      technologies: ['TypeScript', 'React', 'Node.js']
    };

    setFormData(prev => ({
      ...prev,
      experiences: [newExp, ...prev.experiences]
    }));
  };

  const handleRemoveExperience = (id: string) => {
    setFormData(prev => ({
      ...prev,
      experiences: prev.experiences.filter(e => e.id !== id)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md overflow-y-auto no-print">
      <div className="bg-dark-card border border-dark-border w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] my-auto">
        {/* Modal Header */}
        <div className="p-5 border-b border-dark-border bg-slate-900/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white font-black text-sm shadow-md shadow-emerald-500/20">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Meu Perfil Profissional & Habilidades</h3>
              <p className="text-xs text-slate-400">
                Usado pelo motor de correspondência e pelo agente de personalização de currículos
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
        <div className="px-5 py-2.5 bg-slate-900 border-b border-dark-border flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'info' ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Dados Pessoais & Bio
          </button>

          <button
            onClick={() => setActiveTab('skills')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'skills' ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Habilidades & Stacks ({formData.skills.length})
          </button>

          <button
            onClick={() => setActiveTab('experience')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'experience' ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Experiências ({formData.experiences.length})
          </button>

          <button
            onClick={() => setActiveTab('education')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'education' ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Formação & Idiomas
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-5 bg-slate-950/30">
          {/* TAB 1: DADOS PESSOAIS */}
          {activeTab === 'info' && (
            <div className="space-y-4">
              {/* Presets Quick Picker */}
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Modelos de Carreira Rápidos (Presets):</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('fullstack')}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 border border-slate-700 transition-colors"
                  >
                    Full-Stack Sênior
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('frontend')}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 border border-slate-700 transition-colors"
                  >
                    Front-End Especialista
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('backend')}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 border border-slate-700 transition-colors"
                  >
                    Back-End / Cloud
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('ai_engineer')}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 border border-slate-700 transition-colors"
                  >
                    AI & LLM Engineer
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('mobile')}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 border border-slate-700 transition-colors"
                  >
                    Mobile (React Native / Flutter)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Senioridade Atual</label>
                  <select
                    value={formData.seniority}
                    onChange={e => setFormData({ ...formData, seniority: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  >
                    <option value="Júnior">Júnior</option>
                    <option value="Pleno">Pleno</option>
                    <option value="Sênior">Sênior</option>
                    <option value="Especialista">Especialista / Tech Lead</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Título Profissional (Headline)</label>
                <input
                  type="text"
                  required
                  value={formData.headline}
                  onChange={e => setFormData({ ...formData, headline: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">E-mail</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Telefone / WhatsApp</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Localização</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                    <span>LinkedIn URL</span>
                  </label>
                  <input
                    type="url"
                    value={formData.linkedin || ''}
                    onChange={e => setFormData({ ...formData, linkedin: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <Github className="w-3.5 h-3.5 text-slate-300" />
                    <span>GitHub URL</span>
                  </label>
                  <input
                    type="url"
                    value={formData.github || ''}
                    onChange={e => setFormData({ ...formData, github: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Portfólio / Site</span>
                  </label>
                  <input
                    type="url"
                    value={formData.website || ''}
                    onChange={e => setFormData({ ...formData, website: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Resumo Executivo (Master Summary)</label>
                <textarea
                  rows={4}
                  value={formData.summary}
                  onChange={e => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 focus:border-emerald-500 leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* TAB 2: HABILIDADES */}
          {activeTab === 'skills' && (
            <div className="space-y-5">
              {/* Add Skill Form */}
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row items-end gap-3">
                <div className="flex-1 w-full">
                  <label className="block text-xs font-bold text-slate-300 mb-1">Nome da Tecnologia / Skill</label>
                  <input
                    type="text"
                    placeholder="ex: Next.js, Python, PostgreSQL, AWS..."
                    value={newSkillName}
                    onChange={e => setNewSkillName(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-emerald-500"
                  />
                </div>

                <div className="w-full md:w-36">
                  <label className="block text-xs font-bold text-slate-300 mb-1">Categoria</label>
                  <select
                    value={newSkillCategory}
                    onChange={e => setNewSkillCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white focus:border-emerald-500"
                  >
                    <option value="frontend">Front-End</option>
                    <option value="backend">Back-End</option>
                    <option value="database">Banco de Dados</option>
                    <option value="devops">DevOps & Cloud</option>
                    <option value="ai">IA & LLMs</option>
                    <option value="tools">Ferramentas</option>
                  </select>
                </div>

                <div className="w-full md:w-32">
                  <label className="block text-xs font-bold text-slate-300 mb-1">Nível</label>
                  <select
                    value={newSkillLevel}
                    onChange={e => setNewSkillLevel(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white focus:border-emerald-500"
                  >
                    <option value="Especialista">Especialista</option>
                    <option value="Avançado">Avançado</option>
                    <option value="Intermediário">Intermediário</option>
                    <option value="Básico">Básico</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="w-full md:w-auto px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar</span>
                </button>
              </div>

              {/* Skills Tags List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Suas Habilidades Cadastradas ({formData.skills.length})
                </h4>
                <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto p-2 bg-slate-900/60 rounded-xl border border-slate-800">
                  {formData.skills.map(skill => (
                    <div
                      key={skill.name}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200 flex items-center gap-2 group hover:border-slate-600"
                    >
                      <span className="font-semibold text-white">{skill.name}</span>
                      <span className="text-[10px] text-emerald-400 font-mono">({skill.level})</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill.name)}
                        className="text-slate-400 hover:text-rose-400 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EXPERIÊNCIAS */}
          {activeTab === 'experience' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Histórico Profissional
                </span>
                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Nova Experiência</span>
                </button>
              </div>

              <div className="space-y-4">
                {formData.experiences.map((exp, index) => (
                  <div key={exp.id} className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-400">Experiência #{index + 1}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveExperience(exp.id)}
                        className="text-slate-400 hover:text-rose-400 text-xs flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remover</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-300 mb-1">Empresa</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={e => {
                            const val = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              experiences: prev.experiences.map(item =>
                                item.id === exp.id ? { ...item, company: val } : item
                              )
                            }));
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-300 mb-1">Cargo</label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={e => {
                            const val = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              experiences: prev.experiences.map(item =>
                                item.id === exp.id ? { ...item, position: val } : item
                              )
                            }));
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-300 mb-1">Início (MM/AAAA)</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={e => {
                            const val = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              experiences: prev.experiences.map(item =>
                                item.id === exp.id ? { ...item, startDate: val } : item
                              )
                            }));
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-300 mb-1">Fim (ou Presente)</label>
                        <input
                          type="text"
                          value={exp.endDate}
                          onChange={e => {
                            const val = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              experiences: prev.experiences.map(item =>
                                item.id === exp.id ? { ...item, endDate: val } : item
                              )
                            }));
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 mb-1">Descrição</label>
                      <textarea
                        rows={2}
                        value={exp.description}
                        onChange={e => {
                          const val = e.target.value;
                          setFormData(prev => ({
                            ...prev,
                            experiences: prev.experiences.map(item =>
                              item.id === exp.id ? { ...item, description: val } : item
                            )
                          }));
                        }}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: FORMAÇÃO & IDIOMAS */}
          {activeTab === 'education' && (
            <div className="space-y-5">
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Formação Acadêmica</h4>
                {formData.educations.map(edu => (
                  <div key={edu.id} className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-300 mb-1">Curso / Grau</label>
                        <input
                          type="text"
                          value={`${edu.degree} em ${edu.field}`}
                          onChange={e => {
                            const val = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              educations: prev.educations.map(item =>
                                item.id === edu.id ? { ...item, degree: val } : item
                              )
                            }));
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-300 mb-1">Instituição</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={e => {
                            const val = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              educations: prev.educations.map(item =>
                                item.id === edu.id ? { ...item, institution: val } : item
                              )
                            }));
                          }}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Idiomas</h4>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                  {formData.languages.map((lang, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs text-slate-200 border-b border-slate-800 pb-1.5 last:border-b-0 last:pb-0">
                      <span className="font-bold text-white">{lang.language}</span>
                      <span className="text-slate-400">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Modal Footer */}
          <div className="pt-4 border-t border-dark-border flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-md shadow-emerald-500/25 transition-all"
            >
              {savedSuccess ? <Check className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              <span>{savedSuccess ? 'Perfil Salvo com Sucesso!' : 'Salvar Alterações'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
