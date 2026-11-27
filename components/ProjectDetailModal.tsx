'use client';

import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { getStatusDisplayLabel } from '@/lib/projects-logic';
import { Project } from '@/lib/types';
import ProjectVisualPreview from './ProjectVisualPreview';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const isWeb = project.division === 'web';
  const hasLinks = Boolean(project.projectUrl || project.githubUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2125]/55 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0.9, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#DCE1E4] bg-[#ECF0F3] text-[#3C3E41] shadow-2xl"
      >
        {/* Sticky Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#DCE1E4] bg-[#ECF0F3]/95 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="neu-surface-sm inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#FF014F]"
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
            className="neu-surface-sm inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#1E2125] transition-colors hover:text-[#FF014F]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Visual Banner */}
        <ProjectVisualPreview project={project} className="h-56 w-full sm:h-64" />

        <div className="space-y-7 p-5 sm:p-8">
          {/* Title & Metadata */}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
              <span className="font-semibold text-[#FF014F]">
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

            <p className="mt-3 font-mono text-xs text-[#3C3E41]">
              Tools &amp; Technologies: {project.technologies.join(' · ')}
            </p>
          </div>

          {/* Action Links or Honest Development Placeholder */}
          <div className="neu-surface rounded-xl p-4">
            {hasLinks ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.projectUrl && (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-button-rose inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <ExternalLink className="h-4 w-4" strokeWidth={1.6} />
                    <span>View Live Project</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-surface-sm inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1E2125] hover:text-[#FF014F]"
                  >
                    <Github className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
                    <span>View GitHub Repository</span>
                  </a>
                )}
              </div>
            ) : (
              <div className="flex items-start gap-3 text-sm text-[#3C3E41]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF014F]" strokeWidth={1.6} />
                <div>
                  <p className="font-semibold text-[#1E2125]">
                    Project in development · Coming soon
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    This entry is currently structured as a portfolio concept / editable
                    sample. Live demo and repository links will be added once published.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Overview & Business Problem / Objective */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">Project Overview</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3C3E41]">
                {project.overview}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">
                Business Problem / Objective
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3C3E41]">
                {project.objective}
              </p>
            </div>
          </div>

          {/* Methodology */}
          {project.methodology.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">Project Methodology</h3>
              <ol className="mt-3 space-y-2.5 text-sm text-[#3C3E41]">
                {project.methodology.map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#FF014F]">
                      0{index + 1}.
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Key Features */}
          {project.keyFeatures.length > 0 && (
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

          {/* Results and Findings (only rendered when available) */}
          {project.results && project.results.length > 0 && (
            <div className="neu-surface rounded-xl p-5">
              <h3 className="text-sm font-bold text-[#FF014F]">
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

          {/* Additional Screenshots */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#1E2125]">
                Project Screenshots
              </h3>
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
                      referrerPolicy="no-referrer"
                      className="h-44 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
