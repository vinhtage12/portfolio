export enum SectionId {
  Projects = 'projects',
  Fin4p = 'fin4p',
  Skills = 'skills',
  Education = 'education',
  Contact = 'contact'
}

export const NAV_SECTIONS = [
  SectionId.Projects,
  SectionId.Fin4p,
  SectionId.Skills,
  SectionId.Contact
] as const;
export const MAIN_ID = 'main';
export const THEME_STORAGE_KEY = 'theme';
