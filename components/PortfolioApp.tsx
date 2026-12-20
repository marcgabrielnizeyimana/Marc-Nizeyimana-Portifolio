'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CertificationItem, PROFILE_DATA, SkillCategory } from '@/lib/profile-data';
import { findProjectByHash } from '@/lib/projects-logic';
import { Division, Project, ProjectAssetAvailabilityMap } from '@/lib/types';
import AboutSection from './AboutSection';
import CertificationModal from './CertificationModal';
import ContactSection from './ContactSection';
import CvViewerModal from './CvViewerModal';
import DivisionWorkspace from './DivisionWorkspace';
import LandingPortals from './LandingPortals';
import Navbar from './Navbar';
import ProjectDetailModal from './ProjectDetailModal';
import ProjectManagerModal from './ProjectManagerModal';
import SkillDetailModal from './SkillDetailModal';
import AmbientParticlesCanvas from './three/AmbientParticlesCanvas';

interface PortfolioAppProps {
  initialProjects: Project[];
  initialView?: 'landing' | Division;
  assetAvailability?: ProjectAssetAvailabilityMap;
}

export default function PortfolioApp({
  initialProjects,
  initialView = 'landing',
  assetAvailability = {},
}: PortfolioAppProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [activeView, setActiveView] = useState<'landing' | Division>(initialView);
  const [activeNav, setActiveNav] = useState<'home' | 'about' | 'contact'>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertification, setSelectedCertification] =
    useState<CertificationItem | null>(null);
  const [selectedSkillCategory, setSelectedSkillCategory] =
    useState<SkillCategory | null>(null);
  const [cvViewerOpen, setCvViewerOpen] = useState(false);
  const [managerOpen, setManagerOpen] = useState(false);

  // Sync modal & division from URL #project-id hash (deep-linking support)
  useEffect(() => {
    const syncFromHash = () => {
      const matched = findProjectByHash(projects, window.location.hash);
      if (matched) {
        setActiveView(matched.division);
        setSelectedProject(matched);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [projects]);

  useEffect(() => {
    const onScroll = () => {
      const contactEl = document.getElementById('contact');
      const aboutEl = document.getElementById('about');
      const y = window.scrollY + 180;

      if (contactEl && y >= contactEl.offsetTop) {
        setActiveNav('contact');
      } else if (aboutEl && y >= aboutEl.offsetTop) {
        setActiveNav('about');
      } else {
        setActiveNav('home');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const syncUrlDivision = useCallback((nextView: 'landing' | Division) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (nextView === 'landing') {
      url.searchParams.delete('division');
    } else {
      url.searchParams.set('division', nextView);
    }
    window.history.replaceState({}, '', url.toString());
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('division', project.division);
      url.hash = project.id;
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (typeof window !== 'undefined' && window.location.hash) {
      const url = new URL(window.location.href);
      url.hash = '';
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const handleSelectDivision = useCallback(
    (division: Division) => {
      setActiveView(division);
      setActiveNav('home');
      syncUrlDivision(division);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [syncUrlDivision]
  );

  const handleGoHome = useCallback(() => {
    setActiveView('landing');
    setActiveNav('home');
    syncUrlDivision('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [syncUrlDivision]);

  const handleNavigateSection = useCallback((sectionId: 'about' | 'contact') => {
    setActiveNav(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const webCount = useMemo(
    () => projects.filter((p) => p.division === 'web').length,
    [projects]
  );
  const dataCount = useMemo(
    () => projects.filter((p) => p.division === 'data').length,
    [projects]
  );

  return (
    <div
      className="relative min-h-screen bg-[#ECF0F3] text-[#3C3E41]"
      data-active-view={activeView}
    >
      <AmbientParticlesCanvas />

      <Navbar
        activeDivision={activeView}
        activeNav={activeNav}
        onGoHome={handleGoHome}
        onNavigateSection={handleNavigateSection}
        onOpenManager={() => setManagerOpen(true)}
      />

      <main className="relative z-10 overflow-x-hidden">
        <div className="relative">
          <AnimatePresence mode="popLayout" initial={false}>
            {activeView === 'landing' ? (
              <motion.div
                key="view-landing"
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <LandingPortals
                  webCount={webCount}
                  dataCount={dataCount}
                  onSelectDivision={handleSelectDivision}
                />
              </motion.div>
            ) : (
              <motion.div
                key={`view-${activeView}`}
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <DivisionWorkspace
                  division={activeView}
                  projects={projects}
                  onBackToLanding={handleGoHome}
                  onSwitchDivision={handleSelectDivision}
                  onSelectProject={handleSelectProject}
                  onOpenManagerForDivision={() => setManagerOpen(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AboutSection
          onSelectCertification={setSelectedCertification}
          onSelectSkillCategory={setSelectedSkillCategory}
          onViewCv={() => setCvViewerOpen(true)}
        />
        <ContactSection />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="relative z-10 border-t border-[#DCE1E4] bg-[#E5E9EE] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#64748B] sm:flex-row sm:items-center sm:px-6">
          <div>
            © {new Date().getFullYear()} {PROFILE_DATA.fullName}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-6 font-medium">
            <button
              type="button"
              onClick={handleGoHome}
              className="transition-colors hover:text-[#FF014F]"
            >
              Divisions
            </button>
            <button
              type="button"
              onClick={() => handleSelectDivision('web')}
              className="transition-colors hover:text-[#FF014F]"
            >
              Web Development
            </button>
            <button
              type="button"
              onClick={() => handleSelectDivision('data')}
              className="transition-colors hover:text-[#FF014F]"
            >
              Data Analytics
            </button>
            <button
              type="button"
              onClick={() => setManagerOpen(true)}
              className="transition-colors hover:text-[#FF014F]"
            >
              Manage Projects
            </button>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        key={selectedProject?.id ?? 'project-closed'}
        project={selectedProject}
        divisionProjects={projects}
        assetAvailability={
          selectedProject ? assetAvailability[selectedProject.id] : undefined
        }
        onSelectProject={handleSelectProject}
        onClose={handleCloseProject}
      />

      <CertificationModal
        key={selectedCertification?.id ?? 'cert-closed'}
        certification={selectedCertification}
        onClose={() => setSelectedCertification(null)}
      />

      <SkillDetailModal
        key={selectedSkillCategory?.id ?? 'skill-closed'}
        category={selectedSkillCategory}
        onClose={() => setSelectedSkillCategory(null)}
        onNavigateDivision={handleSelectDivision}
      />

      <CvViewerModal
        key={cvViewerOpen ? 'cv-open' : 'cv-closed'}
        isOpen={cvViewerOpen}
        onClose={() => setCvViewerOpen(false)}
      />

      {managerOpen && (
        <ProjectManagerModal
          key={activeView === 'data' ? 'data' : 'web'}
          isOpen={managerOpen}
          defaultDivision={activeView === 'data' ? 'data' : 'web'}
          projects={projects}
          onClose={() => setManagerOpen(false)}
          onProjectsUpdated={(updated) => {
            setProjects(updated);
            if (selectedProject) {
              const refreshed = updated.find((p) => p.id === selectedProject.id) || null;
              setSelectedProject(refreshed);
            }
          }}
        />
      )}
    </div>
  );
}
