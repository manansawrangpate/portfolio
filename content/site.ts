// Single source of truth for personal details and links used across the site.

export const SITE = {
  name: 'Manan Sawrangpate',
  headline: 'Robotics engineer working where firmware meets hardware.',
  intro:
    'Engineering Science (Robotics) student at the University of Toronto. I write embedded firmware, build test rigs and tune control systems for real machines, most recently factory machine monitoring at Durabuilt and motor-controller validation at Hedgehog Technologies. Next up: failure analysis on Tesla’s Electrical Test & Automation team.',
  // Shown as a pill above the headline. Set to null to hide.
  next: { label: 'Incoming', detail: 'Failure Analysis Intern at Tesla · Jan 2027' } as null | { label: string; detail: string },
  focus: ['Hardware validation', 'Failure analysis', 'Embedded firmware', 'Controls', 'Industrial automation'],
  location: 'Edmonton, AB',
  // TODO(Manan): the hero used the U of T address and the contact section used
  // Gmail. Pick one primary address so recruiters see a single email.
  schoolEmail: 'manan.sawrangpate@mail.utoronto.ca',
  personalEmail: 'manansawrangpate1@gmail.com',
  github: 'https://github.com/manansawrangpate',
  linkedin: 'https://www.linkedin.com/in/manansawrangpate/',
  youtube: 'https://www.youtube.com/@manansawrangpate',
  musicYoutube: 'https://www.youtube.com/@sawrangpatesounds',
  resumePdf: 'Manan_Sawrangpate_Resume.pdf',
  portfolioPdf: 'Manan_Sawrangpate_Portfolio.pdf',
} as const;

/** Prefix a file in /public with the GitHub Pages base path. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export function asset(path: string): string {
  return path.startsWith('http') ? path : `${BASE}/${path}`;
}
