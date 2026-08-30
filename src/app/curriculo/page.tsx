'use client';

import React, { useState, useEffect } from 'react';
import {
  Printer,
  Copy,
  Check,
  MessageCircle,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { DEFAULT_USER_PROFILE } from '@/lib/default-profile';
import { UserProfile } from '@/lib/types';
import { ResumeDocument } from '@/components/ResumeDocument';
import { printResumeDocument } from '@/lib/print-resume';

export default function CurriculoPublicPage() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('remote_match_user_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.fullName?.includes('Mauricio')) {
          setProfile(parsed);
        }
      }
    } catch (e) {
      console.warn(e);
    }
  }, []);

  const handlePrint = () => {
    printResumeDocument(profile);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 py-6 sm:py-10 px-3 sm:px-6">
      {/* Top Floating Control Bar (Hidden on Print) */}
      <div className="max-w-4xl mx-auto mb-6 bg-slate-900/90 border border-slate-800 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Link
            href="/"
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            title="Voltar ao Painel"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-sm font-bold text-white leading-tight">Currículo Profissional • {profile.fullName}</h1>
            <p className="text-[11px] text-emerald-400 font-medium">Otimizado para Impressão em 1 Página A4</p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
          <a
            href={`https://wa.me/${profile.phone.replace(/\D/g, '')}?text=Olá%20Mauricio,%20vi%20seu%20currículo%20e%20gostaria%20de%20conversar.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-600/30 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copiado!' : 'Copiar Link'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20 hover:scale-[1.02] transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Salvar PDF (1 Página)</span>
          </button>
        </div>
      </div>

      {/* Resume Document (Identical on Screen and Print) */}
      <div className="max-w-4xl mx-auto">
        <ResumeDocument profile={profile} />
      </div>
    </div>
  );
}
