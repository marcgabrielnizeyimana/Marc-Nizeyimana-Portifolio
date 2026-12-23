import fs from 'node:fs';
import path from 'node:path';
import { DATA_ANALYTICS_PROJECTS, PROJECT3_PUBLIC_ACCESS } from './data-projects';
import { buildReadmeAssetMap, preprocessReadmeMarkdown } from './readme-utils';
import { WEB_PROJECTS } from './web-projects';
import { ProjectAssetAvailability, ProjectAssetAvailabilityMap } from './types';

function fileExists(publicRelativePath?: string): boolean {
  if (!publicRelativePath) return false;
  const clean = publicRelativePath.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', clean);
  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

function readSafeText(publicRelativePath?: string): string | undefined {
  if (!fileExists(publicRelativePath) || !publicRelativePath) return undefined;
  const clean = publicRelativePath.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', clean);
  try {
    return fs.readFileSync(fullPath, 'utf-8');
  } catch {
    return undefined;
  }
}

export function getDataProjectAssetAvailability(): ProjectAssetAvailabilityMap {
  const result: ProjectAssetAvailabilityMap = {};

  for (const project of WEB_PROJECTS) {
    const cfg = project.assets;
    if (!cfg) continue;

    const availableScreens: Record<string, boolean> = {};
    for (const screen of cfg.screens ?? []) {
      availableScreens[screen.id] = fileExists(screen.src);
    }

    const availableStructureVisuals: Record<string, boolean> = {};
    for (const visual of cfg.structureVisuals ?? []) {
      availableStructureVisuals[visual.id] = fileExists(visual.src);
    }

    const rawReadme = readSafeText(cfg.readmeHtmlPath);
    const readmeContent =
      rawReadme && cfg.readmeHtmlPath?.toLowerCase().endsWith('.md')
        ? preprocessReadmeMarkdown(rawReadme, buildReadmeAssetMap(project))
        : rawReadme;

    result[project.id] = {
      reportPdf: false,
      reportDocx: false,
      workbookXlsx: false,
      presentationPdf: false,
      readmeHtml: Boolean(rawReadme),
      readmeContent,
      coverImage: false,
      bannerImage: fileExists(cfg.bannerImagePath),
      caseStudyPdf: fileExists(cfg.caseStudyPdfPath),
      availableCharts: {},
      availableScreens,
      availableStructureVisuals,
    };
  }

  for (const project of DATA_ANALYTICS_PROJECTS) {
    const cfg = project.assets;
    if (!cfg) continue;

    const isRestrictedClient = Boolean(project.isClientDeliverable) && !PROJECT3_PUBLIC_ACCESS;
    const availableCharts: Record<string, boolean> = {};

    if (!isRestrictedClient && cfg.charts) {
      for (const chart of cfg.charts) {
        availableCharts[chart.id] = fileExists(chart.src);
      }
    }

    const entry: ProjectAssetAvailability = {
      reportPdf: !isRestrictedClient && fileExists(cfg.reportPdfPath),
      // Never offer Word file of Project 3 for download in either mode
      reportDocx: !project.isClientDeliverable && fileExists(cfg.reportDocxPath),
      workbookXlsx: !project.isClientDeliverable && fileExists(cfg.workbookXlsxPath),
      presentationPdf: !project.isClientDeliverable && fileExists(cfg.presentationPdfPath),
      readmeHtml: !project.isClientDeliverable && fileExists(cfg.readmeHtmlPath),
      readmeContent: !project.isClientDeliverable ? readSafeText(cfg.readmeHtmlPath) : undefined,
      coverImage: fileExists(cfg.coverImagePath),
      availableCharts,
    };

    result[project.id] = entry;
  }

  return result;
}
