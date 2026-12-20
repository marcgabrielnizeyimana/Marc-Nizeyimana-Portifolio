import { promises as fs } from 'node:fs';
import path from 'node:path';
import { DATA_ANALYTICS_PROJECTS } from './data-projects';
import { SEED_PROJECTS } from './projects-seed';
import { ContactInquiry, Project } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const LEGACY_REMOVED_DATA_IDS = new Set([
  'data-sales-performance-analysis',
  'data-healthcare-data-analysis',
  'data-customer-churn-analysis',
  'data-financial-performance-analysis',
  'data-mozambique-digital-connectivity',
]);

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function synchronizeDataAnalyticsDivision(existing: Project[]): {
  projects: Project[];
  changed: boolean;
} {
  const existingData = existing.filter((p) => p.division === 'data');
  const expectedIds = DATA_ANALYTICS_PROJECTS.map((p) => p.id);
  const hasLegacy = existing.some((p) => LEGACY_REMOVED_DATA_IDS.has(p.id));
  const exactMatch =
    existingData.length === expectedIds.length &&
    existingData.every((p, idx) => p.id === expectedIds[idx]);

  if (!hasLegacy && exactMatch) {
    // Always overlay authoritative DATA_ANALYTICS_PROJECTS copy/stats so prompt edits apply cleanly
    const webOnly = existing.filter((p) => p.division !== 'data');
    return {
      projects: [...webOnly, ...DATA_ANALYTICS_PROJECTS],
      changed: false,
    };
  }

  const webOnly = existing.filter((p) => p.division !== 'data');
  return {
    projects: [...webOnly, ...DATA_ANALYTICS_PROJECTS],
    changed: true,
  };
}

export async function readProjectsFromDisk(): Promise<Project[]> {
  try {
    await ensureDataDir();
    const content = await fs.readFile(PROJECTS_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const synced = synchronizeDataAnalyticsDivision(parsed as Project[]);
      if (synced.changed) {
        await writeProjectsToDisk(synced.projects);
      }
      return synced.projects;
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
