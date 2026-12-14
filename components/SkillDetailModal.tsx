'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Layers, X } from 'lucide-react';
import { SkillCategory, SkillLevel } from '@/lib/profile-data';
import { Division } from '@/lib/types';
import { getSkillGroupIcon, getSkillItemIcon } from './SkillIcons';

interface SkillDetailModalProps {
  category: SkillCategory | null;
  onClose: () => void;
  onNavigateDivision?: (division: Division) => void;
}

const LEVEL_ORDER: SkillLevel[] = [
  'Advanced',
  'Proficient',
  'Working knowledge',
  'Learning',
];

function getLevelBadgeClass(level: SkillLevel) {
  switch (level) {
    case 'Advanced':
      return 'border border-[#FF014F]/30 bg-[#FF014F] text-white';
    case 'Proficient':
      return 'border border-[#FF014F]/25 bg-[#FF014F]/10 text-[#C4003D]';
    case 'Working knowledge':
      return 'border border-slate-300 bg-slate-200/75 text-[#1E2125]';
    case 'Learning':
      return 'border border-sky-300/80 bg-sky-100/80 text-sky-900';
  }
}

export default function SkillDetailModal({
  category,
  onClose,
  onNavigateDivision,
}: SkillDetailModalProps) {
  const [selectedLevel, setSelectedLevel] = useState<SkillLevel | 'all'>('all');

  useEffect(() => {
    if (!category) return;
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
  }, [category, onClose]);

  if (!category) return null;

  const availableLevels = LEVEL_ORDER.filter((lvl) =>
    category.details.some((d) => d.level === lvl)
  );

  const visibleDetails =
    selectedLevel === 'all'
      ? category.details
      : category.details.filter((d) => d.level === selectedLevel);

  const renderProofLink = (linkLabel?: string, linkHref?: string) => {
    if (!linkLabel || !linkHref) return null;

    if (linkHref === '/?division=web' && onNavigateDivision) {
      return (
        <button
          type="button"
          onClick={() => {
            onClose();
            onNavigateDivision('web');
          }}
          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#FF014F] transition-colors hover:text-[#D90042]"
        >
          <span>{linkLabel}</span>
          <ExternalLink className="h-3 w-3" strokeWidth={1.7} />
        </button>
      );
    }

    if (linkHref === '/') {
      return (
        <button
          type="button"
          onClick={onClose}
          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#FF014F] transition-colors hover:text-[#D90042]"
        >
          <span>{linkLabel}</span>
          <ExternalLink className="h-3 w-3" strokeWidth={1.7} />
        </button>
      );
    }

    return (
      <a
        href={linkHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#FF014F] transition-colors hover:text-[#D9003D] hover:underline"
      >
        <span>{linkLabel}</span>
        <ExternalLink className="h-3 w-3" strokeWidth={1.7} />
      </a>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2125]/55 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0.9, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#DCE1E4] bg-[#ECF0F3] text-[#3C3E41] shadow-2xl"
      >
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#DCE1E4] bg-[#ECF0F3]/95 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="neu-surface-sm inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#FF014F]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
            <span>Back to Technical Skills</span>
          </button>

          <button
            type="button"
            aria-label={`Close ${category.title} breakdown`}
            onClick={onClose}
            className="neu-surface-sm inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#1E2125] transition-colors hover:text-[#FF014F]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {/* Category Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE1E4] pb-5">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#FF014F]">
                {getSkillGroupIcon(category.id)}
                <span>Skill Breakdown &amp; Evidence</span>
              </div>
              <h2
                id="skill-modal-title"
                className="mt-2.5 text-2xl font-bold tracking-tight text-[#1E2125] sm:text-3xl"
              >
                {category.title}
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">{category.subtitle}</p>
            </div>

            <div className="neu-surface-sm inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#1E2125]">
              <Layers className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
              <span>{category.details.length} Verified Skills</span>
            </div>
          </div>

          {/* Intro Narrative */}
          <div className="neu-inset mt-5 rounded-xl p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-[#1E2125] sm:text-[15px]">
              {category.intro}
            </p>
          </div>

          {/* Proficiency Level Filter */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Skill · Level · Proof
            </h3>

            <div
              role="group"
              aria-label="Filter skills by proficiency level"
              className="neu-surface-sm flex flex-wrap gap-1 rounded-xl p-1"
            >
              <button
                type="button"
                onClick={() => setSelectedLevel('all')}
                className={`min-h-[32px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  selectedLevel === 'all'
                    ? 'neu-button-rose text-white'
                    : 'text-[#3C3E41] hover:text-[#FF014F]'
                }`}
              >
                All ({category.details.length})
              </button>
              {availableLevels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`min-h-[32px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    selectedLevel === lvl
                      ? 'neu-button-rose text-white'
                      : 'text-[#3C3E41] hover:text-[#FF014F]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Table View */}
          <div className="neu-surface mt-4 hidden overflow-hidden rounded-2xl md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DCE1E4] bg-[#E5E9EE]/75 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  <th className="w-[26%] px-5 py-3.5">Skill</th>
                  <th className="w-[20%] px-4 py-3.5">Level</th>
                  <th className="px-5 py-3.5">Proof</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE1E4]">
                {visibleDetails.map((item) => (
                  <tr
                    key={item.skill}
                    className="transition-colors hover:bg-white/45"
                  >
                    <td className="px-5 py-4 align-top">
                      <div className="flex items-center gap-2.5 font-mono text-xs font-semibold text-[#1E2125]">
                        {getSkillItemIcon(item.skill)}
                        <span>{item.skill}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <span
                        className={`inline-block rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${getLevelBadgeClass(
                          item.level
                        )}`}
                      >
                        {item.level}
                      </span>
                    </td>
                    <td className="px-5 py-4 align-top text-xs leading-relaxed text-[#3C3E41] sm:text-[13px]">
                      <p>{item.proof}</p>
                      {renderProofLink(item.linkLabel, item.linkHref)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="mt-4 space-y-3 md:hidden">
            {visibleDetails.map((item) => (
              <div key={item.skill} className="neu-surface rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-[#1E2125]">
                    {getSkillItemIcon(item.skill)}
                    <span>{item.skill}</span>
                  </div>
                  <span
                    className={`inline-block rounded-md px-2.5 py-0.5 text-[11px] font-semibold ${getLevelBadgeClass(
                      item.level
                    )}`}
                  >
                    {item.level}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#3C3E41]">
                  {item.proof}
                </p>
                {renderProofLink(item.linkLabel, item.linkHref)}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
