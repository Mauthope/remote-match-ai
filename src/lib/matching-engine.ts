import { Job, UserProfile } from './types';

const SYNONYMS: { [key: string]: string[] } = {
  'react': ['react', 'react.js', 'reactjs'],
  'next.js': ['next', 'next.js', 'nextjs'],
  'vue.js': ['vue', 'vue.js', 'vuejs'],
  'typescript': ['typescript', 'ts'],
  'javascript': ['javascript', 'js', 'es6'],
  'node.js': ['node', 'node.js', 'nodejs'],
  'python': ['python', 'py'],
  'postgresql': ['postgresql', 'postgres', 'psql'],
  'mongodb': ['mongodb', 'mongo'],
  'tailwind css': ['tailwind', 'tailwindcss', 'tailwind css'],
  'docker': ['docker', 'containers', 'containerização'],
  'kubernetes': ['kubernetes', 'k8s'],
  'aws': ['aws', 'amazon web services', 's3', 'lambda', 'ec2'],
  'gcp': ['gcp', 'google cloud'],
  'llms & ai agents': ['llm', 'llms', 'ai', 'ia', 'ia generativa', 'genai', 'agentes', 'agents', 'rag', 'langchain', 'openai', 'gemini'],
  'rest apis': ['rest', 'restful', 'api', 'apis', 'http'],
  'graphql': ['graphql', 'apollo'],
  'ci/cd': ['ci/cd', 'ci', 'cd', 'github actions', 'gitlab ci', 'pipeline'],
  'tdd & jest / vitest': ['tdd', 'jest', 'vitest', 'testes', 'testes automatizados', 'unit tests'],
  'microservices': ['microservices', 'microsserviços', 'distributed systems'],
  'akiom.ai & multi-agent ai': ['akiom', 'akiom.ai', 'multi-agent', 'agentes', 'agents', 'whatsapp', 'whisper', 'voice', 'audio', 'ia autônoma', 'conversational ai'],
  'ia aplicada & engenharia de prompts (gemini / whisper / openai)': ['ia', 'ai', 'llm', 'llms', 'genai', 'ia generativa', 'prompt engineering', 'openai', 'gemini', 'whisper', 'rag', 'agentes'],
  'leanflow & gestão de custo evitado': ['leanflow', 'custo evitado', 'avoided cost', 'fluxo lean', 'kaizen flow', 'multi-tenant'],
  'lean manufacturing & lean systems': ['lean', 'lean manufacturing', 'lean software', 'kanban', '5s', 'melhoria contínua', 'continuous improvement'],
  'melhoria contínua (kaizen / vsm / 5s)': ['kaizen', 'vsm', 'fluxo de valor', '5s', 'melhoria contínua', 'process improvement', 'continuous improvement'],
  'oee & otimização de processos': ['oee', 'process optimization', 'otimização de processos', 'produtividade', 'eficiência']
};

