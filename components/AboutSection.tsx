'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BadgeCheck,
  Briefcase,
  ChevronRight,
  Eye,
  FileText,
  GraduationCap,
  Languages,
} from 'lucide-react';
import { CertificationItem, PROFILE_DATA, SkillCategory } from '@/lib/profile-data';
import AboutResumeVisual3D from './AboutResumeVisual3D';
import { ScrollAssemble, TiltCard } from './motion/InteractiveMotion';
import { getSkillGroupIcon, getSkillItemIcon } from './SkillIcons';

interface AboutSectionProps {
  onSelectCertification?: (certification: CertificationItem) => void;
  onSelectSkillCategory?: (category: SkillCategory) => void;
  onViewCv?: () => void;
}

export default function AboutSection({
  onSelectCertification,
  onSelectSkillCategory,
  onViewCv,
}: AboutSectionProps) {
  const [activeSkillTab, setActiveSkillTab] = useState<string>('all');

  const visibleSkillGroups =
    activeSkillTab === 'all'
      ? PROFILE_DATA.skillCategories
      : PROFILE_DATA.skillCategories.filter((cat) => cat.id === activeSkillTab);

  return (
    <section
      id="about"
      className="relative z-10 overflow-x-hidden border-t border-[#DCE1E4] bg-[#ECF0F3] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Academic Summary Column (Neumorphic Pedestal) */}
          <div className="lg:col-span-4">
            <ScrollAssemble direction="left" distance={120} delay={0}>
              <div
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('button, a')) return;
                  onViewCv?.();
                }}
                className="neu-surface group cursor-pointer overflow-hidden rounded-2xl p-5 transition-shadow hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewCv?.();
                  }}
                  aria-label="Open CV preview"
                  className="block w-full cursor-pointer rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                >
                  <AboutResumeVisual3D />
                </button>

                <div className="mt-5 space-y-2 border-t border-[#DCE1E4] pt-4">
                  <h3 className="text-base font-bold text-[#1E2125] transition-colors group-hover:text-[#FF014F]">
                    {PROFILE_DATA.fullName}
                  </h3>
                  <p className="text-xs font-medium text-[#64748B]">
                    Management Information Systems · Maputo
                  </p>

                  <div className="flex items-center gap-2 pt-1 text-xs text-[#3C3E41]">
                    <Languages className="h-4 w-4 text-[#FF014F]" strokeWidth={1.5} />
                    <span>
                      {PROFILE_DATA.languages
                        .map((l) => `${l.language} (${l.level})`)
                        .join(' · ')}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewCv?.();
                      }}
                      className="neu-button-rose inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                    >
                      <Eye className="h-4 w-4" strokeWidth={1.6} />
                      <span>See CV</span>
                    </motion.button>

                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => e.stopPropagation()}
                      href={PROFILE_DATA.cvPdfPath}
                      download="Marc_Gabriel_Nizeyimana_CV.pdf"
                      className="neu-surface-sm inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#FF014F] transition-colors hover:bg-[#FF014F] hover:text-white"
                    >
                      <FileText className="h-4 w-4" strokeWidth={1.5} />
                      <span>Download CV (PDF)</span>
                    </motion.a>
                  </div>
                </div>
              </div>
            </ScrollAssemble>
          </div>

          {/* Background, Experience, Skills & Certifications Column */}
          <div className="space-y-10 lg:col-span-8">
            <ScrollAssemble direction="top" distance={70} delay={0.05}>
              <p className="text-xs font-medium tracking-wider text-[#FF014F]">
                Features &amp; Background
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1E2125] sm:text-4xl">
                What I Do &amp; Professional Experience
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3C3E41]">
                {PROFILE_DATA.aboutSummary}
              </p>
            </ScrollAssemble>

            {/* Interactive Skill Categories */}
            <div>
              <ScrollAssemble direction="right" distance={80} delay={0.08}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="text-lg font-bold text-[#1E2125]">Technical Skills</h3>

                  <div
                    role="group"
                    aria-label="Filter skill categories"
                    className="neu-surface-sm flex flex-wrap gap-1.5 rounded-xl p-1.5"
                  >
                  <button
                    type="button"
                    onClick={() => setActiveSkillTab('all')}
                    className={`relative min-h-[34px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1 text-xs font-medium transition-colors ${
                      activeSkillTab === 'all'
                        ? 'text-white'
                        : 'text-[#3C3E41] hover:text-[#FF014F]'
                    }`}
                  >
                    {activeSkillTab === 'all' && (
                      <motion.span
                        layoutId="skill-tab-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="neu-button-rose absolute inset-0 rounded-lg"
                      />
                    )}
                    <span className="relative z-10">All</span>
                  </button>

                  {PROFILE_DATA.skillCategories.map((cat) => {
                    const active = activeSkillTab === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveSkillTab(cat.id)}
                        className={`relative min-h-[34px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1 text-xs font-medium transition-colors ${
                          active ? 'text-white' : 'text-[#3C3E41] hover:text-[#FF014F]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="skill-tab-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="neu-button-rose absolute inset-0 rounded-lg"
                          />
                        )}
                        <span className="relative z-10">{cat.title}</span>
                      </button>
                    );
                  })}
                </div>
                </div>
              </ScrollAssemble>

              <motion.div
                layout
                className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {visibleSkillGroups.map((group) => {
                    const cardScrollProps =
                      group.id === 'web-development'
                        ? {
                            direction: 'bottom-left' as const,
                            xOffset: -60,
                            yOffset: 80,
                            delay: 0,
                          }
                        : group.id === 'data-analytics'
                          ? {
                              direction: 'bottom' as const,
                              distance: 100,
                              delay: 0.08,
                            }
                          : {
                              direction: 'bottom-right' as const,
                              xOffset: 60,
                              yOffset: 80,
                              delay: 0.16,
                            };

                    return (
                      <motion.div
                        key={group.id}
                        layout
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="h-full"
                      >
                        <ScrollAssemble {...cardScrollProps} className="h-full">
                          <TiltCard
                            maxTilt={3}
                            hoverY={-5}
                            className="neu-surface h-full rounded-2xl"
                          >
                        <button
                          type="button"
                          onClick={() => onSelectSkillCategory?.(group)}
                          aria-label={`View detailed skills, levels, and proofs for ${group.title}`}
                          className="group flex h-full w-full flex-col justify-between rounded-2xl p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                        >
                          <div className="w-full">
                            <div className="mb-3 flex items-center justify-between gap-2">
                              {getSkillGroupIcon(group.id)}
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF014F]">
                                <span>Level &amp; Proof</span>
                                <ChevronRight
                                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                                  strokeWidth={1.7}
                                />
                              </span>
                            </div>
                            <h4 className="text-base font-bold text-[#1E2125] transition-colors group-hover:text-[#FF014F]">
                              {group.title}
                            </h4>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                              {group.subtitle}
                            </p>
                            <ul className="mt-4 space-y-2 border-t border-[#DCE1E4] pt-3.5">
                              {group.items.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center gap-2.5 font-mono text-xs font-medium text-[#3C3E41]"
                                >
                                  {getSkillItemIcon(item)}
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </button>
                      </TiltCard>
                    </ScrollAssemble>
                    </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Experience */}
            <div>
              <ScrollAssemble direction="top" distance={50} delay={0}>
                <div className="flex items-center gap-2.5 text-lg font-bold text-[#1E2125]">
                  <Briefcase className="h-5 w-5 text-[#FF014F]" strokeWidth={1.45} />
                  <h3>Experience</h3>
                </div>
              </ScrollAssemble>

              <div className="mt-4 space-y-4">
                {PROFILE_DATA.experiences.map((exp, idx) => (
                  <ScrollAssemble
                    key={exp.role}
                    direction={idx % 2 === 0 ? 'left' : 'right'}
                    distance={120}
                    delay={idx * 0.08}
                  >
                    <motion.div
                      whileHover={{ y: -3, x: 3 }}
                      transition={{ duration: 0.18 }}
                      className="neu-surface rounded-2xl p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-bold text-[#1E2125]">{exp.role}</h4>
                        <span className="font-mono text-xs font-medium text-[#FF014F]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#64748B]">
                        {exp.organization} · {exp.location}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-sm text-[#3C3E41]">
                        {exp.highlights.map((h, i) => (
                          <li key={i} className="leading-relaxed">
                            • {h}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </ScrollAssemble>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <ScrollAssemble
                direction="left"
                xOffset={-100}
                yOffset={40}
                delay={0}
                className="h-full"
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  className="neu-surface h-full rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#1E2125]">
                    <GraduationCap className="h-5 w-5 text-[#FF014F]" strokeWidth={1.45} />
                    <h3>Education</h3>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#1E2125]">
                    {PROFILE_DATA.education.degree}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {PROFILE_DATA.education.institution} · {PROFILE_DATA.education.period}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#3C3E41]">
                    Coursework: {PROFILE_DATA.education.coursework.join(', ')}
                  </p>
                </motion.div>
              </ScrollAssemble>

              <ScrollAssemble
                direction="right"
                xOffset={100}
                yOffset={40}
                delay={0.08}
                className="h-full"
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  className="neu-surface h-full rounded-2xl p-5 sm:p-6"
                >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#1E2125]">
                    <Award className="h-5 w-5 text-[#FF014F]" strokeWidth={1.45} />
                    <h3>Certifications</h3>
                  </div>
                  <span className="text-[11px] font-medium text-[#64748B]">
                    Certificate &amp; badge proofs
                  </span>
                </div>
                <ul className="mt-3 space-y-2.5 text-xs">
                  {PROFILE_DATA.certifications.map((cert) => (
                    <li key={cert.id}>
                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => onSelectCertification?.(cert)}
                        aria-label={`View certificate and badge proofs for ${cert.title}`}
                        className="neu-surface-sm group flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F]"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-[#1E2125] transition-colors group-hover:text-[#FF014F]">
                            {cert.title}
                          </div>
                          <div className="mt-0.5 text-[#64748B]">
                            {cert.issuer} · {cert.date}
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#FF014F]">
                          <BadgeCheck className="h-4 w-4" strokeWidth={1.5} />
                          <span className="hidden sm:inline">2 Proofs</span>
                          <ChevronRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                            strokeWidth={1.6}
                          />
                        </span>
                      </motion.button>
                    </li>
                  ))}
                </ul>
              </motion.div>
              </ScrollAssemble>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
