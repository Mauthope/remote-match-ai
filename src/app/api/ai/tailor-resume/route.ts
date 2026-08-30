import { NextResponse } from 'next/server';
import { generateTailoredResume } from '@/lib/ai-agent';
import { parseJobMetadata } from '@/lib/github-jobs';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { profile, job, rawText, jobUrl, apiKey, provider } = body;

    if (!profile) {
      return NextResponse.json(
        { success: false, error: 'Perfil profissional não informado' },
        { status: 400 }
      );
    }

    let targetJob = job;

    // If external raw text or URL was provided instead of a structured job
    if (!targetJob && rawText) {
      const parsedMeta = parseJobMetadata('Vaga Personalizada', rawText, []);
      targetJob = {
        id: `external-${Date.now()}`,
        title: parsedMeta.cleanTitle || 'Oportunidade Profissional',
        company: parsedMeta.company || 'Empresa Externa',
        body: rawText,
        url: jobUrl || '',
        labels: [],
        seniority: parsedMeta.seniority,
        contractType: parsedMeta.contractType,
        currency: parsedMeta.currency,
        isRemote: parsedMeta.isRemote,
        techStack: parsedMeta.techStack,
        category: 'geral'
      };
    }

    if (!targetJob) {
      return NextResponse.json(
        { success: false, error: 'Informações da vaga não encontradas' },
        { status: 400 }
      );
    }

    const tailoredResume = await generateTailoredResume({
      profile,
      job: targetJob,
      apiKey,
      provider
    });

    return NextResponse.json({
      success: true,
      tailoredResume
    });
  } catch (error: any) {
    console.error('API /api/ai/tailor-resume error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Erro ao gerar currículo com IA' },
      { status: 500 }
    );
  }
}
