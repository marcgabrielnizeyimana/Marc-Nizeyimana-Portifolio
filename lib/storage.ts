import { promises as fs } from 'node:fs';
import path from 'node:path';
import { SEED_PROJECTS } from './projects-seed';
import { ContactInquiry, Project } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readProjectsFromDisk(): Promise<Project[]> {
  try {
    await ensureDataDir();
    const content = await fs.readFile(PROJECTS_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Project[];
    }
    await writeProjectsToDisk(SEED_PROJECTS);
    return SEED_PROJECTS;
  } catch (error: unknown) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') {
      try {
        await writeProjectsToDisk(SEED_PROJECTS);
      } catch {
        // Ignore read-only filesystem edge cases and return seed
      }
      return SEED_PROJECTS;
    }
    throw error;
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
