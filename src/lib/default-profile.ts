import { UserProfile } from './types';

export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'mauricio-prestes-grigol-v6',
  fullName: 'Mauricio Prestes Grigol',
  headline: 'Desenvolvedor Full-Stack Sênior & Especialista em IA Aplicada | Arquiteto SaaS, Akiom.ai, LeanFlow & Next.js',
  email: 'mauricioprestesgrigol@gmail.com',
  phone: '+55 (49) 98897-1962',
  location: 'Xaxim, SC - Brasil (Disponível 100% Remoto)',
  website: 'https://calcforgetools.com',
  linkedin: '', // Mantido fora do currículo a pedido do usuário
  github: 'https://github.com/Mauthope',
  summary:
    'Profissional com formação analítica e raciocínio lógico em Engenharia (Bacharelado em Engenharia Bioenergética e Pós-Graduação em Engenharia de Segurança do Trabalho), atuando como Desenvolvedor Full-Stack Sênior e Especialista em Inteligência Artificial Aplicada. Devido à sólida formação lógica e visão técnica estruturada, arquiteta sistemas e softwares com altíssima precisão, escalabilidade e foco em melhoria contínua. Criador do Akiom.ai — uma plataforma autônoma e universal de agentes de IA integrada ao WhatsApp para recepção inteligente, agendamentos 24/7, despacho de mobilidade e orquestração de operações de negócios em tempo real através de conversação. Criador do LeanFlow (sistema corporativo multi-tenant em desenvolvimento para gestão de fluxo de trabalho Lean/Kaizen e cálculo de 7 fontes de custo evitado) e fundador da suíte CalcForgeTools. Domínio profundo em Next.js (App Router), React, TypeScript, Node.js, Python, Supabase (PostgreSQL), Webhooks da Meta WhatsApp Cloud API e IA generativa/voz.',
  seniority: 'Sênior',
  desiredRoles: [
    'Senior Full-Stack Developer & AI Specialist',
    'SaaS Solutions Architect & AI Systems Specialist',
    'Senior Frontend Developer (Next.js / React / TypeScript)',
    'Senior Backend Developer (Node.js / Python / Supabase)',
    'Tech Lead / Especialista em IA & Processos Lean'
  ],
  skills: [
    { name: 'Akiom.ai & Multi-Agent AI', category: 'ai', level: 'Especialista' },
    { name: 'IA Aplicada & Engenharia de Prompts (Gemini / Whisper / OpenAI)', category: 'ai', level: 'Especialista' },
    { name: 'TypeScript', category: 'frontend', level: 'Especialista' },
    { name: 'React', category: 'frontend', level: 'Especialista' },
    { name: 'Next.js', category: 'frontend', level: 'Especialista' },
    { name: 'Tailwind CSS', category: 'frontend', level: 'Especialista' },
    { name: 'Node.js', category: 'backend', level: 'Especialista' },
    { name: 'Python', category: 'backend', level: 'Avançado' },
    { name: 'Supabase', category: 'database', level: 'Especialista' },
    { name: 'PostgreSQL', category: 'database', level: 'Especialista' },
    { name: 'Multi-Tenant Architecture', category: 'backend', level: 'Especialista' },
    { name: 'LeanFlow & Gestão de Custo Evitado (Em Dev)', category: 'tools', level: 'Especialista' },
    { name: 'Lean Manufacturing & Lean Systems', category: 'tools', level: 'Especialista' },
    { name: 'Melhoria Contínua (Kaizen / VSM / 5S)', category: 'tools', level: 'Especialista' },
    { name: 'OEE & Otimização de Processos', category: 'tools', level: 'Especialista' },
    { name: 'Meta WhatsApp Cloud API', category: 'tools', level: 'Especialista' },
    { name: 'Asaas Payment Gateway', category: 'tools', level: 'Especialista' },
    { name: 'REST APIs & Webhooks', category: 'backend', level: 'Especialista' },
    { name: 'Chart.js & Canvas HTML5', category: 'frontend', level: 'Avançado' },
    { name: 'Framer Motion', category: 'frontend', level: 'Avançado' },
    { name: 'Leaflet & Geolocation', category: 'frontend', level: 'Avançado' },
    { name: 'Docker', category: 'devops', level: 'Avançado' },
    { name: 'Git & GitHub Actions', category: 'devops', level: 'Especialista' },
    { name: 'Vercel / Netlify Deploy', category: 'devops', level: 'Especialista' },
    { name: 'SEO & IndexNow Protocol', category: 'tools', level: 'Avançado' }
  ],
  experiences: [
    {
      id: 'exp-akiom',
      company: 'Akiom.ai — Plataforma Universal de IA Autônoma para Recepção & Operações',
      position: 'Creator & Lead AI / SaaS Architect',
      startDate: '2024-01',
      endDate: 'Presente',
      isCurrent: true,
      description:
        'Concepção e arquitetura do Akiom.ai, sistema autônomo com integração total de IA que cria, gerencia e atribui atividades em forma de conversação, atendendo clientes e orquestrando as operações do negócio em tempo real para qualquer segmento que utilize recepção e agendamento.',
      highlights: [
        'Agentes Autônomos de Atendimento e Operação: O sistema funciona de maneira independente, interpretando mensagens de texto e voz com IA (Whisper/Gemini), criando tarefas, alocando recursos e atualizando o status operacional em tempo real.',
        'Módulo de Mobilidade Urbana & Logística: Despacho inteligente com validação geoespacial prévia de endereços no mapa interativo (Leaflet) e transcrição de áudios em tempo real para acessibilidade de passageiros.',
        'Módulo de Agendamentos & Serviços Comerciais: Atendimento 24/7 com compreensão de linguagem natural, prevenção de no-show com lembretes automáticos e split de pagamentos automatizado via Asaas.',
        'Infraestrutura Segura: Construído com Webhooks da Meta WhatsApp Cloud API (HMAC SHA-256) e banco de dados em tempo real no Supabase/PostgreSQL.'
      ],
      technologies: ['Akiom.ai', 'Next.js', 'React', 'TypeScript', 'Node.js', 'Meta WhatsApp API', 'Supabase', 'PostgreSQL', 'Asaas API', 'Leaflet', 'AI Voice Transcription', 'LLMs']
    },
    {
      id: 'exp-leanflow',
      company: 'LeanFlow — Sistema Multi-tenant de Fluxo Lean & Custo Evitado (Em Desenvolvimento)',
      position: 'Creator & Lead Software Engineer',
      startDate: '2024-03',
      endDate: 'Em Dev',
      isCurrent: true,
      description:
        'Desenvolvimento de plataforma corporativa multi-tenant para digitalizar e acelerar a esteira de Melhoria Contínua (Kaizen / Lean Manufacturing), com controle de acesso por papéis (RBAC) e quantificação financeira precisa de retornos operacionais.',
      highlights: [
        'Dashboard de 7 Fontes de Custo Evitado: Medição em tempo real de retorno financeiro (Aumento de Produção, Redução de Refugo, Mão de Obra & Tempo de Ciclo, Paradas OEE Evitadas, Energia/Insumos, Fretes e Logística).',
        'Kanban Adaptativo de 4 Estágios & Padronização: Fluxo visual ágil para triagem de demandas, cronograma de execução com responsáveis, tempos de ciclo e geração de notas de padronização (SOP).',
        'Arquitetura Escalável: Desenvolvido em Next.js App Router, TypeScript, Tailwind CSS e Supabase com isolamento multi-tenant seguro.'
      ],
      technologies: ['LeanFlow (Em Dev)', 'Lean Manufacturing', 'Kaizen', 'OEE', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Git']
    },
    {
      id: 'exp-calcforge',
      company: 'CalcForgeTools — Suíte de Engenharia & Finanças Industriais',
      position: 'Founder & Lead SaaS Architect',
      startDate: '2023-01',
      endDate: 'Presente',
      isCurrent: true,
      description:
        'Concepção, arquitetura e desenvolvimento integral da suíte digital CalcForgeTools, oferecendo dezenas de ferramentas de engenharia industrial, cálculos paramétricos em tempo real e visualizações de dados analíticos.',
      highlights: [
        'Arquitetei o ecossistema completo em Next.js App Router, TypeScript, Tailwind CSS e Supabase, atingindo pontuação máxima de performance e SEO.',
        'Desenvolvi endpoints públicos de Open Datasets (/api/v1/datasets) com constantes tributárias e financeiras com cache de borda (Cache-Control) de altíssima velocidade.',
        'Implementei renderização de gráficos dinâmicos de alta performance em Canvas HTML5 e automação de SEO proativo com o protocolo IndexNow.'
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Chart.js', 'Framer Motion', 'Node.js', 'Git']
    },
    {
      id: 'exp-lean-consultoria',
      company: 'Consultoria de Processos Industriais, Lean & Sistemas Paramétricos',
      position: 'Consultor Lean, Processos & Desenvolvimento de Sistemas',
      startDate: '2021-01',
      endDate: '2023-12',
      isCurrent: false,
      description:
        'Aplicação prática de metodologias Lean Manufacturing, Kaizen, 5S, Mapeamento de Fluxo de Valor (VSM) e desenvolvimento de softwares paramétricos industriais.',
      highlights: [
        'Liderei projetos de Melhoria Contínua e redução de desperdícios em processos produtivos industriais, aumentando a eficiência e o índice de OEE.',
        'Desenvolvi calculadoras de tempo de ciclo de produção, dimensionamento e estimativa de custos operacionais integradas a quadros Kanban digitais.'
      ],
      technologies: ['Lean Manufacturing', 'Melhoria Contínua', 'Kaizen', 'OEE', 'TypeScript', 'React', 'Python', 'Node.js', 'HTML5/Canvas', 'Git']
    }
  ],
  educations: [
    {
      id: 'edu-pos',
      institution: 'Pós-Graduação / Especialização',
      degree: 'Pós-Graduação',
      field: 'Engenharia de Segurança do Trabalho',
      startDate: 'Concluído',
      endDate: 'Especialista'
    },
    {
      id: 'edu-grad',
      institution: 'Ensino Superior',
      degree: 'Bacharelado',
      field: 'Engenharia Bioenergética',
      startDate: 'Concluído',
      endDate: 'Graduado'
    },
    {
      id: 'edu-dev',
      institution: 'Competência Prática Autodidata & Projetos em Produção',
      degree: 'Habilidade Prática Consolidada',
      field: 'Desenvolvimento Full-Stack, Arquitetura SaaS & Engenharia de IA',
      startDate: 'Constante',
      endDate: 'Em Produção'
    }
  ],
  projects: [
    {
      id: 'proj-akiom',
      name: 'Akiom.ai — Plataforma Universal de IA Autônoma',
      description: 'Motor autônomo de agentes de IA para atendimento conversacional, agendamentos 24/7, mobilidade e orquestração de operações via WhatsApp.',
      url: 'https://calcforgetools.com',
      technologies: ['Akiom.ai', 'Next.js', 'Meta WhatsApp API', 'Supabase', 'Asaas API', 'Leaflet', 'AI Voice Transcription', 'LLMs']
    },
    {
      id: 'proj-leanflow',
      name: 'LeanFlow — Sistema Multi-tenant Lean & Custo Evitado (Em Desenvolvimento)',
      description: 'Plataforma multi-tenant de fluxo de trabalho Lean/Kaizen com Kanban adaptativo e dashboard de 7 fontes de custo evitado.',
      technologies: ['LeanFlow (Em Dev)', 'Lean Manufacturing', 'Kaizen', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL']
    },
    {
      id: 'proj-calcforge',
      name: 'CalcForgeTools Suite',
      description: 'Plataforma SaaS de ferramentas de engenharia, finanças industriais e datasets públicos de alta performance.',
      url: 'https://calcforgetools.com',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Chart.js', 'Framer Motion']
    }
  ],
  languages: [
    { language: 'Português', level: 'Nativo' },
    { language: 'Inglês', level: 'Básico (Leitura técnica)' }
  ],
  preferences: {
    minSalary: 12000,
    currency: 'BRL',
    contractTypes: ['PJ', 'CLT', 'Internacional'],
    remoteOnly: true,
    minMatchPercentage: 40
  }
};

export const PROFILE_PRESETS: { [key: string]: Partial<UserProfile> } = {
  fullstack: {
    headline: 'Desenvolvedor Full-Stack Sênior & Especialista em IA Aplicada | Arquiteto SaaS, Akiom.ai, LeanFlow & Next.js',
    desiredRoles: ['Senior Full-Stack Developer & AI Specialist', 'SaaS Solutions Architect', 'Desenvolvedor Full-Stack Sênior'],
    summary: 'Desenvolvedor Full-Stack Sênior e Especialista em IA com sólida visão analítica de Engenharia, criador do Akiom.ai, LeanFlow (em dev) e CalcForgeTools.'
  },
  ai_specialist: {
    headline: 'Especialista em IA Aplicada & Agentes Autônomos | Akiom.ai, Multi-Agent Systems, Whisper & Next.js',
    desiredRoles: ['AI Specialist', 'AI Solutions Architect', 'Full-Stack AI Engineer'],
    summary: 'Especialista em integrar agentes autônomos de IA conversacional (Akiom.ai, Gemini, Whisper) com produtos web, orquestrando fluxos operacionais de ponta a ponta.'
  },
  lean_tech: {
    headline: 'Arquiteto de Soluções SaaS & Especialista em Lean / Melhoria Contínua | LeanFlow, OEE & Next.js',
    desiredRoles: ['Tech Lead de Processos & Desenvolvimento', 'Especialista em Melhoria Contínua & Full-Stack'],
    summary: 'Especialista na fusão de formação analítica em Engenharia, Lean Manufacturing e Kaizen com o desenvolvimento de ferramentas SaaS de alta performance.'
  },
  frontend: {
    headline: 'Desenvolvedor Front-End Sênior & Especialista em UI/UX | Next.js, React, TypeScript, Tailwind CSS',
    desiredRoles: ['Senior Frontend Developer', 'Frontend Tech Lead', 'UI/UX & Design Systems Developer'],
    summary: 'Especialista em Front-end moderno, Next.js 14/15 App Router, React, TypeScript, Tailwind CSS, animações com Framer Motion e gráficos com Chart.js.'
  },
  backend: {
    headline: 'Desenvolvedor Back-End Sênior & Cloud | Node.js, Python, Supabase, PostgreSQL, Webhooks & APIs',
    desiredRoles: ['Senior Backend Developer', 'Cloud Solutions Architect', 'API & Integrations Developer'],
    summary: 'Especialista em microsserviços, Webhooks seguros (Meta WhatsApp, Asaas), bancos relacionais PostgreSQL com Supabase RLS e automação em nuvem.'
  }
};
