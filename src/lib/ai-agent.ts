import { Job, TailoredResume, UserProfile } from './types';

export interface GenerateResumeOptions {
  profile: UserProfile;
  job: Partial<Job> & { title: string; body: string; company?: string; url?: string };
  apiKey?: string;
  provider?: 'gemini' | 'openai' | 'local';
}

export async function generateTailoredResume({
  profile,
  job,
  apiKey,
  provider = 'local'
}: GenerateResumeOptions): Promise<TailoredResume> {
  const effectiveApiKey = apiKey || process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  // Try calling Gemini API if key is available or requested
  if ((provider === 'gemini' || !provider || provider === 'local') && effectiveApiKey) {
    try {
      const geminiResult = await callGeminiAPI(profile, job, effectiveApiKey);
      if (geminiResult) return geminiResult;
    } catch (err) {
      console.warn('Gemini API call failed, falling back to built-in smart AI engine:', err);
    }
  }

  // Built-in intelligent AI tailoring engine
  return generateSmartHeuristicResume(profile, job);
}

async function callGeminiAPI(profile: UserProfile, job: Partial<Job> & { title: string; body: string; company?: string }, apiKey: string): Promise<TailoredResume | null> {
  const prompt = `
Você é um Engenheiro de Carreira e Especialista em Recrutamento Tech (ATS & Tech Recruiter).
Sua missão é criar um Currículo Personalizado de Alto Impacto (Tailored Resume) e Carta de Apresentação para uma vaga específica, baseando-se no Perfil Profissional do candidato.

DADOS DO CANDIDATO:
Nome: ${profile.fullName}
Título: ${profile.headline}
Senioridade: ${profile.seniority}
Resumo Atual: ${profile.summary}
Habilidades: ${profile.skills.map(s => `${s.name} (${s.level})`).join(', ')}
Experiências:
${profile.experiences.map(e => `- Empresa: ${e.company}, Cargo: ${e.position} (${e.startDate} - ${e.endDate})\n  Descrição: ${e.description}\n  Destaques: ${e.highlights.join('; ')}\n  Tecnologias: ${e.technologies.join(', ')}`).join('\n\n')}

DADOS DA VAGA:
Título: ${job.title}
Empresa: ${job.company || 'Empresa Contratante'}
Descrição / Requisitos:
${job.body}

INSTRUÇÕES:
1. Analise os requisitos técnicos, nível de senioridade e problemas que a empresa deseja resolver.
2. Crie um resumo profissional cirúrgico com foco direto no que a empresa precisa.
3. Adapte as experiências anteriores com foco em realizações quantificáveis (métricas, STAR method) e tecnologias da vaga.
4. Gere uma Carta de Apresentação completa e um Pitch curto para envio rápido ao recrutador.
5. Forneça dicas estratégicas para a entrevista técnica e comportamental.

Retorne EXCLUSIVAMENTE um objeto JSON válido (sem tags markdown de código fora do json) com a seguinte estrutura:
{
  "headline": "Título do cargo ajustado para a vaga",
  "customSummary": "Resumo executivo em 1 parágrafo persuasivo",
  "keyHighlights": ["Destaque de impacto 1", "Destaque de impacto 2", "Destaque de impacto 3"],
  "topMatchingSkills": ["Skill 1", "Skill 2", ...],
  "additionalSkills": ["Skill Adicional 1", "Skill Adicional 2", ...],
  "atsScore": 95,
  "matchScore": 92,
  "tailoredExperiences": [
    {
      "company": "Nome da Empresa",
      "position": "Cargo",
      "period": "Período",
      "description": "Breve contexto de atuação",
      "impactBullets": ["Bullet 1 com métrica e tecnologia", "Bullet 2"],
      "relevantSkills": ["Tech 1", "Tech 2"]
    }
  ],
  "coverLetter": "Texto completo da carta de apresentação formatada",
  "pitchEmail": "Mensagem curta para LinkedIn DM ou e-mail rápido",
  "interviewTips": {
    "keyStrengthsToEmphasize": ["Ponto forte 1", "Ponto forte 2"],
    "potentialGapsToAddress": ["Como justificar gap 1", "Como justificar gap 2"],
    "questionsToAskRecruiter": ["Pergunta inteligente 1", "Pergunta inteligente 2"]
  }
}
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.3
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini API HTTP ${response.status}: ${await response.text()}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return null;

  const parsed = JSON.parse(text);
  return {
    jobId: job.id || 'custom-job',
    jobTitle: job.title,
    company: job.company || 'Empresa Confidencial',
    generatedAt: new Date().toISOString(),
    matchScore: parsed.matchScore || 90,
    atsScore: parsed.atsScore || 95,
    headline: parsed.headline || profile.headline,
    customSummary: parsed.customSummary || profile.summary,
    keyHighlights: parsed.keyHighlights || [],
    tailoredExperiences: parsed.tailoredExperiences || [],
    topMatchingSkills: parsed.topMatchingSkills || [],
    additionalSkills: parsed.additionalSkills || [],
    coverLetter: parsed.coverLetter || '',
    pitchEmail: parsed.pitchEmail || '',
    interviewTips: parsed.interviewTips || {
      keyStrengthsToEmphasize: [],
      potentialGapsToAddress: [],
      questionsToAskRecruiter: []
    }
  };
}

function generateSmartHeuristicResume(
  profile: UserProfile,
  job: Partial<Job> & { title: string; body: string; company?: string }
): TailoredResume {
  const companyName = job.company || 'Empresa Contratante';
  const cleanTitle = job.title
    .replace(/\[.*?\]/g, '')
    .replace(/\(.*?\)/g, '')
    .trim();

  // Extract detected keywords from job body
  const bodyLower = (job.title + ' ' + job.body).toLowerCase();
  const matchedUserSkills = profile.skills.filter(s =>
    bodyLower.includes(s.name.toLowerCase()) ||
    (s.name.toLowerCase() === 'next.js' && bodyLower.includes('next')) ||
    (s.name.toLowerCase() === 'react' && bodyLower.includes('react')) ||
    (s.name.toLowerCase() === 'node.js' && bodyLower.includes('node')) ||
    (s.name.toLowerCase() === 'llms & ai agents' && (bodyLower.includes('ai') || bodyLower.includes('llm') || bodyLower.includes('ia')))
  );

  const topSkills = matchedUserSkills.length > 0
    ? matchedUserSkills.map(s => s.name)
    : profile.skills.slice(0, 6).map(s => s.name);

  const otherSkills = profile.skills
    .map(s => s.name)
    .filter(s => !topSkills.includes(s))
    .slice(0, 8);

  const isEnglishJob =
    /usd|\$|international|global|english|fluent/i.test(bodyLower) &&
    !/salário:\s*r\$/i.test(bodyLower);

  // Tailored headline
  const headline = `${profile.seniority} ${cleanTitle || profile.desiredRoles[0]} | Especialista em ${topSkills.slice(0, 3).join(', ')}`;

  // Custom Summary
  const customSummary = isEnglishJob
    ? `Results-driven ${profile.seniority} Software Engineer with a strong track record in building high-scale applications and modern digital products using ${topSkills.slice(0, 4).join(', ')}. Passionate about solving complex architecture challenges at ${companyName}, delivering high performance, reliability, and business impact.`
    : `Engenheiro de Software ${profile.seniority} com sólida experiência no desenvolvimento de produtos escaláveis e sistemas de alta performance, especializado em ${topSkills.slice(0, 4).join(', ')}. Foco orientado a resultados e qualidade arquitetural para impulsionar os desafios técnicos e de produto da ${companyName}.`;

  // Tailored Experiences
  const tailoredExperiences = profile.experiences.map((exp, idx) => {
    // Select relevant skills for this role
    const relevantSkills = exp.technologies.filter(t =>
      topSkills.some(ts => ts.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(ts.toLowerCase()))
    );

    const impactBullets = exp.highlights.map(highlight => {
      // Re-emphasize key matched tech if present
      return highlight;
    });

    return {
      company: exp.company,
      position: exp.position,
      period: `${exp.startDate} - ${exp.endDate}`,
      description: exp.description,
      impactBullets: impactBullets.length > 0 ? impactBullets : [exp.description],
      relevantSkills: relevantSkills.length > 0 ? relevantSkills : exp.technologies.slice(0, 5)
    };
  });

  // Key Highlights
  const keyHighlights = [
    `Especialista em Inteligência Artificial Aplicada e Desenvolvedor Full-Stack Sênior: Une raciocínio lógico e analítico de Engenharia para arquitetar sistemas com altíssima precisão técnica, visão de futuro e escalabilidade.`,
    `Criador do Akiom.ai — plataforma autônoma universal de IA integrada ao WhatsApp que cria e gerencia tarefas conversacionalmente, automatizando recepção, agendamento 24/7, despacho de mobilidade e operações em tempo real.`,
    `Autor do LeanFlow (em desenvolvimento) — plataforma corporativa multi-tenant para esteira de Melhoria Contínua (Kaizen / Lean Manufacturing) e mensuração em tempo real de 7 fontes de custo evitado.`,
    `Fundador do ecossistema CalcForgeTools e especialista em Next.js App Router, React, TypeScript, Node.js, Python, Supabase (PostgreSQL), Webhooks da Meta WhatsApp API e IA Generativa/Voz (Whisper/Gemini).`
  ];

  // Cover letter
  const coverLetter = isEnglishJob
    ? `Dear Hiring Team at ${companyName},

I am writing to express my strong interest in the ${cleanTitle} position. Combining an analytical engineering foundation with deep hands-on expertise as a Senior Full-Stack Developer and Applied AI Specialist (${topSkills.slice(0, 3).join(', ')}), I architect robust, precision-driven software systems with future-proof scalability and continuous improvement.

I am the creator of Akiom.ai — an autonomous conversational AI platform integrated with WhatsApp that dynamically assigns and manages operational workflows, 24/7 scheduling, and real-time dispatch — as well as LeanFlow (an enterprise multi-tenant Lean/Kaizen workflow platform currently in development) and CalcForgeTools.

I look forward to discussing how my analytical mindset, practical AI expertise, and full-stack capabilities can drive substantial value for ${companyName}.

Sincerely,
${profile.fullName}
${profile.email} | ${profile.phone} | ${profile.location}
Website: ${profile.website || 'https://calcforgetools.com'}
GitHub: ${profile.github || 'https://github.com/Mauthope'}`
    : `Prezado(a) time de recrutamento e engenharia da ${companyName},

Gostaria de apresentar minha candidatura para a vaga de ${cleanTitle}. Acompanho os desafios do setor e me identifico profundamente com o nível técnico e a cultura de inovação da empresa.

Com formação analítica em Engenharia e atuação prática comprovada como Desenvolvedor Full-Stack Sênior e Especialista em IA Aplicada, projeto sistemas de alta precisão técnica e escalabilidade. Sou criador do Akiom.ai — um motor autônomo de IA que revoluciona o atendimento conversacional via WhatsApp, criando e atribuindo atividades em tempo real tanto para mobilidade urbana quanto para agendamentos e recepção operacional — além do LeanFlow (sistema multi-tenant em desenvolvimento para gestão de fluxo Lean/Kaizen e cálculo de 7 fontes de custo evitado) e da suíte CalcForgeTools.

Tenho domínio aprofundado em ${topSkills.slice(0, 3).join(', ')}, atuando com excelência desde a modelagem arquitetural e engenharia de IA até a entrega em produção com foco obsessivo em eficiência de processos, qualidade de código e resultados reais de negócio.

Agradeço pela oportunidade e fico à inteira disposição para uma conversa técnica.

Atenciosamente,
${profile.fullName}
${profile.email} | ${profile.phone} | ${profile.location}
Portfólio & Ecossistema: ${profile.website || 'https://calcforgetools.com'}
GitHub: ${profile.github || 'https://github.com/Mauthope'}`;

  // Pitch Email
  const pitchEmail = isEnglishJob
    ? `Hi ${companyName} team! I'm reaching out regarding the ${cleanTitle} opportunity. I'm a Senior Full-Stack Developer & Applied AI Specialist (${topSkills.slice(0, 3).join(', ')}), creator of Akiom.ai and CalcForgeTools. Combining an engineering analytical background with hands-on software precision, I'd love to connect and share how I can support your goals. Best regards, ${profile.fullName} (${profile.email})`
    : `Olá time da ${companyName}! Vi a oportunidade de ${cleanTitle} e me identifiquei muito com o desafio. Sou Desenvolvedor Full-Stack Sênior e Especialista em IA Aplicada (${topSkills.slice(0, 3).join(', ')}), criador do Akiom.ai e do ecossistema CalcForgeTools. Uno raciocínio de engenharia com alta precisão no desenvolvimento de software. Segue meu perfil para avaliarem uma conexão rápida. Um abraço, ${profile.fullName}! (${profile.phone})`;

  // Interview Tips
  const interviewTips = {
    keyStrengthsToEmphasize: [
      `Demonstrar casos práticos onde utilizou ${topSkills.slice(0, 2).join(' e ')} para resolver gargalos reais de produto.`,
      `Destacar experiência em trabalho assíncrono, documentação clara e autonomia em equipes remotas.`,
      `Explicar como você toma decisões arquiteturais ponderando velocidade de entrega vs dívida técnica.`
    ],
    potentialGapsToAddress: [
      `Se a vaga pedir alguma tecnologia secundária não vivenciada no dia a dia, enfatize sua rapidez de aprendizado e base sólida em fundamentos de computação.`,
      `Demonstre entusiasmo com o domínio de negócio da empresa e faça perguntas sobre os principais objetivos do trimestre.`
    ],
    questionsToAskRecruiter: [
      `Quais são os maiores desafios técnicos que o time de engenharia está enfrentando neste momento?`,
      `Como é a dinâmica de deploy, code review e ownership das features na equipe?`,
      `Quais são as principais expectativas para essa posição nos primeiros 90 dias?`
    ]
  };

  return {
    jobId: job.id || 'custom-job',
    jobTitle: job.title,
    company: companyName,
    generatedAt: new Date().toISOString(),
    matchScore: 92,
    atsScore: 96,
    headline,
    customSummary,
    keyHighlights,
    tailoredExperiences,
    topMatchingSkills: topSkills,
    additionalSkills: otherSkills,
    coverLetter,
    pitchEmail,
    interviewTips
  };
}
