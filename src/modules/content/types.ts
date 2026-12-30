import type { Locale } from '@i18n/routing';

export type Localized = Record<Locale, string>;

export enum MetricIcon {
  Users = 'users',
  Database = 'database',
  ListChecks = 'list-checks',
  Clock = 'clock',
  Workflow = 'workflow',
  Layers = 'layers'
}

export enum CategoryIcon {
  Code = 'code',
  Database = 'database',
  Palette = 'palette',
  Server = 'server',
  Wrench = 'wrench'
}

export interface ITechnology {
  name: string;
  icon: string | null;
}

export interface IProfile {
  name: string;
  role: string;
  tagline: string;
  aboutTitle: string;
  aboutBody: string;
  aboutTags: string[];
  roleIntro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  cvPath: string | null;
  avatarPath: string;
  ogImagePath: string;
  iconPath: string;
  educationBackgroundPath: string | null;
}

export interface IMetric {
  icon: MetricIcon;
  value: string;
  label: Localized;
}

export interface IExperience {
  id: string;
  companyName: string;
  companyTagline: string;
  startedAt: string;
  endedAt: string | null;
  techTags: ITechnology[];
  metrics: IMetric[];
  images: string[];
  title: string;
  subtitle: string;
  problem: string;
  solution: string[];
  result: string;
}

export interface ISkill extends ITechnology {
  level: number;
  context: Localized;
}

export interface ISkillCategory {
  id: string;
  icon: CategoryIcon;
  title: string;
  description: string;
  skills: ISkill[];
}

export interface IEducation {
  id: string;
  institution: string;
  degree: string;
  startYear: number;
  endYear: number;
  logoPath: string | null;
}
