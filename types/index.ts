export interface NavLink {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; level: number }[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  features: string[];
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
  caseStudy?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  employmentType: string;
  location: string;
  locationType: string;
  startDate: string;
  endDate: string;
  duration?: string;
  description: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
  details: string;
}

export interface Certification {
  title: string;
  issuer: string;
  category: string;
}

export interface ResearchInterest {
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  tags: string[];
}
