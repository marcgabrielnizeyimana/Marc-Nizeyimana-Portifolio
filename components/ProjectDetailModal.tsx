'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Github,
  Image as ImageIcon,
  Info,
  Layers,
  Lock,
  Presentation,
  X,
} from 'lucide-react';
import { PROJECT3_PUBLIC_ACCESS } from '@/lib/data-projects';
import {
  getAdjacentProject,
  getStatusDisplayLabel,
  getVisibleModalTabs,
  ModalTabId,
} from '@/lib/projects-logic';
import { Project, ProjectAssetAvailability } from '@/lib/types';
import ProjectVisualPreview from './ProjectVisualPreview';
import ReadmeMarkdownViewer from './ReadmeMarkdownViewer';

interface ProjectDetailModalProps {
  project: Project | null;
  divisionProjects?: Project[];
  assetAvailability?: ProjectAssetAvailability;
  onSelectProject?: (project: Project) => void;
  onClose: () => void;
}

const TAB_LABELS: Record<ModalTabId, string> = {
  report: 'Report',
  charts: 'Charts',
  presentation: 'Presentation',
  readme: 'README',
  screens: 'Screens',
  structure: 'Structure',
  built: 'What I Built',
  'case-study': 'Case Study',
};

export default function ProjectDetailModal({
  project,
  divisionProjects = [],
  assetAvailability,
  onSelectProject,
  onClose,
}: ProjectDetailModalProps) {
  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const visibleTabs = useMemo(
    () =>
      project
        ? getVisibleModalTabs(project, assetAvailability, PROJECT3_PUBLIC_ACCESS)
        : [],
    [project, assetAvailability]
  );

  const [activeTab, setActiveTab] = useState<ModalTabId>(
    project?.division === 'web' ? 'screens' : 'report'
  );
  const [lightboxState, setLightboxState] = useState<{
    source: 'screens' | 'structure' | 'charts';
    index: number;
  } | null>(null);
  const tabsContainerRef = useRef<HTMLDivElement>(null);

  // Ensure activeTab stays valid when switching between projects
  const resolvedTab: ModalTabId | null = useMemo(() => {
    if (visibleTabs.length === 0) return null;
    if (visibleTabs.includes(activeTab)) return activeTab;
    return visibleTabs[0];
  }, [visibleTabs, activeTab]);

  const availableChartList = useMemo(() => {
    const charts = project?.assets?.charts ?? [];
    return charts.filter((c) => assetAvailability?.availableCharts?.[c.id]);
  }, [project, assetAvailability]);

  const availableScreenList = useMemo(() => {
    const screens = project?.assets?.screens ?? [];
    return screens.filter((s) => assetAvailability?.availableScreens?.[s.id]);
  }, [project, assetAvailability]);

  const availableStructureList = useMemo(() => {
    const visuals = project?.assets?.structureVisuals ?? [];
    return visuals.filter((v) => assetAvailability?.availableStructureVisuals?.[v.id]);
  }, [project, assetAvailability]);

  const lightboxItems = useMemo(() => {
    if (lightboxState?.source === 'structure') {
      return availableStructureList.map((v, idx) => ({
        id: `0${idx + 1}`,
        title: v.title,
        caption: v.caption,
        src: v.src,
        alt: v.alt,
      }));
    }
    if (lightboxState?.source === 'screens' || (project?.division === 'web' && !lightboxState)) {
      return availableScreenList.map((s) => ({
        id: s.id,
        title: s.caption,
        caption: `${s.group} · ${s.filename}`,
        src: s.src,
        alt: s.alt,
      }));
    }
    return availableChartList;
  }, [lightboxState, project?.division, availableScreenList, availableStructureList, availableChartList]);

  const lightboxIndex = lightboxState?.index ?? null;

  const groupedWebScreens = useMemo(() => {
    const groups: { group: string; items: NonNullable<Project['assets']>['screens'] }[] = [];
    const screens = project?.assets?.screens ?? [];
    for (const screen of screens) {
      const existing = groups.find((g) => g.group === screen.group);
      if (existing && existing.items) {
        existing.items.push(screen);
      } else {
        groups.push({ group: screen.group, items: [screen] });
      }
    }
    return groups;
  }, [project?.assets?.screens]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handleLightboxNav = useCallback(
    (dir: -1 | 1) => {
      setLightboxState((prev) => {
        if (!prev || lightboxItems.length === 0) return prev;
        return {
          ...prev,
          index: (prev.index + dir + lightboxItems.length) % lightboxItems.length,
        };
      });
    },
    [lightboxItems.length]
  );

  const handleJumpToReadme = useCallback(() => {
    setActiveTab('readme');
    requestAnimationFrame(() => {
      tabsContainerRef.current?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  }, [prefersReduced]);

  // Focus restoration & scroll lock while modal is open
  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the modal container on open
    requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [project]);

  // Keyboard handling: Esc, Lightbox arrows, and Focus Trap
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') {
          e.preventDefault();
          handleCloseLightbox();
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handleLightboxNav(-1);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleLightboxNav(1);
          return;
        }
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            document.activeElement === dialogRef.current
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, lightboxIndex, handleCloseLightbox, handleLightboxNav, onClose]);

  if (!project) return null;

  const isWeb = project.division === 'web';
  const isData = project.division === 'data';
  const isClient = Boolean(project.isClientDeliverable);
  const canShowClientDeliverables = !isClient || PROJECT3_PUBLIC_ACCESS;

  const sameDivisionList = divisionProjects.filter(
    (p) => p.division === project.division
  );
  const prevProject = getAdjacentProject(sameDivisionList, project.id, 'prev');
  const nextProject = getAdjacentProject(sameDivisionList, project.id, 'next');

  const showGitHubButton = Boolean(project.githubUrl && !isClient);
  const showWordDownload = Boolean(
    !isClient && assetAvailability?.reportDocx && project.assets?.reportDocxPath
  );
  const showExcelDownload = Boolean(
    !isClient && assetAvailability?.workbookXlsx && project.assets?.workbookXlsxPath
  );
  const showClientPdfDownload = Boolean(
    isClient &&
      PROJECT3_PUBLIC_ACCESS &&
      assetAvailability?.reportPdf &&
      project.assets?.reportPdfPath
  );
  const hasWebLinks = Boolean(project.projectUrl || project.githubUrl);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (visibleTabs.length <= 1) return;
    let nextIdx = index;
    if (e.key === 'ArrowRight') nextIdx = (index + 1) % visibleTabs.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (index - 1 + visibleTabs.length) % visibleTabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = visibleTabs.length - 1;
    else return;

    e.preventDefault();
    setActiveTab(visibleTabs[nextIdx]);
    const btn = document.getElementById(`project-tab-${visibleTabs[nextIdx]}`);
    btn?.focus();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2125]/60 p-0 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget && lightboxIndex === null) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-full max-h-screen w-full max-w-4xl flex-col overflow-y-auto rounded-none border border-[#DCE1E4] bg-[#ECF0F3] text-[#3C3E41] shadow-2xl outline-none sm:h-auto sm:max-h-[92vh] sm:rounded-2xl"
      >
        {/* Sticky Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#DCE1E4] bg-[#ECF0F3] px-4 py-3.5 sm:px-6 sm:py-4">
          <button
            type="button"
            onClick={onClose}
            className="neu-surface-sm inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
            <span>
              {isWeb ? 'Back to Web Development' : 'Back to Data Analytics'}
            </span>
          </button>

          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="neu-surface-sm inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#1E2125] transition-colors hover:text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Visual Banner (Web banner image or Data approved Cover Image if present) */}
        {isWeb && assetAvailability?.bannerImage && project.assets?.bannerImagePath ? (
          <div
            className={`relative w-full shrink-0 overflow-hidden border-b border-[#DCE1E4] ${
              project.visualTheme === 'midnight-annies'
                ? 'bg-[#171310]'
                : 'bg-[#0F172A]'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.assets.bannerImagePath}
              alt={`${project.title} banner`}
              referrerPolicy="no-referrer"
              className="block h-auto w-full object-contain"
            />
          </div>
        ) : isClient && assetAvailability?.coverImage && project.assets?.coverImagePath ? (
          <div className="relative h-56 w-full shrink-0 overflow-hidden border-b border-[#DCE1E4] bg-white sm:h-64">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.assets.coverImagePath}
              alt={`${project.title} report cover`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain p-3"
            />
          </div>
        ) : (
          <ProjectVisualPreview project={project} className="h-48 w-full shrink-0 sm:h-56" />
        )}

        <div className="flex-1 space-y-7 p-5 sm:p-8">
          {/* 1. Breadcrumb line, Title & Monospace Tools Line */}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
              <span className="font-semibold text-[#C4003B]">
                {isWeb ? 'Web Development' : 'Data Analytics'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{getStatusDisplayLabel(project)}</span>
            </div>

            <h2
              id="project-detail-title"
              className="mt-2 text-2xl font-bold tracking-tight text-[#1E2125] sm:text-3xl"
            >
              {project.title}
            </h2>

            {(project.roleBadge || project.datasetNotice) && (
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {project.roleBadge && (
                  <span className="inline-flex items-center rounded-md border border-[#FF014F]/35 bg-[#FFF0F4] px-3 py-1 text-xs font-semibold text-[#B80038]">
                    {project.roleBadge}
                  </span>
                )}
                {project.datasetNotice && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-medium text-[#1E2125]">
                    <Info className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
                    <span>{project.datasetNotice}</span>
                  </span>
                )}
              </div>
            )}

            <p className="mt-3 font-mono text-xs text-[#3C3E41]">
              Tools &amp; Technologies: {project.technologies.join(' · ')}
            </p>
          </div>

          {/* 2. Action Bar (White Rounded Panel) */}
          <div className="rounded-xl border border-[#DCE1E4] bg-white p-4 shadow-xs">
            {isWeb ? (
              hasWebLinks ? (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neu-button-rose inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                      >
                        <Github className="h-4 w-4" strokeWidth={1.6} />
                        <span>View GitHub Repository</span>
                      </a>
                    )}
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neu-surface-sm inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1E2125] hover:text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                      >
                        <ExternalLink className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
                        <span>{project.liveButtonLabel || 'Visit Live Site'}</span>
                      </a>
                    )}
                    {visibleTabs.includes('readme') && (
                      <button
                        type="button"
                        onClick={handleJumpToReadme}
                        className="neu-surface-sm inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1E2125] hover:text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                      >
                        <FileText className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
                        <span>Read README</span>
                      </button>
                    )}
                  </div>
                  {project.liveNote && (
                    <p className="text-xs text-[#475569]">{project.liveNote}</p>
                  )}
                </div>
              ) : (
                <div className="flex items-start gap-3 text-sm text-[#3C3E41]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF014F]" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#1E2125]">
                      Project in development
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      Live demo and repository links will be added once published.
                    </p>
                  </div>
                </div>
              )
            ) : isClient ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3 text-sm text-[#3C3E41]">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF014F]" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#1E2125]">
                      {project.roleBadge} · Prepared by DeepQ for GAIN Mozambique
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {project.confidentialityNote}
                    </p>
                  </div>
                </div>
                {showClientPdfDownload && project.assets?.reportPdfPath && (
                  <a
                    href={project.assets.reportPdfPath}
                    download
                    className="neu-button-rose inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.6} />
                    <span>Download PDF</span>
                  </a>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {/* GitHub link is hidden while [ADD: ...] placeholder is unfilled */}
                  {showGitHubButton && project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neu-surface-sm inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#1E2125] hover:text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                    >
                      <Github className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
                      <span>View GitHub Repository</span>
                    </a>
                  )}

                  {showWordDownload && project.assets?.reportDocxPath && (
                    <a
                      href={project.assets.reportDocxPath}
                      download
                      className="neu-button-rose inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                    >
                      <FileText className="h-4 w-4" strokeWidth={1.6} />
                      <span>Download Report (Word)</span>
                    </a>
                  )}

                  {showExcelDownload && project.assets?.workbookXlsxPath && (
                    <a
                      href={project.assets.workbookXlsxPath}
                      download
                      className="neu-surface-sm inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#1E2125] hover:text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
                      <span>
                        Download Workbook (Excel)
                        {project.workbookSummary ? ` · ${project.workbookSummary.replace('Excel workbook ', '')}` : ''}
                      </span>
                    </a>
                  )}
                </div>

                <p className="font-mono text-xs text-[#475569]">
                  {[project.reportSummary, project.workbookSummary]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
            )}
          </div>

          {/* 3. Two Columns: Overview | Business Problem / Objective (or Study | Role for Project 3) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">
                {isClient ? 'About the Study' : 'Project Overview'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3C3E41]">
                {project.overview}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">
                {isClient
                  ? 'My Role: Graphic Design & Layout'
                  : 'Business Problem / Objective'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3C3E41]">
                {project.objective}
              </p>
              {isClient && project.whyItBelongs && (
                <div className="mt-4 rounded-xl border border-[#DCE1E4] bg-white p-3.5">
                  <h4 className="text-xs font-bold text-[#C4003B]">
                    Why this belongs in a Data Analytics portfolio
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3C3E41]">
                    {project.whyItBelongs}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 4. Design & Build Decisions (Web) or Project Methodology (Data) */}
          {isWeb && project.designSteps && project.designSteps.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">
                Design &amp; Build Decisions
              </h3>
              <ol className="mt-3 space-y-3 text-sm text-[#3C3E41]">
                {project.designSteps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#C4003B]">
                      0{index + 1}.
                    </span>
                    <span className="leading-relaxed">
                      <strong className="font-semibold text-[#1E2125]">
                        {step.title}
                      </strong>{' '}
                      {step.body}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {project.methodology.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">Project Methodology</h3>
              <ol className="mt-3 space-y-2.5 text-sm text-[#3C3E41]">
                {project.methodology.map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#C4003B]">
                      0{index + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {isClient && project.designDecisions && project.designDecisions.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">Design Decisions</h3>
              <ol className="mt-3 space-y-2.5 text-sm text-[#3C3E41]">
                {project.designDecisions.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#C4003B]">
                      0{index + 1}.
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Web-only Key Features fallback */}
          {!isData && project.keyFeatures.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">Key Features</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#3C3E41]">
                {project.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF014F]"
                      strokeWidth={1.6}
                    />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 5. At a glance (Web) or Key Results (Data) */}
          {project.keyResultStats && project.keyResultStats.length > 0 && (
            <div className="neu-surface rounded-xl p-5">
              <h3 className="text-sm font-bold text-[#C4003B]">
                {isWeb
                  ? 'At a glance'
                  : isClient
                    ? 'About the Study — Key Figures'
                    : 'Key Results'}
              </h3>
              <div
                className={`mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 ${
                  isWeb ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                }`}
              >
                {project.keyResultStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#DCE1E4] bg-white p-3.5 shadow-xs"
                  >
                    <div
                      className={`font-mono text-lg font-bold tabular-nums sm:text-xl ${
                        stat.accent ? 'text-[#C4003B]' : 'text-[#1E2125]'
                      }`}
                    >
                      {stat.value}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#3C3E41]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {project.limitationNote && (
                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#DCE1E4] bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#3C3E41]">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF014F]"
                    strokeWidth={1.6}
                  />
                  <span className="leading-relaxed">{project.limitationNote}</span>
                </div>
              )}
            </div>
          )}

          {/* Legacy results support for custom user-added projects */}
          {!project.keyResultStats && project.results && project.results.length > 0 && (
            <div className="neu-surface rounded-xl p-5">
              <h3 className="text-sm font-bold text-[#C4003B]">
                Verified Results &amp; Findings
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#1E2125]">
                {project.results.map((finding, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF014F]" />
                    <span className="leading-relaxed">{finding}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 6. Accessible Tabs Under At a glance / Key Results */}
          {((isWeb && visibleTabs.length > 0) ||
            (isData && canShowClientDeliverables && visibleTabs.length > 0)) &&
            resolvedTab && (
              <div
                ref={tabsContainerRef}
                className="scroll-mt-20 rounded-2xl border border-[#DCE1E4] bg-white p-4 shadow-xs sm:p-5"
              >
                <div
                  role="tablist"
                  aria-label={isWeb ? 'Project case study sections' : 'Project deliverables'}
                  className="flex flex-wrap gap-2 border-b border-[#DCE1E4] pb-3"
                >
                {visibleTabs.map((tabId, idx) => {
                  const selected = resolvedTab === tabId;
                  return (
                    <button
                      key={tabId}
                      id={`project-tab-${tabId}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls={`project-tabpanel-${tabId}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveTab(tabId)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F] ${
                        selected
                          ? 'neu-button-rose text-white'
                          : 'bg-[#ECF0F3] text-[#1E2125] hover:text-[#C4003B]'
                      }`}
                    >
                      {TAB_LABELS[tabId]}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Panel (Lazy-loaded per active tab) */}
              <div
                id={`project-tabpanel-${resolvedTab}`}
                role="tabpanel"
                aria-labelledby={`project-tab-${resolvedTab}`}
                className="pt-4"
              >
                {resolvedTab === 'report' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-medium text-[#3C3E41]">
                        {project.reportSummary || 'Structured project report (PDF).'}
                      </p>

                      {!isClient &&
                        assetAvailability?.reportDocx &&
                        project.assets?.reportDocxPath && (
                          <a
                            href={project.assets.reportDocxPath}
                            download
                            className="neu-surface-sm inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#1E2125] hover:text-[#C4003B]"
                          >
                            <Download className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
                            <span>Download Word (.docx)</span>
                          </a>
                        )}

                      {isClient &&
                        PROJECT3_PUBLIC_ACCESS &&
                        assetAvailability?.reportPdf &&
                        project.assets?.reportPdfPath && (
                          <a
                            href={project.assets.reportPdfPath}
                            download
                            className="neu-button-rose inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                          >
                            <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span>Download PDF</span>
                          </a>
                        )}
                    </div>

                    {assetAvailability?.reportPdf && project.assets?.reportPdfPath ? (
                      <div className="space-y-2">
                        <iframe
                          src={`${project.assets.reportPdfPath}#view=FitH`}
                          title={`${project.title} PDF Report`}
                          loading="lazy"
                          className="h-[460px] w-full rounded-xl border border-[#DCE1E4] bg-[#F8FAFC]"
                        />
                        <div className="flex justify-end">
                          <a
                            href={project.assets.reportPdfPath}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4003B] hover:underline"
                          >
                            <span>Open PDF in new tab</span>
                            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-[#DCE1E4] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
                        <p className="font-semibold text-[#1E2125]">
                          Report PDF preview pending upload
                        </p>
                        <p className="mt-1">
                          Place <code className="font-mono text-[#1E2125]">report.pdf</code>{' '}
                          and <code className="font-mono text-[#1E2125]">report.docx</code>{' '}
                          inside{' '}
                          <code className="font-mono text-[#1E2125]">
                            public/assets/{project.assets?.folder}/
                          </code>{' '}
                          to enable inline PDF viewing and Word download.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {resolvedTab === 'charts' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {(project.assets?.charts ?? []).map((chart) => {
                        const hasFile = Boolean(
                          assetAvailability?.availableCharts?.[chart.id]
                        );
                        const availIndex = availableChartList.findIndex(
                          (c) => c.id === chart.id
                        );

                        return (
                          <div
                            key={chart.id}
                            className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE1E4] bg-[#F8FAFC]"
                          >
                            {hasFile ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setLightboxState({
                                    source: 'charts',
                                    index: availIndex >= 0 ? availIndex : 0,
                                  })
                                }
                                aria-label={`Enlarge chart: ${chart.title}`}
                                className="group relative block aspect-[4/3] w-full overflow-hidden bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={chart.src}
                                  alt={chart.alt}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-contain p-2 transition-transform duration-200 group-hover:scale-[1.03]"
                                />
                              </button>
                            ) : (
                              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 border-b border-[#DCE1E4] bg-white p-4 text-center">
                                <BarChart3
                                  className="h-7 w-7 text-[#FF014F]"
                                  strokeWidth={1.4}
                                />
                                <span className="font-mono text-[11px] font-semibold text-[#1E2125]">
                                  Chart {chart.id} · {chart.title}
                                </span>
                              </div>
                            )}

                            <div className="p-3">
                              <div className="text-xs font-bold text-[#1E2125]">
                                {chart.id}. {chart.title}
                              </div>
                              <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">
                                {chart.caption}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {availableChartList.length === 0 && (
                      <p className="text-xs text-[#475569]">
                        Place chart PNGs (<code className="font-mono">01.png</code> –{' '}
                        <code className="font-mono">06.png</code>) in{' '}
                        <code className="font-mono">
                          public/assets/{project.assets?.folder}/charts/
                        </code>{' '}
                        to enable lightbox zoom.
                      </p>
                    )}
                  </div>
                )}

                {resolvedTab === 'presentation' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#3C3E41]">
                      <Presentation className="h-4 w-4 text-[#FF014F]" strokeWidth={1.5} />
                      <span>{project.presentationSummary}</span>
                    </div>
                    {assetAvailability?.presentationPdf &&
                      project.assets?.presentationPdfPath && (
                        <>
                          <iframe
                            src={`${project.assets.presentationPdfPath}#view=FitH`}
                            title={`${project.title} Presentation`}
                            loading="lazy"
                            className="h-[460px] w-full rounded-xl border border-[#DCE1E4] bg-[#F8FAFC]"
                          />
                          <div className="flex justify-end">
                            <a
                              href={project.assets.presentationPdfPath}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4003B] hover:underline"
                            >
                              <span>Open slides in new tab</span>
                              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                            </a>
                          </div>
                        </>
                      )}
                  </div>
                )}

                {resolvedTab === 'screens' && isWeb && (
                  <div className="space-y-6">
                    {groupedWebScreens.map((grp) => (
                      <div key={grp.group}>
                        <h4 className="mb-3 font-mono text-xs font-semibold text-[#C4003B]">
                          {grp.group}
                        </h4>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {(grp.items ?? []).map((screen) => {
                            const hasFile = Boolean(
                              assetAvailability?.availableScreens?.[screen.id]
                            );
                            const availIdx = availableScreenList.findIndex(
                              (s) => s.id === screen.id
                            );
                            return (
                              <div
                                key={screen.id}
                                className="flex flex-col overflow-hidden rounded-xl border border-[#DCE1E4] bg-[#F8FAFC]"
                              >
                                {hasFile ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setLightboxState({
                                        source: 'screens',
                                        index: availIdx >= 0 ? availIdx : 0,
                                      })
                                    }
                                    aria-label={`Enlarge screenshot: ${screen.caption}`}
                                    className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-[#DCE1E4] bg-white p-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                                  >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={screen.src}
                                      alt={screen.alt}
                                      loading="lazy"
                                      referrerPolicy="no-referrer"
                                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                                    />
                                  </button>
                                ) : (
                                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 border-b border-[#DCE1E4] bg-white p-3 text-center">
                                    <ImageIcon
                                      className="h-5 w-5 text-[#FF014F]"
                                      strokeWidth={1.45}
                                    />
                                    <span className="font-mono text-[11px] font-medium text-[#475569]">
                                      {screen.filename}
                                    </span>
                                  </div>
                                )}
                                <div className="px-3 py-2 text-xs font-medium text-[#1E2125]">
                                  {screen.caption}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                    {availableScreenList.length === 0 && (
                      <p className="text-xs text-[#475569]">
                        Screenshot files go in{' '}
                        <code className="font-mono text-[#1E2125]">
                          public/assets/{project.assets?.folder}/screens/
                        </code>{' '}
                        to enable full-size previews and keyboard lightbox navigation.
                      </p>
                    )}
                  </div>
                )}

                {resolvedTab === 'structure' && isWeb && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-5">
                      {(project.assets?.structureVisuals ?? []).map((visual) => {
                        const hasFile = Boolean(
                          assetAvailability?.availableStructureVisuals?.[visual.id]
                        );
                        const availIdx = availableStructureList.findIndex(
                          (v) => v.id === visual.id
                        );
                        return (
                          <div
                            key={visual.id}
                            className="overflow-hidden rounded-xl border border-[#DCE1E4] bg-[#F8FAFC]"
                          >
                            {hasFile ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setLightboxState({
                                    source: 'structure',
                                    index: availIdx >= 0 ? availIdx : 0,
                                  })
                                }
                                aria-label={`Enlarge diagram: ${visual.title}`}
                                className="group block w-full border-b border-[#DCE1E4] bg-white p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={visual.src}
                                  alt={visual.alt}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="block h-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                                />
                              </button>
                            ) : (
                              <div className="flex h-44 w-full flex-col items-center justify-center gap-2 border-b border-[#DCE1E4] bg-white p-4 text-center">
                                <Layers
                                  className="h-6 w-6 text-[#FF014F]"
                                  strokeWidth={1.45}
                                />
                                <span className="font-mono text-xs font-medium text-[#475569]">
                                  {visual.src.split('/').pop()}
                                </span>
                              </div>
                            )}
                            <div className="p-3.5">
                              <div className="text-xs font-bold text-[#1E2125]">
                                {visual.title}
                              </div>
                              <p className="mt-0.5 text-xs text-[#475569]">
                                {visual.caption}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {resolvedTab === 'built' && isWeb && (
                  <div className="space-y-5">
                    {project.builtTable && project.builtTable.length > 0 && (
                      <div className="overflow-x-auto rounded-xl border border-[#DCE1E4]">
                        <table className="w-full text-left text-sm">
                          <thead className="border-b border-[#DCE1E4] bg-[#F8FAFC] text-xs font-semibold text-[#1E2125]">
                            <tr>
                              <th scope="col" className="px-4 py-3 sm:w-52">
                                Area
                              </th>
                              <th scope="col" className="px-4 py-3">
                                What it involved
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#DCE1E4] bg-white text-xs sm:text-sm">
                            {project.builtTable.map((row) => (
                              <tr key={row.area}>
                                <th
                                  scope="row"
                                  className="px-4 py-3 align-top font-semibold text-[#1E2125]"
                                >
                                  {row.area}
                                </th>
                                <td className="px-4 py-3 leading-relaxed text-[#3C3E41]">
                                  {row.details}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {project.skillsDemonstrated && project.skillsDemonstrated.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.skillsDemonstrated.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-[#DCE1E4] bg-[#F8FAFC] px-3 py-1 font-mono text-xs font-medium text-[#1E2125]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {resolvedTab === 'case-study' &&
                  isWeb &&
                  assetAvailability?.caseStudyPdf &&
                  project.assets?.caseStudyPdfPath && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs font-medium text-[#3C3E41]">
                          Case study summary PDF (problem, structure, design decisions and screens).
                        </p>
                        <a
                          href={project.assets.caseStudyPdfPath}
                          download
                          className="neu-button-rose inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
                        >
                          <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
                          <span>Download PDF</span>
                        </a>
                      </div>
                      <object
                        data={`${project.assets.caseStudyPdfPath}#view=FitH`}
                        type="application/pdf"
                        aria-label={`${project.title} case study PDF`}
                        className="h-[460px] w-full rounded-xl border border-[#DCE1E4] bg-[#F8FAFC]"
                      >
                        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-xs text-[#3C3E41]">
                          <p>Your browser could not display the embedded PDF.</p>
                          <a
                            href={project.assets.caseStudyPdfPath}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#C4003B] hover:underline"
                          >
                            <span>Open Case Study PDF</span>
                            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </a>
                        </div>
                      </object>
                    </div>
                  )}

                {resolvedTab === 'readme' && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#1E2125]">
                        README Documentation
                      </span>
                      {(project.readmeUrl || project.githubUrl) && (
                        <a
                          href={project.readmeUrl || project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4003B] hover:underline"
                        >
                          <span>Read on GitHub</span>
                          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </a>
                      )}
                    </div>

                    {assetAvailability?.readmeHtml && assetAvailability.readmeContent ? (
                      project.assets?.readmeHtmlPath?.toLowerCase().endsWith('.md') ? (
                        <ReadmeMarkdownViewer content={assetAvailability.readmeContent} />
                      ) : (
                        <iframe
                          srcDoc={assetAvailability.readmeContent}
                          sandbox=""
                          title={`${project.title} README`}
                          className="h-80 w-full rounded-xl border border-[#DCE1E4] bg-[#F8FAFC]"
                        />
                      )
                    ) : (
                      <div className="rounded-xl border border-[#DCE1E4] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
                        <p className="font-semibold text-[#1E2125]">
                          Static README HTML pending upload
                        </p>
                        <p className="mt-1">
                          Place <code className="font-mono text-[#1E2125]">readme.html</code>{' '}
                          inside{' '}
                          <code className="font-mono text-[#1E2125]">
                            public/assets/{project.assets?.folder}/
                          </code>{' '}
                          to render project documentation directly inside this scrollable box.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 7. Skills Demonstrated */}
          {project.skillsDemonstrated && project.skillsDemonstrated.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">Skills Demonstrated</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.skillsDemonstrated.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[#DCE1E4] bg-white px-3 py-1 font-mono text-xs font-medium text-[#1E2125]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Web screenshots (if any) */}
          {!isData && project.screenshots && project.screenshots.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">Project Screenshots</h3>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshots.map((src, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-xl border border-[#DCE1E4] bg-white"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-44 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 8. Modal Footer: Previous / Next Project Cycling */}
        {sameDivisionList.length > 1 && onSelectProject && (
          <div className="sticky bottom-0 z-10 flex items-center justify-between gap-3 border-t border-[#DCE1E4] bg-[#ECF0F3] px-4 py-3.5 sm:px-6">
            <button
              type="button"
              disabled={!prevProject}
              onClick={() => prevProject && onSelectProject(prevProject)}
              className="neu-surface-sm inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
              <span>Previous project</span>
            </button>

            <span className="hidden font-mono text-xs text-[#475569] sm:inline">
              {sameDivisionList.findIndex((p) => p.id === project.id) + 1} /{' '}
              {sameDivisionList.length}
            </span>

            <button
              type="button"
              disabled={!nextProject}
              onClick={() => nextProject && onSelectProject(nextProject)}
              className="neu-surface-sm inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
            >
              <span>Next project</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
            </button>
          </div>
        )}
      </motion.div>

      {/* Lightbox Overlay (Keyboard ArrowLeft/ArrowRight & Esc) for Web Screens & Data Charts */}
      {lightboxIndex !== null && lightboxItems[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox: ${lightboxItems[lightboxIndex].title}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/85 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseLightbox();
          }}
        >
          <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DCE1E4] px-4 py-3">
              <div className="text-sm font-bold text-[#1E2125]">
                {lightboxItems[lightboxIndex].id}. {lightboxItems[lightboxIndex].title}
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={handleCloseLightbox}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[#DCE1E4] text-[#1E2125] hover:text-[#C4003B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#F8FAFC] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxItems[lightboxIndex].src}
                alt={lightboxItems[lightboxIndex].alt}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[#DCE1E4] bg-white px-4 py-3">
              <p className="text-xs text-[#3C3E41]">
                {lightboxItems[lightboxIndex].caption}
              </p>
              {lightboxItems.length > 1 && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => handleLightboxNav(-1)}
                    className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[#DCE1E4] text-[#1E2125] hover:text-[#C4003B]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-xs text-[#475569]">
                    {lightboxIndex + 1}/{lightboxItems.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => handleLightboxNav(1)}
                    className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[#DCE1E4] text-[#1E2125] hover:text-[#C4003B]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
