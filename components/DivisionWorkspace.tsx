'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Code2,
  Database,
  FileSpreadsheet,
  FolderPlus,
  Globe,
  Layers,
  Search,
  Terminal,
  TrendingUp,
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
    case 'sig-auto':
      return <Globe className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'portfolio-dev':
      return <Code2 className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'business-web':
      return <BookOpen className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'sales-bi':
      return <BarChart3 className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'healthcare-bi':
      return <Database className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'churn-bi':
      return <TrendingUp className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'finance-bi':
      return <FileSpreadsheet className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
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

  const conceptCount = divisionProjects.filter(
    (p) => p.status !== 'Live' && p.status !== 'Completed Case Study'
  ).length;
  const completedCount = divisionProjects.length - conceptCount;

  return (
    <motion.section
      key={division}
      initial={{ opacity: 1, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10"
      data-testid={`division-workspace-${division}`}
    >
      {/* Top Breadcrumb & Division Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE1E4] pb-5">
        <motion.button
          type="button"
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBackToLanding}
          className="neu-surface-sm inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#1E2125] transition-colors hover:text-[#FF014F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
        >
          <ArrowLeft className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
          <span>Back to Divisions</span>
        </motion.button>

        <div className="flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setSelectedTech('all');
              setSearchQuery('');
              onSwitchDivision(isWeb ? 'data' : 'web');
            }}
            className="neu-surface-sm inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#3C3E41] transition-colors hover:text-[#FF014F]"
          >
            <span>{isWeb ? 'Switch to Data Analytics' : 'Switch to Web Development'}</span>
            <ArrowRight className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpenManagerForDivision(division)}
            className="neu-button-rose inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            <FolderPlus className="h-4 w-4" strokeWidth={1.6} />
            <span>Add Project</span>
          </motion.button>
        </div>
      </div>

      {/* Division Identity Header */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#FF014F]">
            {isWeb ? (
              <Code2 className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <BarChart3 className="h-4 w-4" strokeWidth={1.5} />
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
              ? 'Corporate web platforms, automotive service interfaces, and front-end architectures built with semantic markup, responsive layouts, and maintainable code. Initial entries below are editable sample projects ready for live links as work is published.'
              : 'Analytical workflows spanning SQL querying, Excel modeling, Python exploration, and Power BI reporting. Sample concepts are clearly marked alongside completed analytical case studies.'}
          </p>
        </div>

        {/* Division Overview Panel */}
        <div className="lg:col-span-4">
          <div className="neu-surface rounded-xl p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#FF014F]">
              <span className="inline-flex items-center gap-2">
                {isWeb ? (
                  <Terminal className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <BarChart3 className="h-4 w-4" strokeWidth={1.5} />
                )}
                <span>{isWeb ? 'Core Web Stack' : 'BI Portfolio Breakdown'}</span>
              </span>
              <span className="font-mono tabular-nums text-[#64748B]">
                {divisionProjects.length} Total
              </span>
            </div>

            {isWeb ? (
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#1E2125]">
                    <KineticCounter value={divisionProjects.length} />
                  </div>
                  <div className="text-[#64748B]">Catalog Entries</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#FF014F]">
                    <KineticCounter value={technologies.length} />
                  </div>
                  <div className="text-[#64748B]">Listed Technologies</div>
                </div>
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#FF014F]">
                    <KineticCounter value={completedCount} />
                  </div>
                  <div className="text-[#64748B]">Completed Studies</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#1E2125]">
                    <KineticCounter value={conceptCount} />
                  </div>
                  <div className="text-[#64748B]">Concepts / In Progress</div>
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
            className={`relative min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedTech === 'all'
                ? 'text-white'
                : 'text-[#3C3E41] hover:text-[#FF014F]'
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
                className={`relative min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-white' : 'text-[#3C3E41] hover:text-[#FF014F]'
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
            className="neu-inset min-h-[40px] w-full rounded-lg pl-9 pr-3 text-sm text-[#1E2125] placeholder:text-[#64748B] focus:outline-2 focus:outline-[#FF014F]"
          />
        </div>
      </div>

      {/* Responsive Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="neu-surface mt-8 rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-[#1E2125]">
            No matching projects found.
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Try clearing the search query or selecting &ldquo;All&rdquo; technologies.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTech('all');
              setSearchQuery('');
            }}
            className="neu-surface-sm mt-4 min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium text-[#FF014F]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className={`mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 ${
            filteredProjects.length === 2 || filteredProjects.length === 4
              ? 'lg:grid-cols-2'
              : 'lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0.9, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                data-testid={`project-card-${project.id}`}
                className="h-full"
              >
                <TiltCard
                  maxTilt={3}
                  hoverY={-6}
                  className="neu-surface group flex h-full flex-col justify-between overflow-hidden rounded-2xl"
                >
                  <div>
                    <div className="overflow-hidden">
                      <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                        <ProjectVisualPreview project={project} className="h-44 w-full" />
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        {getProjectCategoryIcon(project)}
                        <span className="text-xs text-[#64748B]">
                          {getStatusDisplayLabel(project)}
                        </span>
                      </div>

                      <div className="mt-3 text-xs font-medium text-[#FF014F]">
                        {project.category}
                      </div>

                      <h2 className="mt-1.5 text-lg font-bold leading-snug text-[#1E2125]">
                        {project.title}
                      </h2>

                      <p className="mt-2 text-sm leading-relaxed text-[#3C3E41]">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#DCE1E4] px-5 py-4 sm:px-6">
                    <div className="font-mono text-xs text-[#64748B]">
                      {project.technologies.join(' · ')}
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSelectProject(project)}
                      aria-label={`Explore project ${project.title}`}
                      className="neu-surface-sm mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-[#FF014F] transition-colors hover:bg-[#FF014F] hover:text-white"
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
