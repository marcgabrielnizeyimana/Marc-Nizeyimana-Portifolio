'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import {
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
import DivisionPortalCanvas from './three/DivisionPortalCanvas';

interface LandingPortalsProps {
  webCount: number;
  dataCount: number;
  onSelectDivision: (division: Division) => void;
}

export default function LandingPortals({
  webCount,
  dataCount,
  onSelectDivision,
}: LandingPortalsProps) {
  const [hoveredPortal, setHoveredPortal] = useState<Division | null>(null);

  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12"
    >
      {/* Hero Personal Introduction inspired by clean editorial neumorphic layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial={{ opacity: 1, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8"
        >
          <p className="text-xs font-medium tracking-wider text-[#3C3E41] sm:text-sm">
            Welcome to my portfolio
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1E2125] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
            Hi, I&apos;m{' '}
            <span className="text-[#FF014F]">Marc Gabriel Nizeyimana.</span>
          </h1>

          <p className="mt-3 flex flex-wrap items-center gap-1.5 text-xl font-semibold text-[#1E2125] sm:text-2xl">
            <span>{PROFILE_DATA.headline}</span>
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
              className="inline-block h-6 w-[2px] bg-[#FF014F]"
            />
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3C3E41]">
            {PROFILE_DATA.supportingText}
          </p>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#64748B]">
            {PROFILE_DATA.divisionIntro}
          </p>
        </motion.div>

        {/* Square Neumorphic Social & Focus Icon Tiles (Matching Reference Style) */}
        <motion.div
          initial={{ opacity: 1, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-8 lg:col-span-4 lg:justify-end"
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-[#3C3E41]">
              Find me on
            </p>
            <div className="mt-3 flex items-center gap-3">
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                href={`mailto:${PROFILE_DATA.contact.email}`}
                aria-label="Email Marc Gabriel Nizeyimana"
                className="neu-surface-sm flex h-11 w-11 items-center justify-center rounded-lg text-[#1E2125] transition-colors hover:text-[#FF014F]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.45} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                href={PROFILE_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Marc Gabriel Nizeyimana on LinkedIn"
                className="neu-surface-sm flex h-11 w-11 items-center justify-center rounded-lg text-[#1E2125] transition-colors hover:text-[#FF014F]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.45} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                href={PROFILE_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Marc Gabriel Nizeyimana on GitHub"
                className="neu-surface-sm flex h-11 w-11 items-center justify-center rounded-lg text-[#1E2125] transition-colors hover:text-[#FF014F]"
              >
                <Github className="h-4 w-4" strokeWidth={1.45} />
              </motion.a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-[#3C3E41]">
              Core disciplines
            </p>
            <div className="mt-3 flex items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectDivision('web')}
                aria-label="Jump to Web Development division"
                className="neu-surface-sm flex h-11 w-11 items-center justify-center rounded-lg text-[#FF014F]"
              >
                <Code2 className="h-4 w-4" strokeWidth={1.45} />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectDivision('data')}
                aria-label="Jump to Data Analytics division"
                className="neu-surface-sm flex h-11 w-11 items-center justify-center rounded-lg text-[#FF014F]"
              >
                <BarChart3 className="h-4 w-4" strokeWidth={1.45} />
              </motion.button>
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                href="#about"
                aria-label="Jump to Skills and About"
                className="neu-surface-sm flex h-11 w-11 items-center justify-center rounded-lg text-[#1E2125] hover:text-[#FF014F]"
              >
                <Layers className="h-4 w-4" strokeWidth={1.45} />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Two Interactive 3D Division Portals */}
      <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
        {/* Web Developer Portal */}
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setHoveredPortal('web')}
          onMouseLeave={() => setHoveredPortal(null)}
          className="neu-surface group relative flex flex-col justify-between rounded-2xl p-5 sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-[#FF014F]">
                <Code2 className="h-5 w-5" strokeWidth={1.35} />
                <span>Division 01</span>
              </span>
              <span className="font-mono tabular-nums text-[#64748B]">
                {webCount} Projects
              </span>
            </div>

            {/* 3D Interactive Scene Viewport */}
            <div className="neu-inset mt-4 h-48 w-full overflow-hidden rounded-xl sm:h-56">
              <DivisionPortalCanvas mode="web" hovered={hoveredPortal === 'web'} />
            </div>

            <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#1E2125] sm:text-[1.75rem]">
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
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectDivision('web')}
              className="neu-button-rose inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F] sm:w-auto"
            >
              <span>Explore Web Development</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>

        {/* Data Analyst Portal */}
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setHoveredPortal('data')}
          onMouseLeave={() => setHoveredPortal(null)}
          className="neu-surface group relative flex flex-col justify-between rounded-2xl p-5 sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-[#FF014F]">
                <Database className="h-5 w-5" strokeWidth={1.35} />
                <span>Division 02</span>
              </span>
              <span className="font-mono tabular-nums text-[#64748B]">
                {dataCount} Projects
              </span>
            </div>

            {/* 3D Interactive Scene Viewport */}
            <div className="neu-inset mt-4 h-48 w-full overflow-hidden rounded-xl sm:h-56">
              <DivisionPortalCanvas mode="data" hovered={hoveredPortal === 'data'} />
            </div>

            <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#1E2125] sm:text-[1.75rem]">
              Data Analyst
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#3C3E41] sm:text-[15px]">
              Structured SQL querying, cross-checked Excel modeling, data-quality validation,
              and business intelligence dashboards turning raw datasets into clear decisions.
            </p>

            <p className="mt-3 font-mono text-xs text-[#64748B]">
              Excel · SQL · Power BI · Python · Data Quality Validation
            </p>
          </div>

          <div className="mt-7 pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectDivision('data')}
              className="neu-button-rose inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F] sm:w-auto"
            >
              <span>Explore Data Analytics</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
