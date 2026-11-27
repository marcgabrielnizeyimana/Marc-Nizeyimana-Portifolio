'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Briefcase,
  Code2,
  Database,
  FileText,
  GraduationCap,
  Languages,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE_DATA } from '@/lib/profile-data';

function getSkillGroupIcon(id: string) {
  switch (id) {
    case 'web-development':
      return <Code2 className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    case 'data-analytics':
      return <Database className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
    default:
      return <ShieldCheck className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} />;
  }
}

export default function AboutSection() {
  const [activeSkillTab, setActiveSkillTab] = useState<string>('all');

  const visibleSkillGroups =
    activeSkillTab === 'all'
      ? PROFILE_DATA.skillCategories
      : PROFILE_DATA.skillCategories.filter((cat) => cat.id === activeSkillTab);

  return (
    <section
      id="about"
      className="relative z-10 border-t border-[#DCE1E4] bg-[#ECF0F3] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Academic Summary Column (Neumorphic Pedestal) */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-4"
          >
            <div className="neu-surface overflow-hidden rounded-2xl p-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#E2E8EC]">
                <Image
                  src={PROFILE_DATA.photoPath}
                  alt="Portrait of Marc Gabriel Nizeyimana"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-5 space-y-2 border-t border-[#DCE1E4] pt-4">
                <h3 className="text-base font-bold text-[#1E2125]">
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

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={PROFILE_DATA.cvPdfPath}
                  download="Marc_Gabriel_Nizeyimana_CV.pdf"
                  className="neu-surface-sm mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[#FF014F] transition-colors hover:bg-[#FF014F] hover:text-white"
                >
                  <FileText className="h-4 w-4" strokeWidth={1.5} />
                  <span>Download CV (PDF)</span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Background, Experience, Skills & Certifications Column */}
          <div className="space-y-10 lg:col-span-8">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#FF014F]">
                Features &amp; Background
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1E2125] sm:text-4xl">
                What I Do &amp; Professional Experience
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3C3E41]">
                {PROFILE_DATA.aboutSummary}
              </p>
            </div>

            {/* Interactive Skill Categories */}
            <div>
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

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleSkillGroups.map((group) => (
                  <motion.div
                    key={group.id}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="neu-surface rounded-2xl p-6"
                  >
                    <div className="mb-3">{getSkillGroupIcon(group.id)}</div>
                    <h4 className="text-base font-bold text-[#1E2125]">{group.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                      {group.subtitle}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-[#DCE1E4] pt-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="font-mono text-xs font-medium text-[#3C3E41]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <div className="flex items-center gap-2.5 text-lg font-bold text-[#1E2125]">
                <Briefcase className="h-5 w-5 text-[#FF014F]" strokeWidth={1.45} />
                <h3>Experience</h3>
              </div>

              <div className="mt-4 space-y-4">
                {PROFILE_DATA.experiences.map((exp) => (
                  <motion.div
                    key={exp.role}
                    whileHover={{ y: -3 }}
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
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="neu-surface rounded-2xl p-5 sm:p-6"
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

              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="neu-surface rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#1E2125]">
                  <Award className="h-5 w-5 text-[#FF014F]" strokeWidth={1.45} />
                  <h3>Certifications</h3>
                </div>
                <ul className="mt-3 space-y-2.5 text-xs">
                  {PROFILE_DATA.certifications.map((cert) => (
                    <li key={cert.title}>
                      <div className="font-semibold text-[#1E2125]">{cert.title}</div>
                      <div className="text-[#64748B]">
                        {cert.issuer} · {cert.date}
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
