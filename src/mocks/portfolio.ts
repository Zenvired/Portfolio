import portfolioContent from '@/content/portfolio.json';

export const content = portfolioContent;
export const BIRTH_DATE = content.profile.birthDate;

export function getAge(): number {
  const birth = new Date(BIRTH_DATE);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export const skills = content.skills;
export const projects = content.projects;
export const certificates = content.certificates;
export const contacts = content.contacts;
export const highlights = content.highlights;
export const focusTags = content.focusTags;
