export type TabType = "home" | "projects" | "experience" | "contact";

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  caseStudyUrl: string;
  codeUrl: string;
  category: string;
  imageAlt: string;
}

export interface JobAchievement {
  icon: string; // lucide icon name
  text: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  achievements: JobAchievement[];
  skills: string[];
  isCurrent?: boolean;
}

export interface CompetencyItem {
  id: string;
  icon: string; // lucide icon name
  title: string;
  description: string;
}

export interface TechItem {
  name: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
}
