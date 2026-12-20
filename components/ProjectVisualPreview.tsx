'use client';

import { useState } from 'react';
import { BarChart3, Code2 } from 'lucide-react';
import { Project } from '@/lib/types';

interface ProjectVisualPreviewProps {
  project: Project;
  className?: string;
}

export default function ProjectVisualPreview({
  project,
  className = 'h-48 w-full',
}: ProjectVisualPreviewProps) {
  const [imgError, setImgError] = useState(false);

  if (project.thumbnailUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#E6EBF0] ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.thumbnailUrl}
          alt={`${project.title} preview`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border-b border-[#DCE1E4] bg-[#F5F7FA] ${className}`}
    >
      {renderDomainArtwork(project)}
    </div>
  );
}

function renderDomainArtwork(project: Project) {
  switch (project.visualTheme) {
    case 'sig-ops':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              SIG · Operations Portal
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">WordPress · JS</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 py-2">
            {['Procurement', 'Logistics', 'Property Mgmt', 'Fleet Ops'].map((pillar) => (
              <div
                key={pillar}
                className="rounded-md border border-[#DCE1E4] bg-white px-2.5 py-2 shadow-xs"
              >
                <div className="mb-1 h-1 w-6 rounded bg-[#FF014F]" />
                <div className="text-[11px] font-semibold text-[#1E2125]">{pillar}</div>
              </div>
            ))}
          </div>
          <div className="h-1.5 w-2/3 rounded bg-[#DCE1E4]" />
        </div>
      );

    case 'sig-auto':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              SIG Care Auto
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">Fleet &amp; Parts</span>
          </div>
          <div className="space-y-2 py-2">
            {[
              { step: '01. Spare Parts Sourcing', w: 'w-4/5' },
              { step: '02. Workshop Coordination', w: 'w-3/5' },
              { step: '03. Maintenance Follow-Up', w: 'w-11/12' },
            ].map((row) => (
              <div key={row.step} className="space-y-1">
                <div className="text-[11px] font-medium text-[#1E2125]">{row.step}</div>
                <div className="h-1.5 w-full rounded bg-[#DCE1E4]">
                  <div className={`h-1.5 rounded bg-[#FF014F] ${row.w}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[#64748B]">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>
        </div>
      );

    case 'portfolio-dev':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              Dual-Division Architecture
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">React · TS</span>
          </div>
          <div className="grid grid-cols-2 gap-3 py-3">
            <div className="rounded-lg border border-[#FF014F]/30 bg-white p-3 shadow-xs">
              <div className="text-xs font-semibold text-[#FF014F]">Web Dev</div>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full rounded bg-[#FF014F]/35" />
                <div className="h-1.5 w-2/3 rounded bg-[#DCE1E4]" />
              </div>
            </div>
            <div className="rounded-lg border border-[#DCE1E4] bg-white p-3 shadow-xs">
              <div className="text-xs font-semibold text-[#1E2125]">Data BI</div>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full rounded bg-[#3C3E41]/35" />
                <div className="h-1.5 w-2/3 rounded bg-[#DCE1E4]" />
              </div>
            </div>
          </div>
          <div className="h-1.5 w-1/2 rounded bg-[#DCE1E4]" />
        </div>
      );

    case 'business-web':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              Responsive Business Concept
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">Lead Generation</span>
          </div>
          <div className="my-auto space-y-2.5 rounded-lg border border-[#DCE1E4] bg-white p-3 shadow-xs">
            <div className="h-2.5 w-3/4 rounded bg-[#1E2125]" />
            <div className="h-1.5 w-full rounded bg-[#CBD5E1]" />
            <div className="h-1.5 w-4/5 rounded bg-[#E2E8F0]" />
            <div className="pt-1">
              <span className="inline-block rounded bg-[#FF014F] px-2.5 py-1 text-[10px] font-semibold text-white">
                Contact CTA
              </span>
            </div>
          </div>
          <div className="h-1 w-1/3 rounded bg-[#DCE1E4]" />
        </div>
      );

    case 'data-cleaning':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#C4003B]">
              Synthetic Study · Answer Key
            </span>
            <span className="font-mono text-[10px] font-medium text-[#1E2125]">
              SQL · Excel
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 py-2">
            <div className="rounded-lg border border-[#DCE1E4] bg-white p-2 shadow-xs">
              <div className="font-mono text-base font-bold tabular-nums text-[#C4003B]">
                4,904
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#3C3E41]">
                clean orders
              </div>
            </div>
            <div className="rounded-lg border border-[#DCE1E4] bg-white p-2 shadow-xs">
              <div className="font-mono text-base font-bold tabular-nums text-[#1E2125]">
                14/14
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#3C3E41]">
                validation rules passed
              </div>
            </div>
            <div className="rounded-lg border border-[#DCE1E4] bg-white p-2 shadow-xs">
              <div className="font-mono text-base font-bold tabular-nums text-[#C4003B]">
                99.82%
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#3C3E41]">
                cell accuracy
              </div>
            </div>
          </div>
          <div className="font-mono text-[10px] text-[#475569]">
            5,210 raw rows → 5,000 unique → 96 quarantined
          </div>
        </div>
      );

    case 'mozambique-data':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#C4003B]">
              World Bank · 2000–2024
            </span>
            <span className="font-mono text-[10px] font-medium text-[#1E2125]">
              Completed Case Study
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 py-2">
            <div className="rounded-lg border border-[#DCE1E4] bg-white p-2.5 shadow-xs">
              <div className="font-mono text-lg font-bold tabular-nums text-[#C4003B]">
                +12.1%
              </div>
              <div className="text-[11px] text-[#3C3E41]">Internet / yr (2010–24)</div>
            </div>
            <div className="rounded-lg border border-[#DCE1E4] bg-white p-2.5 shadow-xs">
              <div className="font-mono text-lg font-bold tabular-nums text-[#1E2125]">
                +5.1%
              </div>
              <div className="text-[11px] text-[#3C3E41]">GDP / yr (2010–24)</div>
            </div>
          </div>
          <div className="font-mono text-[10px] text-[#475569]">
            11 SQLite queries · 230 Excel formulas · 6 charts
          </div>
        </div>
      );

    case 'market-study':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#C4003B]">
              About the study
            </span>
            <span className="font-mono text-[10px] font-medium text-[#1E2125]">
              Client Deliverable
            </span>
          </div>
          <div className="grid grid-cols-3 items-stretch gap-2 py-2">
            <div className="flex flex-col justify-center rounded-lg border border-[#DCE1E4] bg-white p-2 shadow-xs">
              <div className="font-mono text-base font-bold tabular-nums text-[#C4003B]">
                4
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#3C3E41]">
                markets
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-lg border border-[#DCE1E4] bg-white p-2 shadow-xs">
              <div className="font-mono text-sm font-bold tabular-nums text-[#1E2125]">
                108 + 96
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#3C3E41]">
                sellers + consumers surveyed
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-lg border border-[#DCE1E4] bg-white p-2 shadow-xs">
              <div className="font-mono text-base font-bold tabular-nums text-[#C4003B]">
                10
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#3C3E41]">
                study areas
              </div>
            </div>
          </div>
          <div className="font-mono text-[10px] text-[#475569]">
            DeepQ for GAIN Mozambique · 23 tables · 14 figures
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
          {project.division === 'web' ? (
            <Code2 className="h-9 w-9 text-[#FF014F]" strokeWidth={1.35} />
          ) : (
            <BarChart3 className="h-9 w-9 text-[#FF014F]" strokeWidth={1.35} />
          )}
          <span className="font-mono text-xs text-[#475569]">{project.category}</span>
        </div>
      );
  }
}
