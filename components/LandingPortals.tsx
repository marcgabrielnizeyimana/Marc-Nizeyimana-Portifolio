'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Code2,
  Database,
  Github,
  Layers,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE_DATA } from '@/lib/profile-data';
import { Division } from '@/lib/types';
import { KineticCounter, ScrollAssemble, TiltCard } from './motion/InteractiveMotion';
import HeroPortrait3D from './HeroPortrait3D';
import WebPortalVisual from './WebPortalVisual';

interface LandingPortalsProps {
  webCount: number;
  dataCount: number;
  onSelectDivision: (division: Division) => void;
}

const KINETIC_ROLES = [
  'Responsive UI & Digital Platforms',
  'SQL, Excel & BI Dashboards',
  'React, TypeScript & Data QA',
];

export default function LandingPortals({
  webCount,
  dataCount,
  onSelectDivision,
}: LandingPortalsProps) {
  const [hoveredPortal, setHoveredPortal] = useState<Division | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % KINETIC_ROLES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  const scrollToDivisions = () => {
    const el = document.getElementById('divisions-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="relative z-10">
      {/* Full-Width Dynamic Background Video Hero with Overlaid Letters & Portrait */}
      <section className="relative overflow-hidden border-b border-[#DCE1E4] bg-[#060A14]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover opacity-80"
        >
          <source
            src="/assets/aistudio/FundedFirm___The_Prop_Firm_Built_for_Serious_Traders_bd443f56.mp4"
            type="video/mp4"
          />
        </video>

        {/* Legibility Gradient Scrim & Subtle Crimson Ambient Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060A14]/92 via-[#060A14]/75 to-[#060A14]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A14]/90 via-transparent to-[#060A14]/50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FF014F]/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Hero Typography Layered Over Video */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-7">
              <div>
                <ScrollAssemble direction="left" distance={100} delay={0}>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300 sm:text-sm">
                    Welcome to my portfolio
                  </p>

                  <h1 className="mt-3 text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
                    Hi, I&apos;m{' '}
                    <span className="text-[#FF014F]">Marc Gabriel Nizeyimana.</span>
                  </h1>
                </ScrollAssemble>

                <ScrollAssemble direction="left" distance={100} delay={0.06}>
                  {/* Primary Role Subtitle (Always Full Contrast) + Kinetic Specialty */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="flex items-center gap-1.5 text-xl font-semibold text-white sm:text-2xl">
                      <span>{PROFILE_DATA.headline}</span>
                      <motion.span
                        aria-hidden="true"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1.05, repeat: Infinity, ease: 'linear' }}
                        className="inline-block h-6 w-[2.5px] bg-[#FF014F]"
                      />
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={KINETIC_ROLES[roleIndex]}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="font-mono text-xs font-medium tracking-wide text-[#FF5C8D] sm:text-sm"
                      >
                        · {KINETIC_ROLES[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100">
                    {PROFILE_DATA.supportingText}
                  </p>

                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
                    {PROFILE_DATA.divisionIntro}
                  </p>
                </ScrollAssemble>
              </div>

              {/* Hero Action Buttons + Icon Tiles Over Video */}
              <div className="space-y-6 pt-1">
                <ScrollAssemble direction="left" distance={100} delay={0.12}>
                  <div className="flex flex-wrap items-center gap-3.5">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSelectDivision('web')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF014F] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#FF014F]/30 transition-colors hover:bg-[#D90042] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                    >
                      <Code2 className="h-4 w-4" strokeWidth={1.6} />
                      <span>Explore Web Development</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSelectDivision('data')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FF014F] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                    >
                      <BarChart3 className="h-4 w-4 text-[#FF014F]" strokeWidth={1.6} />
                      <span>Explore Data Analytics</span>
                    </motion.button>
                  </div>
                </ScrollAssemble>

                <ScrollAssemble direction="left" distance={100} delay={0.18}>
                  <div className="flex flex-wrap items-start gap-8 sm:gap-12">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300">
                        Find me on
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <motion.a
                          whileHover={{ y: -4, scale: 1.06 }}
                          whileTap={{ scale: 0.95 }}
                          href={`mailto:${PROFILE_DATA.contact.email}`}
                          aria-label="Email Marc Gabriel Nizeyimana"
                          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0D1322]/80 text-white transition-colors hover:border-[#FF014F] hover:text-[#FF014F]"
                        >
                          <Mail className="h-4 w-4" strokeWidth={1.5} />
                        </motion.a>
                        <motion.a
                          whileHover={{ y: -4, scale: 1.06 }}
                          whileTap={{ scale: 0.95 }}
                          href={PROFILE_DATA.contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Marc Gabriel Nizeyimana on LinkedIn"
                          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0D1322]/80 text-white transition-colors hover:border-[#FF014F] hover:text-[#FF014F]"
                        >
                          <Linkedin className="h-4 w-4" strokeWidth={1.5} />
                        </motion.a>
                        <motion.a
                          whileHover={{ y: -4, scale: 1.06 }}
                          whileTap={{ scale: 0.95 }}
                          href={PROFILE_DATA.contact.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Marc Gabriel Nizeyimana on GitHub"
                          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0D1322]/80 text-white transition-colors hover:border-[#FF014F] hover:text-[#FF014F]"
                        >
                          <Github className="h-4 w-4" strokeWidth={1.5} />
                        </motion.a>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300">
                        Core disciplines
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <motion.button
                          type="button"
                          whileHover={{ y: -4, scale: 1.06 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => onSelectDivision('web')}
                          aria-label="Jump to Web Development division"
                          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0D1322]/80 text-[#FF014F] transition-colors hover:border-[#FF014F]"
                        >
                          <Code2 className="h-4 w-4" strokeWidth={1.5} />
                        </motion.button>
                        <motion.button
                          type="button"
                          whileHover={{ y: -4, scale: 1.06 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => onSelectDivision('data')}
                          aria-label="Jump to Data Analytics division"
                          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0D1322]/80 text-[#FF014F] transition-colors hover:border-[#FF014F]"
                        >
                          <BarChart3 className="h-4 w-4" strokeWidth={1.5} />
                        </motion.button>
                        <motion.a
                          whileHover={{ y: -4, scale: 1.06 }}
                          whileTap={{ scale: 0.95 }}
                          href="#about"
                          aria-label="Jump to Skills and About"
                          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0D1322]/80 text-white transition-colors hover:border-[#FF014F] hover:text-[#FF014F]"
                        >
                          <Layers className="h-4 w-4" strokeWidth={1.5} />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </ScrollAssemble>
              </div>
            </div>

            {/* Hero Right-Side Borderless 3D Portrait Showcase */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <ScrollAssemble
                direction="right"
                distance={100}
                delay={0.08}
                className="w-full"
              >
                <HeroPortrait3D />
              </ScrollAssemble>
            </div>
          </div>

          {/* Animated Scroll Cue */}
          <ScrollAssemble direction="bottom" distance={50} delay={0.14}>
            <div className="mt-10 flex justify-center">
              <motion.button
                type="button"
                onClick={scrollToDivisions}
                animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0D1322]/75 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF014F] hover:text-white"
              >
                <span>Select Professional Division</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.7} />
              </motion.button>
            </div>
          </ScrollAssemble>
        </div>
      </section>

      {/* Two Interactive 3D Division Portals on Light Neumorphic Canvas */}
      <div className="w-full overflow-x-hidden">
        <section
          id="divisions-grid"
          className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-14"
        >
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
            {/* Web Developer Portal */}
            <ScrollAssemble direction="left" distance={120} delay={0} className="h-full">
              <TiltCard
                maxTilt={3.5}
                hoverY={-6}
                onMouseEnter={() => setHoveredPortal('web')}
                onMouseLeave={() => setHoveredPortal(null)}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('button, a')) return;
                  onSelectDivision('web');
                }}
                className="neu-surface group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl p-5 transition-shadow hover:shadow-lg sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#FF014F]">
                      <Code2 className="h-5 w-5" strokeWidth={1.35} />
                      <span>Division 01</span>
                    </span>
                    <span className="font-mono tabular-nums text-[#64748B]">
                      <KineticCounter value={webCount} /> Projects
                    </span>
                  </div>

                  {/* 3D Interactive Scene Viewport */}
                  <div className="neu-inset mt-4 h-56 w-full overflow-hidden rounded-xl sm:h-64">
                    <WebPortalVisual hovered={hoveredPortal === 'web'} />
                  </div>

                  <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#1E2125] transition-colors group-hover:text-[#FF014F] sm:text-[1.75rem]">
                    Web Developer
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#3C3E41] sm:text-[15px]">
                    Responsive corporate platforms, service portals, and interactive React &amp;
                    TypeScript interfaces engineered with clean semantic markup and modern UI
                    architecture.
                  </p>

                  <p className="mt-3 font-mono text-xs text-[#64748B]">
                    HTML · CSS · JavaScript · WordPress · React · TypeScript
                  </p>
                </div>

                <div className="mt-7 pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDivision('web');
                    }}
                    className="neu-button-rose inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F] sm:w-auto"
                  >
                    <span>Explore Web Development</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </div>
              </TiltCard>
            </ScrollAssemble>

            {/* Data Analyst Portal */}
            <ScrollAssemble direction="right" distance={120} delay={0.08} className="h-full">
              <TiltCard
                maxTilt={3.5}
                hoverY={-6}
                onMouseEnter={() => setHoveredPortal('data')}
                onMouseLeave={() => setHoveredPortal(null)}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('button, a')) return;
                  onSelectDivision('data');
                }}
                className="neu-surface group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl p-5 transition-shadow hover:shadow-lg sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#FF014F]">
                      <Database className="h-5 w-5" strokeWidth={1.35} />
                      <span>Division 02</span>
                    </span>
                    <span className="font-mono tabular-nums text-[#64748B]">
                      <KineticCounter value={dataCount} /> Projects
                    </span>
                  </div>

                  {/* 3D Interactive Scene Viewport */}
                  <div className="neu-inset mt-4 h-56 w-full overflow-hidden rounded-xl sm:h-64">
                    <WebPortalVisual
                      hovered={hoveredPortal === 'data'}
                      imagePath="/assets/aistudio/download__3_.jpeg_eaa2b7b9_2K_c75ed23a.jpg"
                      alt="Data Analyst — Analyze. Insight. Decide."
                      testId="data-portal-3d-visual"
                      accent="data"
                    />
                  </div>

                  <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#1E2125] transition-colors group-hover:text-[#FF014F] sm:text-[1.75rem]">
                    Data Analyst
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#3C3E41] sm:text-[15px]">
                    Structured SQL querying, cross-checked Excel modeling, data-quality
                    validation, and business intelligence dashboards turning raw datasets into
                    clear decisions.
                  </p>

                  <p className="mt-3 font-mono text-xs text-[#64748B]">
                    Excel · SQL · Power BI · Python · Data Quality Validation
                  </p>
                </div>

                <div className="mt-7 pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDivision('data');
                    }}
                    className="neu-button-rose inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F] sm:w-auto"
                  >
                    <span>Explore Data Analytics</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </div>
              </TiltCard>
            </ScrollAssemble>
          </div>
        </section>
      </div>
    </div>
  );
}
