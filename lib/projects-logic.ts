import {
  ContactFormInput,
  Division,
  Project,
  ProjectAssetAvailability,
  ProjectInput,
  ProjectStatus,
} from './types';

export const ALLOWED_STATUSES: ProjectStatus[] = [
  'Editable Sample',
  'Portfolio Concept',
  'In Development',
  'In Progress',
  'Completed Case Study',
  'Client Deliverable',
  'Client project · In use',
  'Client project · Live preview',
  'Live',
];

export type ModalTabId =
  | 'report'
  | 'charts'
  | 'presentation'
  | 'readme'
  | 'screens'
  | 'structure'
  | 'built'
  | 'case-study';

export function filterProjects(
  projects: Project[],
  options: {
    division?: Division;
    technology?: string;
    query?: string;
  }
): Project[] {
  const { division, technology, query } = options;
  const normalizedQuery = query?.trim().toLowerCase() ?? '';
  const normalizedTech = technology?.trim().toLowerCase() ?? '';

  return projects.filter((project) => {
    if (division && project.division !== division) {
      return false;
    }

    if (normalizedTech && normalizedTech !== 'all') {
      const matchesTech = project.technologies.some(
        (tech) => tech.toLowerCase() === normalizedTech
      );
      if (!matchesTech) return false;
    }

    if (normalizedQuery) {
      const haystack = [
        project.title,
        project.category,
        project.cardLabel || '',
        project.roleBadge || '',
        project.shortDescription,
        project.overview,
        project.objective,
        project.status,
        ...project.technologies,
        ...(project.skillsDemonstrated ?? []),
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

export function extractUniqueTechnologies(
  projects: Project[],
  division?: Division
): string[] {
  const seen = new Map<string, string>();
  for (const project of projects) {
    if (division && project.division !== division) continue;
    for (const tech of project.technologies) {
      const trimmed = tech.trim();
      if (!trimmed) continue;
      const key = trimmed.toLowerCase();
      if (!seen.has(key)) {
        seen.set(key, trimmed);
      }
    }
  }
  return Array.from(seen.values());
}

export function sanitizeExternalUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  // Allow relative local upload/asset paths
  if (trimmed.startsWith('/')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function parseListInput(raw: string, separator: ',' | '\n'): string[] {
  return raw
    .split(separator)
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export function slugifyProjectId(title: string, timestamp = Date.now()): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return `${base || 'project'}-${timestamp.toString(36)}`;
}

export function findProjectByHash(
  projects: Project[],
  rawHash: string
): Project | null {
  const slug = rawHash.replace(/^#/, '').trim().toLowerCase();
  if (!slug) return null;
  return projects.find((p) => p.id.toLowerCase() === slug) ?? null;
}

export function getAdjacentProject(
  projects: Project[],
  currentProjectId: string,
  direction: 'prev' | 'next'
): Project | null {
  if (projects.length <= 1) return null;
  const idx = projects.findIndex((p) => p.id === currentProjectId);
  if (idx === -1) return projects[0] ?? null;
  const nextIdx =
    direction === 'next'
      ? (idx + 1) % projects.length
      : (idx - 1 + projects.length) % projects.length;
  return projects[nextIdx] ?? null;
}

export function getVisibleModalTabs(
  project: Project,
  availability?: ProjectAssetAvailability,
  project3PublicAccess = false
): ModalTabId[] {
  if (project.division === 'web') {
    const hasCaseStudy = Boolean(project.designSteps?.length || project.builtTable?.length);
    if (!hasCaseStudy) return [];
    const tabs: ModalTabId[] = ['screens', 'structure', 'built'];
    if (availability?.caseStudyPdf) {
      tabs.push('case-study');
    }
    tabs.push('readme');
    return tabs;
  }

  if (project.division !== 'data') return [];

  if (project.isClientDeliverable) {
    if (!project3PublicAccess) {
      return [];
    }
    return ['report', 'charts'];
  }

  const tabs: ModalTabId[] = ['report', 'charts'];
  if (availability?.presentationPdf) {
    tabs.push('presentation');
  }
  tabs.push('readme');
  return tabs;
}

export function validateProjectInput(input: Partial<ProjectInput>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!input.title || input.title.trim().length < 2) {
    errors.title = 'Project title must be at least 2 characters.';
  }

  if (input.division !== 'web' && input.division !== 'data') {
    errors.division = 'Please select either Web Development or Data Analytics.';
  }

  if (!input.category || input.category.trim().length < 2) {
    errors.category = 'Project category is required.';
  }

  if (!input.shortDescription || input.shortDescription.trim().length < 10) {
    errors.shortDescription = 'Short description must be at least 10 characters.';
  }

  if (!input.technologies || input.technologies.length === 0) {
    errors.technologies = 'Add at least one technology or tool.';
  }

  if (input.projectUrl && input.projectUrl.trim() !== '' && !sanitizeExternalUrl(input.projectUrl)) {
    errors.projectUrl = 'Project URL must start with http:// or https://.';
  }

  if (input.githubUrl && input.githubUrl.trim() !== '' && !sanitizeExternalUrl(input.githubUrl)) {
    errors.githubUrl = 'GitHub URL must start with http:// or https://.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactInput(input: Partial<ContactFormInput>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const email = input.email?.trim() ?? '';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.subject || input.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }

  if (!input.message || input.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(input: ContactFormInput, recipient: string): string {
  const subject = encodeURIComponent(input.subject.trim());
  const body = encodeURIComponent(
    `From: ${input.name.trim()} (${input.email.trim()})\n\n${input.message.trim()}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export function getStatusDisplayLabel(project: Project): string {
  if (
    project.status === 'Client project · In use' ||
    project.status === 'Client project · Live preview' ||
    project.status === 'Live' ||
    project.status === 'Completed Case Study' ||
    project.status === 'Client Deliverable'
  ) {
    return project.status;
  }
  if (!project.projectUrl && !project.githubUrl) {
    return `${project.status} · Coming soon`;
  }
  return project.status;
}