function normalizeText(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function skillMatches(userSkillName: string, targetTech: string): boolean {
  const normUser = normalizeText(userSkillName);
  const normTarget = normalizeText(targetTech);

  if (normUser === normTarget || normUser.includes(normTarget) || normTarget.includes(normUser)) {
    return true;
  }

  for (const [key, syns] of Object.entries(SYNONYMS)) {
    const keyMatchesUser = normUser === key || syns.includes(normUser);
    const keyMatchesTarget = normTarget === key || syns.some(s => normTarget.includes(s) || s.includes(normTarget));
    if (keyMatchesUser && keyMatchesTarget) {
      return true;
    }
  }

  return false;
}

export function calculateJobMatch(job: Job, profile: UserProfile): {
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  matchReason: string;
} {
  const userSkillNames = profile.skills.map(s => s.name);
  const jobTechs = job.techStack.length > 0 ? job.techStack : extractTechsFromText(job.title + ' ' + job.body);

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  jobTechs.forEach(tech => {
    const isMatched = userSkillNames.some(uSkill => skillMatches(uSkill, tech));
    if (isMatched) {
      if (!matchedSkills.includes(tech)) matchedSkills.push(tech);
    } else {
      if (!missingSkills.includes(tech)) missingSkills.push(tech);
    }
  });

  // Calculate Tech Match (60% weight)
  let techScore = 100;
  if (jobTechs.length > 0) {
    techScore = Math.min(100, Math.round((matchedSkills.length / jobTechs.length) * 100));
  } else {
    // If no specific tech identified, check keywords in title/body against user skills
    const matches = userSkillNames.filter(s =>
      new RegExp(`\\b${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(job.body + ' ' + job.title)
    );
    techScore = matches.length > 0 ? Math.min(100, matches.length * 20) : 60;
    matchedSkills.push(...matches.slice(0, 5));
  }

  // Calculate Seniority Match (20% weight)
  let seniorityScore = 75;
  const normUserSen = normalizeText(profile.seniority);
  const normJobSen = normalizeText(job.seniority);

  if (normUserSen === normJobSen) {
    seniorityScore = 100;
  } else if (normUserSen === 'senior' || normUserSen === 'especialista' || normUserSen === 'tech lead') {
    // Senior can do Pleno or Senior or Lead
    if (normJobSen === 'pleno' || normJobSen === 'senior' || normJobSen === 'especialista') {
      seniorityScore = 95;
    } else {
      seniorityScore = 60;
    }
  } else if (normUserSen === 'pleno') {
    if (normJobSen === 'pleno') seniorityScore = 100;
    else if (normJobSen === 'junior') seniorityScore = 80;
    else if (normJobSen === 'senior') seniorityScore = 65;
  }

  // Calculate Role / Headline Match (20% weight)
  let roleScore = 60;
  const combinedJobTitle = normalizeText(job.title + ' ' + job.category);
  const matchedRole = profile.desiredRoles.some(role => {
    const normRole = normalizeText(role);
    return combinedJobTitle.includes(normRole) ||
      normRole.split(' ').some(word => word.length > 3 && combinedJobTitle.includes(word));
  });

  if (matchedRole) {
    roleScore = 100;
  } else if (normalizeText(profile.headline).split(' ').some(w => w.length > 3 && combinedJobTitle.includes(w))) {
    roleScore = 85;
  }

  // Final weighted match score (0 - 100)
  const finalScore = Math.min(
    100,
    Math.max(10, Math.round(techScore * 0.6 + seniorityScore * 0.2 + roleScore * 0.2))
  );

  // Generate human-friendly match reason
  let matchReason = '';
  if (finalScore >= 85) {
    matchReason = `Excelente correspondência! Você domina as principais tecnologias (${matchedSkills.slice(0, 3).join(', ')}) e tem senioridade alinhada.`;
  } else if (finalScore >= 65) {
    matchReason = `Boa afinidade. Você atende à stack principal (${matchedSkills.slice(0, 3).join(', ')}).`;
  } else if (finalScore >= 45) {
    matchReason = `Compatibilidade moderada. Requisitos atendidos em parte (${matchedSkills.join(', ') || 'geral'}).`;
  } else {
    matchReason = `Baixa correspondência técnica para o seu perfil atual.`;
  }

  return {
    matchScore: finalScore,
    matchedSkills,
    missingSkills,
    matchReason
  };
}

function extractTechsFromText(text: string): string[] {
  const list = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS', 'Tailwind', 'GraphQL', 'Java', 'Vue', 'Go'];
  return list.filter(t => new RegExp(`\\b${t}\\b`, 'i').test(text));
}

export function rankJobsForProfile(jobs: Job[], profile: UserProfile): Job[] {
  return jobs
    .map(job => {
      const match = calculateJobMatch(job, profile);
      return {
        ...job,
        matchScore: match.matchScore,
        matchedSkills: match.matchedSkills,
        missingSkills: match.missingSkills,
        matchReason: match.matchReason
      };
    })
    .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
}
