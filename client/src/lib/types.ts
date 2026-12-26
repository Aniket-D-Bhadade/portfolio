export interface Project {
  slug: string; title: string; summary: string; problem: string; role: string; approach: string
  stack: string[]; evidence: string; challenges: string; status: string; repo: string; demo: string
}
export interface Content {
  profile: { name: string; role: string; headline: string; tagline: string; heroImage: string; github: string; linkedin: string; email: string; resume: string }
  about: { intro: string; bio: string; cares: string; learning: string; approach: string }
  profile_facts: { label: string; value: string }[]
  skills: { group: string; items: string[]; evidence: string }[]
  projects: Project[]
  journey: { when: string; title: string; detail: string }[]
  contact: { closing: string; note: string }
}
export const CHAPTERS = [
  { id: 'cover', title: 'Cover' },
  { id: 'about', title: 'About' },
  { id: 'profile', title: 'Profile' },
  { id: 'skills', title: 'Skills' },
  { id: 'projects', title: 'Projects' },
  { id: 'journey', title: 'Journey' },
  { id: 'contact', title: 'Contact' },
] as const
