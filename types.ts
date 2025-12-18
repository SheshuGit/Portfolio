
export interface Project {
  id: string;
  title: string;
  problem: string;
  solution: string;
  deepDive: {
    architecture: string;
    model: string;
    metrics: string;
  };
  tags: string[];
  links: {
    github: string;
    demo?: string;
    paper?: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  link: string;
}
