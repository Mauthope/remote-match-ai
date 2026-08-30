import { Job, RepositorySource, SeniorityLevel, ContractType, Currency } from './types';

export const REPOSITORY_SOURCES: RepositorySource[] = [
  {
    id: 'frontendbr',
    name: 'Front-End Brasil',
    repo: 'frontendbr/vagas',
    category: 'frontend',
    label: 'Front-end',
    url: 'https://github.com/frontendbr/vagas',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
  },
  {
    id: 'backend-br',
    name: 'Back-End Brasil',
    repo: 'backend-br/vagas',
    category: 'backend',
    label: 'Back-end',
    url: 'https://github.com/backend-br/vagas',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20'
  },
  {
    id: 'react-brasil',
    name: 'React Brasil',
    repo: 'react-brasil/vagas',
    category: 'frontend',
    label: 'React / Fullstack',
    url: 'https://github.com/react-brasil/vagas',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
  },
  {
    id: 'remotejobsbr-geral',
    name: 'Remote Jobs BR (Geral)',
    repo: 'remotejobsbr/trabalho-remoto-vagas',
    category: 'geral',
    label: 'Remoto Geral',
    url: 'https://github.com/remotejobsbr/trabalho-remoto-vagas',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
  },
  {
    id: 'vuejs-br',
    name: 'Vue.js Brasil',
    repo: 'vuejs-br/vagas',
    category: 'frontend',
    label: 'Vue.js',
    url: 'https://github.com/vuejs-br/vagas',
    badgeColor: 'bg-green-500/10 text-green-400 border-green-500/20'
  },
  {
    id: 'soujava',
    name: 'SouJava Brasil',
    repo: 'soujava/vagas-java',
    category: 'backend',
    label: 'Java / Backend',
    url: 'https://github.com/soujava/vagas-java',
    badgeColor: 'bg-orange-500/10 text-orange-400 border-orange-500/20'
  },
  {
    id: 'devops-brazil',
    name: 'DevOps Brasil',
    repo: 'DevOps-Brazil/Vagas',
    category: 'devops',
    label: 'DevOps / Cloud',
    url: 'https://github.com/DevOps-Brazil/Vagas',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
  },
  {
    id: 'qa-brasil',
    name: 'QA Brasil',
    repo: 'qa-brasil/vagas',
    category: 'qa',
    label: 'QA / Testes',
    url: 'https://github.com/qa-brasil/vagas',
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
  }
];

const KNOWN_TECHS = [
  'React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'JavaScript', 'Node.js',
  'Python', 'Django', 'FastAPI', 'Java', 'Spring Boot', 'Go', 'Golang', 'Rust',
  'C#', '.NET', 'PHP', 'Laravel', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis',
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'GraphQL', 'REST', 'Tailwind',
  'Tailwind CSS', 'Redux', 'Zustand', 'React Native', 'Flutter', 'iOS', 'Swift',
  'Android', 'Kotlin', 'CI/CD', 'Git', 'Terraform', 'Kafka', 'RabbitMQ',
  'LLM', 'AI', 'OpenAI', 'LangChain', 'Prompt Engineering', 'Elixir', 'Ruby', 'Rails'
];

interface CacheEntry {
  timestamp: number;
  data: Job[];
}

