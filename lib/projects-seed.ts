import { DATA_ANALYTICS_PROJECTS } from './data-projects';
import { Project } from './types';

export const WEB_SEED_PROJECTS: Project[] = [
  // ================= WEB DEVELOPMENT DIVISION =================
  {
    id: 'web-sig-operational-management',
    title: 'SIG — Integrated Operational Management',
    division: 'web',
    category: 'Corporate Web Platform',
    status: 'Editable Sample',
    shortDescription:
      'A corporate website concept for a Mozambican company providing operational management, procurement, logistics, property management, and automotive management services.',
    overview:
      'Editable sample project showcasing a multi-service corporate digital presence tailored for an integrated operational management firm in Mozambique. Designed to communicate service breadth clearly across procurement, logistics, property administration, and fleet oversight.',
    objective:
      'Present complex multi-sector B2B operational services through a structured information architecture that guides prospective enterprise clients to relevant service divisions and inquiry channels.',
    methodology: [
      'Mapped core business lines into distinct service pillars: Operational Management, Procurement & Logistics, Property Management, and Automotive Management.',
      'Structured page templates for WordPress CMS maintainability so non-technical staff can update service descriptions.',
      'Designed responsive navigation and mobile-ready service overview cards using clean semantic HTML, CSS, and JavaScript.',
    ],
    keyFeatures: [
      'Service pillar directory covering logistics, procurement, property, and fleet management',
      'Structured WordPress-ready content layout for editable corporate updates',
      'Responsive multi-device navigation and inquiry callout sections',
      'Bilingual-ready layout structure for corporate audiences',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
    screenshots: [],
    visualTheme: 'sig-ops',
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-01-15T10:00:00.000Z',
  },
  {
    id: 'web-sig-care-auto',
    title: 'SIG Care Auto',
    division: 'web',
    category: 'Automotive Service Web App',
    status: 'Editable Sample',
    shortDescription:
      'A professional automotive management service website focused on vehicle management, procurement of spare parts, workshop coordination, and vehicle maintenance follow-up.',
    overview:
      'Editable sample web project built around specialized automotive care and fleet support workflows—helping organizations and vehicle owners understand spare-parts sourcing, scheduled servicing, and workshop coordination.',
    objective:
      'Provide a clear, trustworthy service portal highlighting end-to-end vehicle lifecycle support from parts procurement to preventive maintenance follow-up.',
    methodology: [
      'Defined user flows for fleet coordinators and individual vehicle owners seeking maintenance scheduling or spare-part sourcing.',
      'Built modular service sections highlighting preventive maintenance tracking, workshop coordination, and parts procurement.',
      'Implemented interactive front-end interactions and responsive layout patterns in vanilla HTML, CSS, and JavaScript.',
    ],
    keyFeatures: [
      'Dedicated service workflows for spare-parts procurement and workshop coordination',
      'Maintenance follow-up schedule presentation and service request structure',
      'Clean responsive layout optimized for desktop and mobile browsers',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    screenshots: [],
    visualTheme: 'sig-auto',
    createdAt: '2026-02-01T10:00:00.000Z',
    updatedAt: '2026-02-01T10:00:00.000Z',
  },
  {
    id: 'web-personal-portfolio',
    title: 'Personal Portfolio Website',
    division: 'web',
    category: 'Interactive Dual-Discipline Portfolio',
    status: 'Editable Sample',
    shortDescription:
      'A personal portfolio website designed to showcase web development projects, technical skills, and professional experience.',
    overview:
      'Editable sample entry representing a modern React and TypeScript portfolio architecture with strict type safety, reusable UI modules, and clear separation between technical disciplines.',
    objective:
      'Create a recruiter- and client-ready digital hub that demonstrates frontend engineering craft, responsive layout discipline, and structured project storytelling.',
    methodology: [
      'Architected reusable TypeScript data schemas and modular UI components for project cards, filters, and detail views.',
      'Applied responsive grid systems and accessible keyboard-navigable dialogs.',
      'Built clean visual hierarchy balancing interactive presentation with readable technical documentation.',
    ],
    keyFeatures: [
      'Typed project catalog with division separation and filtering',
      'Interactive project exploration modal with full methodology breakdown',
      'Responsive component library with accessible focus management',
    ],
    technologies: ['React', 'TypeScript', 'CSS'],
    screenshots: [],
    visualTheme: 'portfolio-dev',
    createdAt: '2026-02-15T10:00:00.000Z',
    updatedAt: '2026-02-15T10:00:00.000Z',
  },
  {
    id: 'web-business-website-concept',
    title: 'Business Website Concept',
    division: 'web',
    category: 'Small Business & Lead Generation',
    status: 'Editable Sample',
    shortDescription:
      'A responsive website concept created for a small business, focused on professional presentation, user experience, and lead generation.',
    overview:
      'Editable sample template designed for growing small businesses seeking a credible online presence that converts visitors into qualified inquiries without unnecessary complexity.',
    objective:
      'Establish clear value-proposition communication, fast mobile readability, and friction-free contact pathways for local and regional service businesses.',
    methodology: [
      'Structured above-the-fold messaging around customer needs, core service offerings, and direct contact calls to action.',
      'Implemented mobile-first CSS layout grids and lightweight JavaScript interactions.',
      'Focused on accessible typography, contrast, and semantic HTML landmarks.',
    ],
    keyFeatures: [
      'Clear value-proposition hero and structured service overview',
      'Lead-capture contact section with accessible form controls',
      'Lightweight, fast-loading HTML, CSS, and JavaScript implementation',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    screenshots: [],
    visualTheme: 'business-web',
    createdAt: '2026-03-01T10:00:00.000Z',
    updatedAt: '2026-03-01T10:00:00.000Z',
  },
];

export const SEED_PROJECTS: Project[] = [
  ...WEB_SEED_PROJECTS,
  ...DATA_ANALYTICS_PROJECTS,
];
