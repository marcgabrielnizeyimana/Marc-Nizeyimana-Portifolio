import { NextRequest, NextResponse } from 'next/server';
import {
  sanitizeExternalUrl,
  slugifyProjectId,
  validateProjectInput,
} from '@/lib/projects-logic';
import { SEED_PROJECTS } from '@/lib/projects-seed';
import { readProjectsFromDisk, writeProjectsToDisk } from '@/lib/storage';
import { Project, ProjectInput } from '@/lib/types';

export async function GET() {
  try {
    const projects = await readProjectsFromDisk();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error('Failed to read projects:', error);
    return NextResponse.json(
      { error: 'Failed to load projects from storage.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ProjectInput> & { action?: string };

    if (body.action === 'reset') {
      await writeProjectsToDisk(SEED_PROJECTS);
      return NextResponse.json({ projects: SEED_PROJECTS, reset: true });
    }

    const validation = validateProjectInput(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Validation failed.', errors: validation.errors },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const newProject: Project = {
      id: slugifyProjectId(body.title!.trim()),
      title: body.title!.trim(),
      division: body.division!,
      category: body.category!.trim(),
      status: body.status || 'Portfolio Concept',
      shortDescription: body.shortDescription!.trim(),
      overview: (body.overview || body.shortDescription!).trim(),
      objective:
        (body.objective || '').trim() ||
        'Deliver a clear, structured, and maintainable solution aligned with stakeholder goals.',
      methodology:
        body.methodology && body.methodology.length > 0
          ? body.methodology
          : ['Requirements framing and structured implementation.'],
      keyFeatures:
        body.keyFeatures && body.keyFeatures.length > 0
          ? body.keyFeatures
          : ['Modular structure and clean documentation.'],
      technologies: body.technologies!.map((t) => t.trim()).filter(Boolean),
      thumbnailUrl: sanitizeExternalUrl(body.thumbnailUrl),
      screenshots: (body.screenshots || [])
        .map((url) => sanitizeExternalUrl(url))
        .filter((u): u is string => Boolean(u)),
      projectUrl: sanitizeExternalUrl(body.projectUrl),
      githubUrl: sanitizeExternalUrl(body.githubUrl),
      results: body.results?.filter((r) => r.trim().length > 0),
      visualTheme: body.visualTheme || 'custom',
      createdAt: now,
      updatedAt: now,
    };

    const existing = await readProjectsFromDisk();
    const updated = [newProject, ...existing];
    await writeProjectsToDisk(updated);

    return NextResponse.json({ project: newProject, projects: updated }, { status: 201 });
  } catch (error) {
    console.error('Failed to create project:', error);
    return NextResponse.json(
      { error: 'Unable to save project.' },
      { status: 500 }
    );
  }
}
