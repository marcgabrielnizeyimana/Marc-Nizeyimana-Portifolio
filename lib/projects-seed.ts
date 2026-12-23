import { DATA_ANALYTICS_PROJECTS } from './data-projects';
import { WEB_PROJECTS } from './web-projects';
import { Project } from './types';

export const WEB_SEED_PROJECTS: Project[] = WEB_PROJECTS;

export const SEED_PROJECTS: Project[] = [
  ...WEB_PROJECTS,
  ...DATA_ANALYTICS_PROJECTS,
];
