export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const PROFILE_DATA = {
  fullName: 'Marc Gabriel Nizeyimana',
  headline: 'Web Developer & Data Analyst',
  heroGreeting: "Hi, I'm Marc Gabriel Nizeyimana.",
  supportingText:
    'I build digital experiences, develop practical solutions, and transform data into meaningful insights.',
  divisionIntro:
    'This portfolio is organized into two dedicated divisions—Web Development and Data Analytics—so recruiters, clients, and collaborators can explore each discipline in depth.',
  photoPath: '/assets/aistudio/dBzoI_3013f197.jpg',
  cvPdfPath: '/assets/aistudio/Marc_Gabriel_Nizeyimana_2debbf18.pdf',
  contact: {
    email: 'marcgabrielnizeyimana@gmail.com',
    linkedin: 'https://www.linkedin.com/in/marcgabrielnizeyimana',
    github: 'https://github.com/marcgabrielnizeyimana',
  },
  aboutSummary:
    'Professional with a background in Computer Science Management (studying Management Information Systems at Universidade Wutivi, Maputo) and hands-on experience spanning web development, IT support, bilingual data annotation, and structured data analysis.',
  education: {
    degree: "Bachelor's Degree in Management Information Systems",
    institution: 'Universidade Wutivi, Maputo',
    period: '2021 – Present',
    coursework: ['Databases', 'Web Development', 'Information Systems', 'IT Management'],
  },
  languages: [
    { language: 'Portuguese', level: 'Native' },
    { language: 'English', level: 'Fluent (C1)' },
  ],
  experiences: [
    {
      role: 'Data Annotator (Portuguese / English)',
      organization: 'Data Plus (Contractor)',
      period: 'Apr 2026 – Present',
      location: 'Remote',
      highlights: [
        'Transcribe and validate bilingual (Portuguese/English) audio for healthcare research against detailed project specifications.',
        'Review each transcript for accuracy, formatting, and completeness before submission.',
        'Handle sensitive medical data under strict confidentiality and privacy protocols.',
      ],
    },
    {
      role: 'IT Support Specialist (Freelance)',
      organization: 'Independent Practice',
      period: 'Mar 2022 – Present',
      location: 'Remote & On-site',
      highlights: [
        'Support 30+ clients, resolving software configuration issues and system errors.',
        'Troubleshoot hardware and software problems and guide non-technical users step by step.',
        'Install operating systems, deploy software, and run routine maintenance while prioritizing support tickets.',
      ],
    },
  ] as ExperienceItem[],
  certifications: [
    {
      title: 'Data Analytics Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Nov 2026',
    },
    {
      title: 'Introduction to Data Science',
      issuer: 'Cisco Networking Academy',
      date: 'Nov 2026',
    },
    {
      title: 'Amplify Your Critical Thinking with Generative AI',
      issuer: 'LinkedIn Learning',
      date: 'Aug 2026',
    },
  ] as CertificationItem[],
  skillCategories: [
    {
      id: 'web-development',
      title: 'Web Development',
      subtitle: 'Front-end interfaces, responsive layouts, and CMS implementation',
      items: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
    },
    {
      id: 'data-analytics',
      title: 'Data Analytics',
      subtitle: 'Structured querying, spreadsheet modeling, and business intelligence',
      items: ['Excel', 'SQL', 'Power BI', 'Python'],
    },
    {
      id: 'other-skills',
      title: 'Other Skills',
      subtitle: 'Operational reliability, validation, and systems support',
      items: [
        'Database Management',
        'IT Support',
        'Data Processing',
        'Quality Assurance',
        'Digital Documentation',
      ],
    },
  ] as SkillCategory[],
};
