import { promises as fs } from 'node:fs';
import path from 'node:path';
import { DATA_ANALYTICS_PROJECTS } from './data-projects';
import { SEED_PROJECTS } from './projects-seed';
import { WEB_PROJECTS } from './web-projects';
import { ContactInquiry, Project } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const LEGACY_REMOVED_WEB_IDS = new Set([
  'web-sig-operational-management',
  'web-sig-care-auto',
  'web-personal-portfolio',
  'web-business-website-concept',
]);

const LEGACY_REMOVED_DATA_IDS = new Set([
  'data-sales-performance-analysis',
  'data-healthcare-data-analysis',
  'data-customer-churn-analysis',
  'data-financial-performance-analysis',
  'data-mozambique-digital-connectivity',
]);

function synchronizeDivision(
  existing: Project[],
  division: 'web' | 'data',
  authoritative: Project[],
  legacyRemovedIds: Set<string>
): { projects: Project[]; changed: boolean } {
  const existingInDivision = existing.filter((p) => p.division === division);
  const expectedIds = authoritative.map((p) => p.id);
  const hasLegacy = existing.some((p) => legacyRemovedIds.has(p.id));
  const exactMatch =
    existingInDivision.length === expectedIds.length &&
    existingInDivision.every((p, idx) => p.id === expectedIds[idx]);

  const otherOnly = existing.filter((p) => p.division !== division);
  const ordered =
    division === 'web'
      ? [...authoritative, ...otherOnly]
      : [...otherOnly, ...authoritative];

  return {
    projects: ordered,
    changed: hasLegacy || !exactMatch,
  };
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readProjectsFromDisk(): Promise<Project[]> {
  try {
    await ensureDataDir();
    const content = await fs.readFile(PROJECTS_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const webSynced = synchronizeDivision(
        parsed as Project[],
        'web',
        WEB_PROJECTS,
        LEGACY_REMOVED_WEB_IDS
      );
      const dataSynced = synchronizeDivision(
        webSynced.projects,
        'data',
        DATA_ANALYTICS_PROJECTS,
        LEGACY_REMOVED_DATA_IDS
      );
      if (webSynced.changed || dataSynced.changed) {
        await writeProjectsToDisk(dataSynced.projects);
      }
      return dataSynced.projects;
    }
    await writeProjectsToDisk(SEED_PROJECTS);
    return SEED_PROJECTS;
  } catch {
    try {
      await writeProjectsToDisk(SEED_PROJECTS);
    } catch {
      // Ignore read-only filesystem edge cases and return seed
    }
    return SEED_PROJECTS;
  }
}

export async function writeProjectsToDisk(projects: Project[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(PROJECTS_FILE, JSON.stringify(projects, null, 2), 'utf-8');
}

export async function saveContactInquiry(inquiry: ContactInquiry): Promise<void> {
  await ensureDataDir();
  let existing: ContactInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as ContactInquiry[];
    }
  } catch {
    existing = [];
  }
  existing.unshift(inquiry);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}
