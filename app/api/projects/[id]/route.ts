import { NextRequest, NextResponse } from 'next/server';
import { sanitizeExternalUrl, validateProjectInput } from '@/lib/projects-logic';
import { readProjectsFromDisk, writeProjectsToDisk } from '@/lib/storage';
import { Project, ProjectInput } from '@/lib/types';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await req.json()) as Partial<ProjectInput>;

    const projects = await readProjectsFromDisk();
    const index = projects.findIndex((p) => p.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }

    const current = projects[index];
    const merged: Partial<ProjectInput> = {
      title: body.title ?? current.title,
      division: body.division ?? current.division,
      category: body.category ?? current.category,
      status: body.status ?? current.status,
      shortDescription: body.shortDescription ?? current.shortDescription,
      overview: body.overview ?? current.overview,
      objective: body.objective ?? current.objective,
      methodology: body.methodology ?? current.methodology,
      keyFeatures: body.keyFeatures ?? current.keyFeatures,
      technologies: body.technologies ?? current.technologies,
      thumbnailUrl: body.thumbnailUrl !== undefined ? body.thumbnailUrl : current.thumbnailUrl,
      screenshots: body.screenshots !== undefined ? body.screenshots : current.screenshots,
      projectUrl: body.projectUrl !== undefined ? body.projectUrl : current.projectUrl,
      githubUrl: body.githubUrl !== undefined ? body.githubUrl : current.githubUrl,
      results: body.results !== undefined ? body.results : current.results,
    };

    const validation = validateProjectInput(merged);
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Validation failed.', errors: validation.errors },
        { status: 400 }
      );
    }

    const updatedProject: Project = {
      ...current,
      title: merged.title!.trim(),
      division: merged.division!,
      category: merged.category!.trim(),
      status: merged.status!,
      shortDescription: merged.shortDescription!.trim(),
      overview: (merged.overview || merged.shortDescription!).trim(),
      objective: (merged.objective || current.objective).trim(),
      methodology: merged.methodology || current.methodology,
      keyFeatures: merged.keyFeatures || current.keyFeatures,
      technologies: merged.technologies!.map((t) => t.trim()).filter(Boolean),
      thumbnailUrl: sanitizeExternalUrl(merged.thumbnailUrl),
      screenshots: (merged.screenshots || [])
        .map((url) => sanitizeExternalUrl(url))
        .filter((u): u is string => Boolean(u)),
      projectUrl: sanitizeExternalUrl(merged.projectUrl),
      githubUrl: sanitizeExternalUrl(merged.githubUrl),
      results: merged.results?.filter((r) => r.trim().length > 0),
      updatedAt: new Date().toISOString(),
    };

    const nextProjects = [...projects];
    nextProjects[index] = updatedProject;
    await writeProjectsToDisk(nextProjects);

    return NextResponse.json({ project: updatedProject, projects: nextProjects });
  } catch (error) {
    console.error('Failed to update project:', error);
    return NextResponse.json({ error: 'Unable to update project.' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const projects = await readProjectsFromDisk();
    const nextProjects = projects.filter((p) => p.id !== id);

    if (nextProjects.length === projects.length) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }

    await writeProjectsToDisk(nextProjects);
    return NextResponse.json({ deletedId: id, projects: nextProjects });
  } catch (error) {
    console.error('Failed to delete project:', error);
    return NextResponse.json({ error: 'Unable to delete project.' }, { status: 500 });
  }
}
