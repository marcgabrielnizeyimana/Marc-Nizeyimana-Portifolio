'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { FolderKanban, Menu, X } from 'lucide-react';
import { PROFILE_DATA } from '@/lib/profile-data';
import { Division } from '@/lib/types';
import { ScrollAssemble } from './motion/InteractiveMotion';

interface NavbarProps {
  activeDivision: Division | 'landing';
  activeNav: 'home' | 'about' | 'contact';
  onGoHome: () => void;
  onNavigateSection: (sectionId: 'about' | 'contact') => void;
  onOpenManager: () => void;
}

export default function Navbar({
  activeDivision,
  activeNav,
  onGoHome,
  onNavigateSection,
  onOpenManager,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const handleHome = () => {
    setMobileOpen(false);
    onGoHome();
  };

  const handleSection = (id: 'about' | 'contact') => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  const navItems: Array<{ id: 'home' | 'about' | 'contact'; label: string; href: string }> = [
    { id: 'home', label: 'Home', href: '#top' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 overflow-x-hidden border-b border-[#DCE1E4] bg-[#ECF0F3]/95">
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#FF014F]"
      />

      <ScrollAssemble direction="top" distance={60}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6 sm:py-3.5">
        {/* Zone 1: Circular Avatar Logo + Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleHome();
          }}
          className="group flex items-center gap-3 whitespace-nowrap shrink-0 font-[family-name:var(--font-outfit)] text-sm font-semibold tracking-tight text-[#1E2125] transition-colors hover:text-[#FF014F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF014F] sm:text-base lg:text-lg"
        >
          <span className="neu-surface-sm relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white p-0.5 transition-transform duration-200 group-hover:scale-105">
            <Image
              src={PROFILE_DATA.photoPath}
              alt="Marc Gabriel Nizeyimana logo"
              width={40}
              height={40}
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-full object-cover object-top"
            />
          </span>
          <span>Marc Gabriel Nizeyimana</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links with animated active underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-medium text-[#3C3E41] md:flex"
        >
          {navItems.map((item) => {
            const isCurrent =
              item.id === 'home'
                ? activeNav === 'home' && activeDivision === 'landing'
                : activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  if (item.id === 'home') handleHome();
                  else handleSection(item.id);
                }}
                className={`relative whitespace-nowrap shrink-0 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF014F] ${
                  isCurrent ? 'text-[#FF014F]' : 'text-[#3C3E41] hover:text-[#FF014F]'
                }`}
              >
                <span>{item.label}</span>
                {isCurrent && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#FF014F]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            onClick={onOpenManager}
            className="neu-surface-sm hidden min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold text-[#FF014F] transition-colors hover:text-[#D90042] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF014F] md:inline-flex"
          >
            <FolderKanban className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Manage Projects</span>
          </motion.button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="neu-surface-sm inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#FF014F] transition-colors md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
        </div>
      </ScrollAssemble>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          aria-label="Mobile navigation"
          className="border-t border-[#DCE1E4] bg-[#ECF0F3] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handleHome}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#1E2125] hover:bg-white/70 hover:text-[#FF014F]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleSection('about')}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#1E2125] hover:bg-white/70 hover:text-[#FF014F]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleSection('contact')}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#1E2125] hover:bg-white/70 hover:text-[#FF014F]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenManager();
              }}
              className="neu-surface-sm mt-2 flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm font-semibold text-[#FF014F]"
            >
              <FolderKanban className="h-4 w-4" strokeWidth={1.5} />
              <span>Manage Projects</span>
            </button>
          </div>
        </motion.nav>
      )}
    </header>
  );
}
