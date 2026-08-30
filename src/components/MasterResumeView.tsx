'use client';

import React, { useState } from 'react';
import {
  Printer,
  Copy,
  Check,
  Edit,
  ExternalLink,
  Link as LinkIcon
} from 'lucide-react';
import Link from 'next/link';
import { UserProfile } from '@/lib/types';
import { ResumeDocument } from './ResumeDocument';
import { printResumeDocument } from '@/lib/print-resume';

interface MasterResumeViewProps {
  profile: UserProfile;
  onEditProfile: () => void;
}

export function MasterResumeView({ profile, onEditProfile }: MasterResumeViewProps) {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handlePrint = () => {
    printResumeDocument(profile);
  };

  const handleCopyPublicLink = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const shareUrl = `${origin}/curriculo`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedType('link');
    setTimeout(() => setCopiedType(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Controls */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-lg font-bold text-white">Currículo Padrão (Master CV)</h2>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Formato Executivo 1 Página A4
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Seu currículo oficial sincronizado, pronto para impressão e compartilhamento público.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Link to public page */}
          <Link
            href="/curriculo"
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
            title="Abrir página isolada de compartilhamento"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span>Abrir Página Pública</span>
          </Link>

          <button
            onClick={handleCopyPublicLink}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
            title="Copiar link direto para envio a recrutadores"
          >
            {copiedType === 'link' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <LinkIcon className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{copiedType === 'link' ? 'Link Copiado!' : 'Copiar Link Público'}</span>
          </button>

          <button
            onClick={onEditProfile}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-slate-600 transition-colors"
          >
            <Edit className="w-3.5 h-3.5 text-emerald-400" />
            <span>Editar Perfil</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20 hover:scale-[1.02] transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir 1 Página (PDF)</span>
          </button>
        </div>
      </div>

      {/* Resume Document (Exact same layout) */}
      <div className="max-w-4xl mx-auto">
        <ResumeDocument profile={profile} />
      </div>
    </div>
  );
}
