export type Language = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ProjectImage {
  id: string;
  url?: string;
  caption: LocalizedText;
  placeholderHint: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  tagline: LocalizedText;
  category: LocalizedText;
  year: string;
  images: ProjectImage[];
  problem: LocalizedText;
  solution: LocalizedText;
  impact: LocalizedText;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  badge?: LocalizedText;
}

export type ArchiveCategory = 'freelance' | 'opensource' | 'backend' | 'foundations';

export interface ArchiveProject {
  id: string;
  name: string;
  description: LocalizedText;
  category: ArchiveCategory;
  stack: string[];
  url: string;
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  company: string;
  type: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  skills: string[];
}

export type SemesterStatus = 'completed' | 'current' | 'upcoming';

export interface UniversitySemester {
  number: number;
  period: string;
  status: SemesterStatus;
  focus: LocalizedText;
  subjects: LocalizedText[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
  skills: string[];
}

export type BookCategory = 'tech' | 'culture';

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  takeaway: LocalizedText;
}

export interface GallerySlide {
  id: string;
  imageUrl?: string;
  tag: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  placeholderHint?: string;
  position?: string;
}

export interface InterestItem {
  id: string;
  title: LocalizedText;
  tag: LocalizedText;
  description: LocalizedText;
  icon: 'sparkles' | 'flame' | 'dumbbell' | 'utensils' | 'server' | 'target' | 'gamepad';
  accent?: boolean;
  wide?: boolean;
}