let jobsCache: CacheEntry | null = null;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export function parseJobMetadata(rawTitle: string, body: string, labels: string[]): {
  company: string;
  cleanTitle: string;
  seniority: SeniorityLevel;
  contractType: ContractType;
  currency: Currency;
  salaryText?: string;
  isRemote: boolean;
  techStack: string[];
  applyUrl?: string;
  applyEmail?: string;
} {
  const combinedText = `${rawTitle}\n${labels.join(' ')}\n${body}`;

  // 1. Detect Remote
  const isRemote =
    labels.some(l => /remot/i.test(l)) ||
    /remoto|remota|home office|anywhere|any place/i.test(rawTitle) ||
    /100%\s*remoto|totalmente\s*remoto/i.test(body);

  // 2. Detect Seniority
  let seniority: SeniorityLevel = 'Pleno';
  if (/est[aá]gio|intern/i.test(combinedText)) {
    seniority = 'Estágio';
  } else if (/j[uú]nior|jr/i.test(combinedText)) {
    seniority = 'Júnior';
  } else if (/especialista|principal|staff|lead|tech lead|arquiteto|architect/i.test(combinedText)) {
    seniority = 'Especialista';
  } else if (/s[eê]nior|sr|senior/i.test(combinedText)) {
    seniority = 'Sênior';
  } else if (/pleno|mid/i.test(combinedText)) {
    seniority = 'Pleno';
  }

  // 3. Detect Contract & Currency
  let contractType: ContractType = 'PJ';
  if (/\bclt\b/i.test(combinedText)) {
    contractType = 'CLT';
  } else if (/\bpj\b|pessoa jur[ií]dica/i.test(combinedText)) {
    contractType = 'PJ';
  } else if (/\b(?:usd|dollar|dollars|exterior|international|global)\b/i.test(combinedText)) {
    contractType = 'Internacional';
  }

  let currency: Currency = 'BRL';
  if (/\b(?:usd|d[oó]lar|d[oó]lares|dollar|dollars)\b|\$\s*[\d.,]+/i.test(combinedText) && !/r\$\s*[\d.,]+/i.test(combinedText)) {
    currency = 'USD';
  } else if (/\b(?:eur|euro|euros)\b|€/i.test(combinedText)) {
    currency = 'EUR';
  } else if (/r\$\s*[\d.,]+|\breais\b/i.test(combinedText)) {
    currency = 'BRL';
  }

  // 4. Extract Salary Text
  let salaryText: string | undefined;
  const salaryRegexes = [
    /(?:sal[aá]rio|faixa salarial|remunera[cç][aã]o|budget|compensation|rate)[:\s]*([^\n\r]+)/i,
    /(?:R\$|\$|USD|EUR)\s*[\d.,]+\s*(?:a|até|-|to)\s*(?:R\$|\$|USD|EUR)?\s*[\d.,]+(?:\s*\/(?:m[eê]s|month|ano|year|hr|hora))?/i,
    /(?:R\$|\$)\s*[\d.,]+(?:\s*\/(?:m[eê]s|month|hr|hora))?/i
  ];

  for (const reg of salaryRegexes) {
    const match = combinedText.match(reg);
    if (match) {
      salaryText = match[0].replace(/[*_#`]/g, '').trim();
      if (salaryText.length > 50) salaryText = salaryText.substring(0, 50) + '...';
      break;
    }
  }

  // 5. Clean Title and Extract Company
  let cleanTitle = rawTitle
    .replace(/\[.*?\]/g, '') // remove brackets [Remoto], [São Paulo]
    .replace(/\(.*?\)/g, '')
    .trim();

  let company = 'Empresa Confidencial';
  const companyMatch =
    rawTitle.match(/(?:na|no|at|@|para|pela|\-)\s*([A-Za-z0-9\s&.]+?)(?:$|\[|\()/i) ||
    body.match(/(?:empresa|company)[:\s]*([A-Za-z0-9\s&.-]+)/i);

  if (companyMatch && companyMatch[1].trim().length > 1 && companyMatch[1].trim().length < 35) {
    company = companyMatch[1].trim();
  }

  // 6. Extract Tech Stack
  const techStackSet = new Set<string>();
  for (const tech of KNOWN_TECHS) {
    const escaped = tech.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const techRegex = new RegExp(`(?:^|[\\s,.;()/#+])${escaped}(?:$|[\\s,.;()/#+])`, 'i');
    if (techRegex.test(combinedText)) {
      techStackSet.add(tech);
    }
  }

  // Add labels as tech stack if matching known or meaningful keywords
  labels.forEach(l => {
    if (!/remoto|hibrido|presencial|pj|clt|sênior|pleno|júnior/i.test(l)) {
      techStackSet.add(l);
    }
  });

  // 7. Extract Application Link / Email
  let applyUrl: string | undefined;
  let applyEmail: string | undefined;

  const emailMatch = body.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/i);
  if (emailMatch) {
    applyEmail = emailMatch[1];
  }

  const linkMatch = body.match(/https?:\/\/(?:www\.)?(?:linkedin\.com\/jobs|gupy\.io|greenhouse\.io|lever\.co|notion\.site|forms\.gle|tally\.so|workable\.com)[^\s)"']+/i);
  if (linkMatch) {
    applyUrl = linkMatch[0];
  }

  return {
    company,
    cleanTitle: cleanTitle || rawTitle,
    seniority,
    contractType,
    currency,
    salaryText,
    isRemote,
    techStack: Array.from(techStackSet),
    applyUrl,
    applyEmail
  };
}

export async function fetchJobsFromGithub(source: RepositorySource): Promise<Job[]> {
  try {
    const endpoint = `https://api.github.com/repos/${source.repo}/issues?state=open&per_page=30`;
    const headers: Record<string, string> = {
      'User-Agent': 'RemoteMatch-AI-Agent',
      Accept: 'application/vnd.github.v3+json'
    };

    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(endpoint, {
      headers,
      next: { revalidate: 600 }
    });

    if (!res.ok) {
      console.warn(`GitHub API returned status ${res.status} for ${source.repo}`);
      return [];
    }

    const issues = await res.json();
    if (!Array.isArray(issues)) return [];

    return issues
      .filter((issue: any) => !issue.pull_request)
      .map((issue: any): Job => {
        const labels = Array.isArray(issue.labels)
          ? issue.labels.map((l: any) => (typeof l === 'string' ? l : l.name))
          : [];
        const meta = parseJobMetadata(issue.title || '', issue.body || '', labels);

        return {
          id: `${source.id}-${issue.number}`,
          title: issue.title || 'Sem título',
          company: meta.company,
          repository: source.repo,
          repositoryName: source.name,
          category: source.category,
          issueNumber: issue.number,
          url: issue.html_url,
          createdAt: issue.created_at,
          updatedAt: issue.updated_at,
          body: issue.body || '',
          labels,
          seniority: meta.seniority,
          contractType: meta.contractType,
          salaryText: meta.salaryText,
          currency: meta.currency,
          isRemote: meta.isRemote,
          techStack: meta.techStack,
          applyUrl: meta.applyUrl || issue.html_url,
          applyEmail: meta.applyEmail
        };
      });
  } catch (error) {
    console.error(`Error fetching jobs from ${source.repo}:`, error);
    return [];
  }
}

export async function getAllRemoteJobs(): Promise<Job[]> {
  const now = Date.now();
  if (jobsCache && now - jobsCache.timestamp < CACHE_TTL_MS && jobsCache.data.length > 0) {
    return jobsCache.data;
  }

  const results = await Promise.allSettled(
    REPOSITORY_SOURCES.map(source => fetchJobsFromGithub(source))
  );

  let allJobs: Job[] = [];
  results.forEach(res => {
    if (res.status === 'fulfilled' && Array.isArray(res.value)) {
      allJobs = allJobs.concat(res.value);
    }
  });

  // Sort by newest first
  allJobs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // If live GitHub returns no jobs (e.g. rate limit reached in dev), merge with rich fallback
  if (allJobs.length === 0) {
    allJobs = getFallbackJobs();
  }

  jobsCache = {
    timestamp: now,
    data: allJobs
  };

  return allJobs;
}

export function getFallbackJobs(): Job[] {
  return [
    {
      id: 'frontendbr-8553',
      title: '[Remota] Product Engineer (LLMs, Next.js, Python, AWS) USD - Strider',
      company: 'Strider Global',
      repository: 'frontendbr/vagas',
      repositoryName: 'Front-End Brasil',
      category: 'frontend',
      issueNumber: 8553,
      url: 'https://github.com/frontendbr/vagas/issues/8553',
      createdAt: '2026-08-28T01:46:54Z',
      updatedAt: '2026-08-28T01:46:54Z',
      body: `## 🚀 [VAGA REMOTA] Product Engineer (LLMs, Next.js, Python, AWS)\n\n> **Salário:** $4,900 – $5,600 USD/mês\n> **Contratação:** Full-time (40h/semana)\n> **Idioma:** Inglês C1+\n> **Modalidade:** 100% Remoto\n\n### 📌 Sobre a Oportunidade\nBuscamos Engenheiro(a) de Produto Sênior para assumir ownership de produtos baseados em IA generativa e aplicações modernas em Next.js.\n\n### 🛠️ Requisitos\n- React, Next.js, TypeScript, Tailwind CSS\n- Node.js, Python e bancos relacionais (PostgreSQL)\n- Experiência prática construindo aplicações com LLMs, RAG e agentes autônomos\n- AWS, Docker e pipelines de CI/CD.`,
      labels: ['Sênior', 'Remoto', 'Next.js', 'Python', 'AWS', 'LLM'],
      seniority: 'Sênior',
      contractType: 'Internacional',
      salaryText: '$4,900 – $5,600 USD/mês',
      currency: 'USD',
      isRemote: true,
      techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'LLM', 'AI', 'CI/CD'],
      applyUrl: 'https://github.com/frontendbr/vagas/issues/8553',
      applyEmail: 'talent@onstrider.com'
    },
    {
      id: 'backend-br-12402',
      title: '[Remota] Full-stack Engineer (HealthTech, EHR/EMR, Terraform, React) - USD',
      company: 'HealthTech US',
      repository: 'backend-br/vagas',
      repositoryName: 'Back-End Brasil',
      category: 'backend',
      issueNumber: 12402,
      url: 'https://github.com/backend-br/vagas/issues/12402',
      createdAt: '2026-08-28T01:53:20Z',
      updatedAt: '2026-08-28T01:53:20Z',
      body: `## Full-Stack Engineer Sênior\n\n**Faixa:** R$ 18.000 - R$ 24.000 PJ ou USD correspondente\n**Stack:** TypeScript, React, Node.js, PostgreSQL, Terraform, Docker, AWS.\n**Diferenciais:** Experiência com testes unitários/e2e, TDD e arquitetura orientada a microsserviços.`,
      labels: ['Sênior', 'Remoto', 'TypeScript', 'PostgreSQL', 'Docker', 'TDD'],
      seniority: 'Sênior',
      contractType: 'PJ',
      salaryText: 'R$ 18.000 - R$ 24.000 PJ',
      currency: 'BRL',
      isRemote: true,
      techStack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Terraform', 'Git', 'CI/CD'],
      applyUrl: 'https://github.com/backend-br/vagas/issues/12402'
    },
    {
      id: 'react-brasil-4512',
      title: '[Remoto] Senior Front-End Developer (React 19 / Next.js / Design System)',
      company: 'Fintech Nexus',
      repository: 'react-brasil/vagas',
      repositoryName: 'React Brasil',
      category: 'frontend',
      issueNumber: 4512,
      url: 'https://github.com/react-brasil/vagas/issues/4512',
      createdAt: '2026-08-27T18:30:00Z',
      updatedAt: '2026-08-27T18:30:00Z',
      body: `## Senior Front-end Developer\n\n**Regime:** CLT (R$ 14.000 - R$ 17.000) ou PJ (R$ 19.000 - R$ 22.000)\n**Requisitos:** TypeScript, React, Next.js, Tailwind CSS, Jest, State Management (Zustand/Redux), GraphQL/REST.`,
      labels: ['Sênior', 'Remoto', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      seniority: 'Sênior',
      contractType: 'PJ',
      salaryText: 'R$ 19.000 - R$ 22.000 PJ',
      currency: 'BRL',
      isRemote: true,
      techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'REST', 'Redux', 'Zustand', 'Git'],
      applyUrl: 'https://github.com/react-brasil/vagas/issues/4512'
    }
  ];
}
