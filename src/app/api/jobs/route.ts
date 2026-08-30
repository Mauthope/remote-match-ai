import { NextResponse } from 'next/server';
import { getAllRemoteJobs } from '@/lib/github-jobs';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    const jobs = await getAllRemoteJobs();

    let filtered = jobs;
    if (category && category !== 'all') {
      filtered = filtered.filter(j => j.category === category);
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.techStack.some(t => t.toLowerCase().includes(q))
      );
    }

    return NextResponse.json({
      success: true,
      total: filtered.length,
      jobs: filtered
    });
  } catch (error: any) {
    console.error('API /api/jobs error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Erro ao carregar vagas do GitHub'
      },
      { status: 500 }
    );
  }
}
