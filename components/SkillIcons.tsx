'use client';

import {
  AudioLines,
  BadgeCheck,
  BarChart3,
  Code2,
  Database,
  FileText,
  Headset,
  Languages,
  MonitorSmartphone,
  Palette,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  FaChartSimple,
  FaCss3Alt,
  FaGithub,
  FaHtml5,
  FaPython,
  FaWordpress,
} from 'react-icons/fa6';
import {
  PiDatabaseFill,
  PiFileSqlFill,
  PiMicrosoftExcelLogoFill,
} from 'react-icons/pi';
import { SiJavascript } from 'react-icons/si';

export function getSkillGroupIcon(id: string) {
  switch (id) {
    case 'web-development':
      return <Code2 className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} aria-hidden="true" />;
    case 'data-analytics':
      return <Database className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} aria-hidden="true" />;
    default:
      return (
        <ShieldCheck className="h-6 w-6 text-[#FF014F]" strokeWidth={1.35} aria-hidden="true" />
      );
  }
}

export function getSkillItemIcon(skill: string) {
  const iconClass = 'h-4 w-4 shrink-0 text-[#FF014F]';

  switch (skill) {
    case 'HTML':
      return <FaHtml5 className={iconClass} aria-hidden="true" />;
    case 'CSS':
      return <FaCss3Alt className={iconClass} aria-hidden="true" />;
    case 'JavaScript':
      return (
        <SiJavascript
          className="h-[14px] w-[14px] shrink-0 text-[#FF014F]"
          aria-hidden="true"
        />
      );
    case 'WordPress':
      return <FaWordpress className={iconClass} aria-hidden="true" />;
    case 'Responsive Design':
      return <MonitorSmartphone className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'GitHub':
      return <FaGithub className={iconClass} aria-hidden="true" />;
    case 'Canva':
      return <Palette className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'SQL':
      return <PiFileSqlFill className={iconClass} aria-hidden="true" />;
    case 'Excel':
      return <PiMicrosoftExcelLogoFill className={iconClass} aria-hidden="true" />;
    case 'Data Cleaning':
      return <Sparkles className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'Data Visualization':
      return <BarChart3 className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'Data Quality & Validation':
      return <ShieldCheck className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'Access':
      return <PiDatabaseFill className={iconClass} aria-hidden="true" />;
    case 'Power BI':
      return <FaChartSimple className={iconClass} aria-hidden="true" />;
    case 'Python':
      return <FaPython className={iconClass} aria-hidden="true" />;
    case 'Data Annotation & Transcription (PT/EN)':
      return <AudioLines className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'Quality Assurance':
      return <BadgeCheck className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'IT Support':
      return <Headset className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'Database Management':
      return <Database className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'Digital Documentation':
      return <FileText className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'Bilingual Communication':
      return <Languages className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'Tools':
      return <Wrench className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Code2 className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}
