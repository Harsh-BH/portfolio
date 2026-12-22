/** Page order. Drives section numbering, the nav and its active marker. */
export const sections = [
  { id: 'projects', label: 'projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'whitepapers', label: 'White Papers' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About Me' },
] as const

export type SectionId = (typeof sections)[number]['id']
