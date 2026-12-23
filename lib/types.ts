export type Division = 'web' | 'data';

export type ProjectStatus =
  | 'Editable Sample'
  | 'Portfolio Concept'
  | 'In Development'
  | 'In Progress'
  | 'Completed Case Study'
  | 'Client Deliverable'
  | 'Client project · In use'
  | 'Client project · Live preview'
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

export interface DesignStepItem {
  title: string;
  body: string;
}

export interface BuiltTableRow {
  area: string;
  details: string;
}

export interface WebScreenItem {
  id: string;
  filename: string;
  group: string;
  caption: string;
  src: string;
  alt: string;
}

export interface StructureVisualItem {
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
  bannerImagePath?: string;
  caseStudyPdfPath?: string;
  charts?: ProjectChartItem[];
  screens?: WebScreenItem[];
  structureVisuals?: StructureVisualItem[];
}

export interface ProjectAssetAvailability {
  reportPdf: boolean;
  reportDocx: boolean;
  workbookXlsx: boolean;
  presentationPdf: boolean;
  readmeHtml: boolean;
  readmeContent?: string;
  coverImage: boolean;
  bannerImage?: boolean;
  caseStudyPdf?: boolean;
  availableCharts: Record<string, boolean>;
  availableScreens?: Record<string, boolean>;
  availableStructureVisuals?: Record<string, boolean>;
}

export type ProjectAssetAvailabilityMap = Record<string, ProjectAssetAvailability>;

export interface Project {
  id: string;
  title: string;
  division: Division;
  category: string;
  cardLabel?: string;
  cardHeaderLeft?: string;
  cardHeaderRight?: string;
  cardMiniTiles?: string[];
  status: ProjectStatus;
  shortDescription: string;
  overview: string;
  objective: string;
  methodology: string[];
  designSteps?: DesignStepItem[];
  builtTable?: BuiltTableRow[];
  keyFeatures: string[];
  technologies: string[];
  thumbnailUrl?: string;
  screenshots: string[];
  projectUrl?: string;
  liveButtonLabel?: string;
  liveNote?: string;
  githubUrl?: string;
  readmeUrl?: string;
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
    | 'midnight-annies'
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
