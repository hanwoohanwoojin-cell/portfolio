export type ProjectCategory = 'ALL' | 'WEB APP' | 'FRONTEND' | 'DESIGN SYSTEM' | 'FULL-STACK';

export type SkillCategory = 'FRONTEND' | 'BACKEND & DB' | 'TOOLS & DEVOPS';

export interface ProfileInfo {
  name: string;
  englishName: string;
  squadNumber: string;
  role: string;
  seasonTag: string;
  availability: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  blog: string;
  headline: string;
  subHeadline: string;
  bio: string;
  avatarUrl?: string;
  tickerItems: string[];
}

export interface SeasonStat {
  label: string;
  value: string;
  unit?: string;
  accent: 'red' | 'blue' | 'navy';
  subtext: string;
}

export interface MatchHighlight {
  id: string;
  round: string;
  date: string;
  category: string;
  title: string;
  metricLabel: string;
  metricValue: string;
  status: 'LIVE' | 'SHIPPED' | 'AWARD';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  season: string;
  role: string;
  summary: string;
  description: string;
  keyMetric: {
    label: string;
    value: string;
  };
  techStack: string[];
  highlights: string[];
  themeAccent: 'red' | 'blue' | 'navy';
  imageUrl?: string;
  demoUrl: string;
  repoUrl: string;
  featured?: boolean;
}

export interface SkillItem {
  rank: number;
  name: string;
  category: SkillCategory;
  level: number; // 0 - 100
  years: string;
  projectsCount: number;
  note: string;
}

export interface CareerEntry {
  id: string;
  season: string;
  organization: string;
  role: string;
  type: 'EXPERIENCE' | 'EDUCATION' | 'AWARD';
  location: string;
  summary: string;
  achievements: string[];
}

export interface ContactPayload {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
}

export interface PortfolioContent {
  profile: ProfileInfo;
  seasonStats: SeasonStat[];
  matchHighlights: MatchHighlight[];
  projects: ProjectItem[];
  skills: SkillItem[];
  careerHistory: CareerEntry[];
  updatedAt: string;
}

export interface AdminUser {
  email: string;
  name: string;
  role: 'ADMIN';
  photoUrl?: string;
  loggedInAt: string;
}
