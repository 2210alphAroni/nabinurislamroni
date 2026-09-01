export type ViewTab = 'overview' | 'about' | 'skills' | 'experience' | 'projects' | 'resume' | 'contact';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  stack: string[];
  category: 'Full-Stack' | 'Frontend' | 'Backend' | 'Mobile/Desktop' | 'E-Commerce' | 'Utility';
  status: 'Private' | 'Live' | 'Open Source';
  codeUrl?: string;
  liveUrl?: string;
  featured: boolean;
  imageBg: string;
  imageUrl?: string;
  keyFeatures: string[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  color: string;
  skills: {
    name: string;
    level: number; // percentage e.g. 92
    experience: string;
    tag: 'Best' | 'Proficient' | 'Familiar';
    icon?: string;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Job' | 'Internship';
  points: string[];
  techStack: string[];
}

export interface Education {
  id: string;
  institute: string;
  program: string;
  major: string;
  result: string;
  year: string;
  location?: string;
  highlights?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  details: string;
  badgeType: 'Gold' | 'Cyan' | 'Purple' | 'Green';
}

export interface Reference {
  name: string;
  designation: string;
  company?: string;
  email: string;
  phone?: string;
}

export interface ComputerOperationSkill {
  category: string;
  description: string;
}
