export type SeniorityLevel = 'Estágio' | 'Júnior' | 'Pleno' | 'Sênior' | 'Especialista' | 'Tech Lead' | 'Qualquer';

export type ContractType = 'PJ' | 'CLT' | 'Freelance' | 'Internacional' | 'Indefinido';

export type Currency = 'BRL' | 'USD' | 'EUR';

export interface RepositorySource {
  id: string;
  name: string;
  repo: string;
  category: 'frontend' | 'backend' | 'mobile' | 'fullstack' | 'qa' | 'ux' | 'geral' | 'devops';
  label: string;
  url: string;
  badgeColor: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  repository: string;
  repositoryName: string;
  category: string;
  issueNumber: number;
  url: string;
  createdAt: string;
  updatedAt: string;
  body: string;
  labels: string[];
  seniority: SeniorityLevel;
  contractType: ContractType;
  salaryText?: string;
  salaryMin?: number;
  salaryMax?: number;
  currency?: Currency;
  isRemote: boolean;
  location?: string;
  techStack: string[];
  applyUrl?: string;
  applyEmail?: string;
  matchScore?: number;
  matchedSkills?: string[];
  missingSkills?: string[];
  matchReason?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string; // 'Presente' or 'MM/YYYY'
  isCurrent: boolean;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  technologies: string[];
}

export interface UserSkill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'ai' | 'tools' | 'soft-skills';
  level: 'Básico' | 'Intermediário' | 'Avançado' | 'Especialista';
}

export interface UserProfile {
  id: string;
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  summary: string;
  seniority: SeniorityLevel;
  desiredRoles: string[];
  skills: UserSkill[];
  experiences: WorkExperience[];
  educations: Education[];
  projects: Project[];
  languages: { language: string; level: string }[];
  preferences: {
    minSalary?: number;
    currency: Currency;
    contractTypes: ContractType[];
    remoteOnly: boolean;
    minMatchPercentage: number;
  };
}

export interface TailoredResume {
  jobId: string;
  jobTitle: string;
  company: string;
  generatedAt: string;
  matchScore: number;
  atsScore: number;
  headline: string;
  customSummary: string;
  keyHighlights: string[];
  tailoredExperiences: {
    company: string;
    position: string;
    period: string;
    description: string;
    impactBullets: string[];
    relevantSkills: string[];
  }[];
  topMatchingSkills: string[];
  additionalSkills: string[];
  coverLetter: string;
  pitchEmail: string;
  interviewTips: {
    keyStrengthsToEmphasize: string[];
    potentialGapsToAddress: string[];
    questionsToAskRecruiter: string[];
  };
}

export interface ApplicationRecord {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  jobUrl: string;
  source: string;
  appliedAt: string;
  status: 'Gerado' | 'Candidatado' | 'Em Análise' | 'Entrevista' | 'Oferta' | 'Rejeitado';
  notes?: string;
  tailoredResume: TailoredResume;
}

export interface JobFilterState {
  searchQuery: string;
  selectedTechs: string[];
  seniority: string;
  contractType: string;
  category: string;
  sourceRepo: string;
  minMatchScore: number;
  onlyMatching: boolean;
  currency: string;
  sortBy: 'match' | 'recent' | 'salary';
}
