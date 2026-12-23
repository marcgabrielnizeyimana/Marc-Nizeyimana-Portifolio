'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Code2,
  Database,
  FileText,
  FolderPlus,
  Globe,
  Layers,
  Search,
  Terminal,
  UtensilsCrossed,
} from 'lucide-react';
import {
  extractUniqueTechnologies,
  filterProjects,
  getStatusDisplayLabel,
} from '@/lib/projects-logic';
import { Division, Project } from '@/lib/types';
import { KineticCounter, TiltCard } from './motion/InteractiveMotion';
import ProjectVisualPreview from './ProjectVisualPreview';

interface DivisionWorkspaceProps {
  division: Division;
  projects: Project[];
  onBackToLanding: () => void;
  onSwitchDivision: (division: Division) => void;
  onSelectProject: (project: Project) => void;
  onOpenManagerForDivision: (division: Division) => void;
}

function getProjectCategoryIcon(project: Project) {
  switch (project.visualTheme) {
    case 'sig-ops':
      return <Layers className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'midnight-annies':
      return <UtensilsCrossed className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'sig-auto':
      return <Globe className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'portfolio-dev':
      return <Code2 className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'business-web':
      return <BookOpen className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'data-cleaning':
      return <Database className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'mozambique-data':
      return <BarChart3 className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'market-study':
      return <FileText className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    default:
      return project.division === 'web' ? (
        <Terminal className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />
      ) : (
        <BarChart3 className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />
      );
  }
}

