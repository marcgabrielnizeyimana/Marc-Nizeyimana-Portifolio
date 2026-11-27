export type Division = 'web' | 'data';

export type ProjectStatus =
  | 'Editable Sample'
  | 'Portfolio Concept'
  | 'In Development'
  | 'In Progress'
  | 'Completed Case Study'
  | 'Live';

export interface Project {
  id: string;
  title: string;
  division: Division;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  overview: string;
  objective: string;
  methodology: string[];
  keyFeatures: string[];
  technologies: string[];
  thumbnailUrl?: string;
  screenshots: string[];
  projectUrl?: string;
  githubUrl?: string;
  results?: string[];
  visualTheme:
    | 'sig-ops'
    | 'sig-auto'
    | 'portfolio-dev'
    | 'business-web'
    | 'sales-bi'
    | 'healthcare-bi'
    | 'churn-bi'
    | 'finance-bi'
    | 'mozambique-data'
    | 'custom';
  createdAt: string;
  updatedAt: string;
}

export interface ProjectInput {
  title: string;
  division: Division;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  overview: string;
  objective: string;
  methodology: string[];
  keyFeatures: string[];
  technologies: string[];
  thumbnailUrl?: string;
  screenshots?: string[];
  projectUrl?: string;
  githubUrl?: string;
  results?: string[];
  visualTheme?: Project['visualTheme'];
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactInquiry extends ContactFormInput {
  id: string;
  createdAt: string;
  deliveryMode: 'resend' | 'stored_local';
}
