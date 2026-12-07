export type AccentColor = 'lime' | 'pink' | 'purple';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  displayValue: string;
}

export interface ProfileData {
  name: string;
  brand: string;
  title: string;
  heroLabel: string;
  heroHeadingLines: [string, string, string];
  heroAccentTitle: string;
  heroPositioning: string;
  heroDescription: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  keywords: string[];
  resumeUrl: string;
  portraitUrl: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  codeSnippet: {
    name: string;
    role: string;
    backend: string;
    ai: string;
    focus: string;
  };
  education: {
    degree: string;
    institution: string;
    period: string;
    cgpa: string;
  };
  socials: SocialLink[];
}

export type SkillCategoryId =
  | 'all'
  | 'agentic-ai'
  | 'programming'
  | 'backend'
  | 'ai-ml'
  | 'databases'
  | 'cloud-devops'
  | 'frontend'
  | 'core-cs';

export interface SkillItem {
  name: string;
  levelNote?: string;
  iconKey: string;
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  shortLabel: string;
  accent: AccentColor;
  items: SkillItem[];
}

export interface ArchitectureNode {
  label: string;
  sublabel?: string;
  tone?: 'dark' | 'lime' | 'pink' | 'purple' | 'white';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  accent: AccentColor;
  liveDemoUrl?: string;
  githubUrl?: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
}

export interface ExperienceItem {
  id: string;
  number: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  isCurrent?: boolean;
  responsibilities: string[];
  tags: string[];
  accent: AccentColor;
}

export interface CertificationItem {
  id: string;
  number: string;
  title: string;
  issuer: string;
  category: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