export default function DivisionWorkspace({
  division,
  projects,
  onBackToLanding,
  onSwitchDivision,
  onSelectProject,
  onOpenManagerForDivision,
}: DivisionWorkspaceProps) {
  const [selectedTech, setSelectedTech] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const prefersReduced = useReducedMotion();

  const isWeb = division === 'web';
  const divisionProjects = useMemo(
    () => projects.filter((p) => p.division === division),
    [projects, division]
  );

  const technologies = useMemo(
    () => extractUniqueTechnologies(projects, division),
    [projects, division]
  );

  const filteredProjects = useMemo(
    () =>
      filterProjects(projects, {
        division,
        technology: selectedTech,
        query: searchQuery,
      }),
    [projects, division, selectedTech, searchQuery]
  );

  const completedStudiesCount = divisionProjects.filter(
    (p) => p.status === 'Completed Case Study' || p.status === 'Live'
  ).length;
  const clientDeliverableCount = divisionProjects.filter(
    (p) => p.status === 'Client Deliverable'
  ).length;

  return (
    <motion.section
      key={division}
      initial={prefersReduced ? false : { opacity: 1, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10"
      data-testid={`division-workspace-${division}`}
    >
      {/* Top Breadcrumb & Division Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE1E4] pb-5">
        <motion.button
          type="button"
          whileHover={prefersReduced ? undefined : { x: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          onClick={onBackToLanding}
          className="neu-surface-sm inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#1E2125] transition-colors hover:text-[#FF014F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
        >
          <ArrowLeft className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
          <span>Back to Divisions</span>
        </motion.button>

        <div className="flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            onClick={() => {
              setSelectedTech('all');
              setSearchQuery('');
              onSwitchDivision(isWeb ? 'data' : 'web');
            }}
            className="neu-surface-sm inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#3C3E41] transition-colors hover:text-[#FF014F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
          >
            <span>{isWeb ? 'Switch to Data Analytics' : 'Switch to Web Development'}</span>
            <ArrowRight className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
          </motion.button>

          {isWeb && (
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              onClick={() => onOpenManagerForDivision(division)}
              className="neu-button-rose inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
            >
              <FolderPlus className="h-4 w-4" strokeWidth={1.6} />
              <span>Add Project</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Division Identity Header */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4003B]">
            {isWeb ? (
              <Code2 className="h-4 w-4 text-[#FF014F]" strokeWidth={1.5} />
            ) : (
              <BarChart3 className="h-4 w-4 text-[#FF014F]" strokeWidth={1.5} />
            )}
            <span>
              {isWeb
                ? 'Division 01 · Engineering & Interfaces'
                : 'Division 02 · Business Intelligence & Data'}
            </span>
          </div>

          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#1E2125] sm:text-4xl">
            {isWeb ? 'Web Development Portfolio' : 'Data Analytics Portfolio'}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#3C3E41] sm:text-base">
            {isWeb
              ? 'Two websites I designed and built for real clients: a seven-page corporate site for a Mozambican operations-management company, and a restaurant, bar and live-music site for a venue in Manitoba, Canada. Each case study shows the problem, the structure, the design decisions and what I built.'
              : 'Reproducible SQL and Excel data-cleaning work, cross-checked World Bank time-series analysis, and client market research report design.'}
          </p>
        </div>

        {/* Division Overview Panel */}
        <div className="lg:col-span-4">
          <div className="neu-surface rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#C4003B]">
              <span className="inline-flex items-center gap-2">
                {isWeb ? (
                  <Terminal className="h-4 w-4 text-[#FF014F]" strokeWidth={1.5} />
                ) : (
                  <BarChart3 className="h-4 w-4 text-[#FF014F]" strokeWidth={1.5} />
                )}
                <span>{isWeb ? 'Client Websites' : 'Data Analytics Projects'}</span>
              </span>
              {!isWeb && (
                <span className="font-mono tabular-nums text-[#475569]">
                  {divisionProjects.length} Total
                </span>
              )}
            </div>

            {isWeb ? (
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#1E2125]">
                    <KineticCounter value={divisionProjects.length} />
                  </div>
                  <div className="text-[#475569]">Live client projects</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#C4003B]">
                    <KineticCounter value={technologies.length} />
                  </div>
                  <div className="text-[#475569]">
                    Core technologies ({technologies.join(', ')})
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#C4003B]">
                    <KineticCounter value={completedStudiesCount} />
                  </div>
                  <div className="text-[#475569]">Completed Case Studies</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#1E2125]">
                    <KineticCounter value={clientDeliverableCount} />
                  </div>
                  <div className="text-[#475569]">Client Deliverable</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="neu-surface mt-8 flex flex-col gap-4 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by technology"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedTech('all')}
            className={`relative min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F] ${
              selectedTech === 'all'
                ? 'text-white'
                : 'text-[#3C3E41] hover:text-[#C4003B]'
            }`}
          >
            {selectedTech === 'all' && (
              <motion.span
                layoutId={`tech-pill-${division}`}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="neu-button-rose absolute inset-0 rounded-lg"
              />
            )}
            <span className="relative z-10">All ({divisionProjects.length})</span>
          </button>

          {technologies.map((tech) => {
            const active = selectedTech.toLowerCase() === tech.toLowerCase();
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`relative min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F] ${
                  active ? 'text-white' : 'text-[#3C3E41] hover:text-[#C4003B]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`tech-pill-${division}`}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="neu-button-rose absolute inset-0 rounded-lg"
                  />
                )}
                <span className="relative z-10">{tech}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <label htmlFor={`search-${division}`} className="sr-only">
            Search {isWeb ? 'Web Development' : 'Data Analytics'} projects
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FF014F]"
            strokeWidth={1.6}
          />
          <input
            id={`search-${division}`}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="neu-inset min-h-[40px] w-full rounded-lg pl-9 pr-3 text-sm text-[#1E2125] placeholder:text-[#475569] focus:outline-2 focus:outline-[#FF014F]"
          />
        </div>
      </div>

      {/* Responsive Project Grid (1 col mobile, 2 cols tablet, 3 cols desktop) */}
      {filteredProjects.length === 0 ? (
        <div className="neu-surface mt-8 rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-[#1E2125]">
            No matching projects found.
          </p>
          <p className="mt-1 text-sm text-[#475569]">
            Try clearing the search query or selecting &ldquo;All&rdquo; technologies.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTech('all');
              setSearchQuery('');
            }}
            className="neu-surface-sm mt-4 min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium text-[#C4003B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout={!prefersReduced}
          className={`mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 ${
            isWeb && (filteredProjects.length === 2 || filteredProjects.length === 4)
              ? 'lg:grid-cols-2'
              : 'lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0.9, y: 8, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.22,
                  delay: prefersReduced ? 0 : Math.min(index * 0.04, 0.16),
                  ease: [0.16, 1, 0.3, 1],
                }}
                data-testid={`project-card-${project.id}`}
                className="h-full"
              >
                <TiltCard
                  maxTilt={3}
                  hoverY={-4}
                  className="neu-surface group flex h-full flex-col justify-between overflow-hidden rounded-2xl"
                >
                  <div>
                    <div className="overflow-hidden">
                      <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                        <ProjectVisualPreview project={project} className="h-44 w-full" />
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        {getProjectCategoryIcon(project)}
                        <span className="text-xs font-medium text-[#475569]">
                          {getStatusDisplayLabel(project)}
                        </span>
                      </div>

                      <div className="mt-3 text-xs font-semibold text-[#C4003B]">
                        {project.cardLabel || project.category}
                      </div>

                      {project.roleBadge && (
                        <div className="mt-2.5">
                          <span className="inline-flex items-center rounded-md border border-[#FF014F]/35 bg-[#FFF0F4] px-2.5 py-1 text-xs font-semibold text-[#B80038]">
                            {project.roleBadge}
                          </span>
                        </div>
                      )}

                      <h2 className="mt-2 text-lg font-bold leading-snug text-[#1E2125]">
                        {project.title}
                      </h2>

                      <p className="mt-2 text-sm leading-relaxed text-[#3C3E41]">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#DCE1E4] px-5 py-4 sm:px-6">
                    <div className="font-mono text-xs text-[#475569]">
                      {project.technologies.join(' · ')}
                    </div>

                    <motion.button
                      type="button"
                      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                      onClick={() => onSelectProject(project)}
                      aria-label={`Explore project ${project.title}`}
                      className="neu-surface-sm mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-[#C4003B] transition-colors hover:bg-[#FF014F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                    >
                      <span>Explore Project</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.6}
                      />
                    </motion.button>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.section>
  );
}
