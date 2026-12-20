export type Division = 'web' | 'data';

export type ProjectStatus =
  | 'Editable Sample'
  | 'Portfolio Concept'
  | 'In Development'
  | 'In Progress'
  | 'Completed Case Study'
  | 'Client Deliverable'
  | 'Live';

export interface MiniPanelStat {
  value: string;
  label: string;
  accent?: boolean;
}

export interface KeyResultStat {
  value: string;
  label: string;
  accent?: boolean;
}

export interface ProjectChartItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export interface ProjectAssetsConfig {
  folder: string;
  reportPdfPath?: string;
  reportDocxPath?: string;
  workbookXlsxPath?: string;
  presentationPdfPath?: string;
  readmeHtmlPath?: string;
  coverImagePath?: string;
  charts?: ProjectChartItem[];
}

export interface ProjectAssetAvailability {
  reportPdf: boolean;
  reportDocx: boolean;
  workbookXlsx: boolean;
  presentationPdf: boolean;
  readmeHtml: boolean;
  readmeContent?: string;
  coverImage: boolean;
  availableCharts: Record<string, boolean>;
}

export type ProjectAssetAvailabilityMap = Record<string, ProjectAssetAvailability>;

export interface Project {
  id: string;
  title: string;
  division: Division;
  category: string;
  cardLabel?: string;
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
  roleBadge?: string;
  datasetNotice?: string;
  miniPanelLabel?: string;
  miniPanelStats?: MiniPanelStat[];
  miniPanelFooter?: string;
  keyResultStats?: KeyResultStat[];
  limitationNote?: string;
  skillsDemonstrated?: string[];
  reportSummary?: string;
  workbookSummary?: string;
  presentationSummary?: string;
  whyItBelongs?: string;
  designDecisions?: string[];
  confidentialityNote?: string;
  isClientDeliverable?: boolean;
  assets?: ProjectAssetsConfig;
  visualTheme:
    | 'sig-ops'
    | 'sig-auto'
    | 'portfolio-dev'
    | 'business-web'
    | 'data-cleaning'
    | 'mozambique-data'
    | 'market-study'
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
