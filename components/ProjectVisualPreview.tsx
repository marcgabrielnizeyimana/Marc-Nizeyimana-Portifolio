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

    case 'sales-bi':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              Sales BI Model
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">Concept Schema</span>
          </div>
          <div className="flex h-24 items-end gap-2 px-1 pt-2">
            {[36, 52, 48, 70, 62, 84, 78, 92].map((pct, i) => (
              <div
                key={i}
                style={{ height: `${pct}%` }}
                className={`flex-1 rounded-t ${
                  i >= 5 ? 'bg-[#FF014F]' : 'bg-[#334155]/70'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[#64748B]">
            <span>Revenue Trend</span>
            <span>Regional Mix</span>
            <span>SKU Margin</span>
          </div>
        </div>
      );

    case 'healthcare-bi':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              Healthcare Dataset Schema
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">Admissions &amp; QA</span>
          </div>
          <svg viewBox="0 0 260 90" className="h-24 w-full" aria-hidden="true">
            <polyline
              fill="none"
              stroke="#FF014F"
              strokeWidth="2.5"
              points="10,68 45,54 80,60 115,36 150,42 185,22 220,30 250,18"
            />
            <polyline
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              strokeDasharray="4 4"
              points="10,76 45,70 80,66 115,58 150,52 185,48 220,44 250,40"
            />
          </svg>
          <div className="flex justify-between font-mono text-[10px] text-[#64748B]">
            <span>Encounter QA</span>
            <span>Admissions Flow</span>
          </div>
        </div>
      );

    case 'churn-bi':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              Cohort Retention Curve
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">SQL · Python</span>
          </div>
          <svg viewBox="0 0 260 90" className="h-24 w-full" aria-hidden="true">
            <path
              d="M 10 16 Q 75 22, 130 46 T 250 74"
              fill="none"
              stroke="#FF014F"
              strokeWidth="2.5"
            />
            <path
              d="M 10 16 Q 90 18, 155 32 T 250 48"
              fill="none"
              stroke="#334155"
              strokeWidth="2"
            />
          </svg>
          <div className="flex justify-between font-mono text-[10px] text-[#64748B]">
            <span>Tenure Cohorts</span>
            <span>Attrition Signals</span>
          </div>
        </div>
      );

    case 'finance-bi':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              FP&amp;A Variance Matrix
            </span>
            <span className="font-mono text-[10px] text-[#64748B]">Excel · SQL · BI</span>
          </div>
          <div className="space-y-2 py-2 font-mono text-[11px]">
            {[
              { label: 'Revenue Structure', a: 'w-4/5', b: 'bg-[#FF014F]' },
              { label: 'Operating Expense', a: 'w-3/5', b: 'bg-[#334155]' },
              { label: 'Net Margin Check', a: 'w-1/2', b: 'bg-[#64748B]' },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="text-[#1E2125]">{item.label}</div>
                <div className="h-2 w-full rounded bg-[#DCE1E4]">
                  <div className={`h-2 rounded ${item.a} ${item.b}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="h-1 w-1/3 rounded bg-[#DCE1E4]" />
        </div>
      );

    case 'mozambique-data':
      return (
        <div className="flex h-full w-full flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-[#DCE1E4] pb-2">
            <span className="font-mono text-[11px] font-medium text-[#FF014F]">
              World Bank · 2000–2024
            </span>
            <span className="font-mono text-[10px] font-medium text-[#1E2125]">
              Verified CV Study
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 py-2">
            <div className="rounded-lg border border-[#DCE1E4] bg-white p-2.5 shadow-xs">
              <div className="font-mono text-lg font-bold tabular-nums text-[#FF014F]">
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
          <div className="font-mono text-[10px] text-[#64748B]">
            11 SQLite queries · 230 Excel formulas · 6 charts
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
          <span className="font-mono text-xs text-[#64748B]">{project.category}</span>
        </div>
      );
  }
}
