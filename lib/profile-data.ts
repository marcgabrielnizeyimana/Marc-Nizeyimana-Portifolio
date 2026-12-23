export type SkillLevel = 'Advanced' | 'Proficient' | 'Working knowledge' | 'Learning';

export interface SkillDetailItem {
  skill: string;
  level: SkillLevel;
  proof: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  intro: string;
  items: string[];
  details: SkillDetailItem[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CertificationProof {
  id: string;
  label: string;
  subtitle: string;
  previewImagePath: string;
  pdfPath: string;
  certificateId?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  proofs: CertificationProof[];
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
  cvPdfPath: '/assets/aistudio/Marc_G_Nizeyimana_Resume_123dca35.pdf',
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
      id: 'data-analytics-essentials',
      title: 'Data Analytics Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Nov 2026',
      proofs: [
        {
          id: 'dae-certificate',
          label: 'Official Certificate',
          subtitle: 'Awarded Nov 05, 2026 · Cisco Networking Academy',
          previewImagePath: '/assets/cert-proofs/data-analytics-cert.png',
          pdfPath:
            '/assets/aistudio/Data_Analytics_Essentials_certificate_marcgabrielnizeyimana-gmail-com_65100e89-ebf4-48b5-9ee5-c228f4fb87e2_d517f2cf.pdf',
          certificateId: '65100e89-ebf4-48b5-9ee5-c228f4fb87e2',
        },
        {
          id: 'dae-badge',
          label: 'Verified Badge & Outcomes',
          subtitle: 'Cisco Verified Digital Badge + QR & Proficiencies',
          previewImagePath: '/assets/cert-proofs/data-analytics-badge.png',
          pdfPath:
            '/assets/aistudio/DataAnalyticsEssentialsUpdate20261105-20-8wjesp_c10e94ef.pdf',
        },
      ],
    },
    {
      id: 'introduction-to-data-science',
      title: 'Introduction to Data Science',
      issuer: 'Cisco Networking Academy',
      date: 'Nov 2026',
      proofs: [
        {
          id: 'ids-certificate',
          label: 'Official Certificate',
          subtitle: 'Awarded Nov 05, 2026 · Cisco Networking Academy',
          previewImagePath: '/assets/cert-proofs/intro-data-science-cert.png',
          pdfPath:
            '/assets/aistudio/Introduction_to_Data_Science_certificate_marcgabrielnizeyimana-gmail-com_a1fa2c74-70fd-4f45-a22d-d85112e2a8e8_cf6d3ac0.pdf',
          certificateId: 'a1fa2c74-70fd-4f45-a22d-d85112e2a8e8',
        },
        {
          id: 'ids-badge',
          label: 'Verified Badge & Outcomes',
          subtitle: 'Cisco Verified Digital Badge + QR & Proficiencies',
          previewImagePath: '/assets/cert-proofs/intro-data-science-badge.png',
          pdfPath:
            '/assets/aistudio/IntrotoDataScienceUpdate20261105-20-zifdqu_917351fb.pdf',
        },
      ],
    },
    {
      id: 'amplify-critical-thinking-genai',
      title: 'Amplify Your Critical Thinking with Generative AI',
      issuer: 'LinkedIn Learning',
      date: 'Aug 2026',
      proofs: [
        {
          id: 'genai-certificate',
          label: 'LinkedIn Learning Certificate',
          subtitle: 'Completed Aug 10, 2026 · Course Completion Seal',
          previewImagePath: '/assets/cert-proofs/genai-linkedin-cert.png',
          pdfPath:
            '/assets/aistudio/CertificateOfCompletion_Amplify_Your_Critical_Thinking_with_Generative_AI__1__349609d9.pdf',
          certificateId: 'a6f8c5233f9d4f1fbeb58cad04b8079477ef3065d39be65d06f3517cb2028698',
        },
        {
          id: 'genai-badge',
          label: 'PMI® Credential & Badges',
          subtitle: 'PMI Authorized Training Partner Badge + 1.00 PDU',
          previewImagePath: '/assets/cert-proofs/genai-pmi-badge.png',
          pdfPath:
            '/assets/aistudio/CertificateOfCompletion_Amplify_Your_Critical_Thinking_with_Generative_AI__2__75604646.pdf',
          certificateId: '2be2ad934259086b2d50aac0439f9b821382927b81f3b47be7f02ba4b61a36b9',
        },
      ],
    },
  ] as CertificationItem[],
  skillCategories: [
    {
      id: 'web-development',
      title: 'Web Development',
      subtitle: 'Front-end interfaces, responsive layouts, and CMS implementation',
      intro:
        'I build clean, fast and responsive websites with HTML, CSS and JavaScript, and deliver CMS-based sites with WordPress. My IT support background means I think about the people who will use and maintain the site, not only how it looks.',
      items: [
        'HTML',
        'CSS',
        'JavaScript',
        'WordPress',
        'Responsive Design',
        'GitHub',
        'Canva',
      ],
      details: [
        {
          skill: 'HTML',
          level: 'Proficient',
          proof: 'Semantic structure and accessible markup across responsive web interfaces.',
        },
        {
          skill: 'CSS',
          level: 'Proficient',
          proof: 'Responsive layouts (Flexbox/Grid), custom neumorphic styling, and clean typography without templates.',
          linkLabel: 'View Web Projects',
          linkHref: '/?division=web',
        },
        {
          skill: 'JavaScript',
          level: 'Working knowledge',
          proof: 'Interactive components on this portfolio (clickable skill breakdowns, division filters, and modal menus).',
          linkLabel: 'GitHub Repository',
          linkHref: 'https://github.com/marcgabrielnizeyimana',
        },
        {
          skill: 'WordPress',
          level: 'Proficient',
          proof: 'Theme setup, plugin configuration, and structured content layouts for business and service websites.',
        },
        {
          skill: 'Responsive Design',
          level: 'Proficient',
          proof: 'This portfolio adapts smoothly from mobile phone screens to widescreen desktop displays.',
          linkLabel: 'Explore Live Portfolio',
          linkHref: '/',
        },
        {
          skill: 'GitHub',
          level: 'Working knowledge',
          proof: 'Public profile with documented projects and READMEs used to version and publish my work.',
          linkLabel: 'github.com/marcgabrielnizeyimana',
          linkHref: 'https://github.com/marcgabrielnizeyimana',
        },
        {
          skill: 'Canva',
          level: 'Proficient',
          proof: 'Graphics, brand compositions, and layouts for social media and visual presentation material.',
        },
      ],
    },
    {
      id: 'data-analytics',
      title: 'Data Analytics',
      subtitle: 'Structured querying, spreadsheet modeling, and business intelligence',
      intro:
        "I turn messy data into answers people can trust. I clean it, query it with SQL, model it in Excel and present it in clear charts. Two end-to-end case studies are public on my GitHub: one on Mozambique's digital economy and one on cleaning a dirty orders dataset. Both are reproducible, with the SQL, the Excel workbook and a written report. I am also expanding into Power BI and Python.",
      items: [
        'SQL',
        'Excel',
        'Data Cleaning',
        'Data Visualization',
        'Data Quality & Validation',
        'Access',
        'Power BI',
        'Python',
      ],
      details: [
        {
          skill: 'SQL',
          level: 'Proficient',
          proof:
            '11 analysis queries in the Mozambique study. 12 profiling queries plus a full cleaning pipeline (CTEs, window functions, validation rules) in the data-cleaning study.',
        },
        {
          skill: 'Excel',
          level: 'Proficient',
          proof:
            'Workbooks with ~230 and ~10,000 live formulas, 0 errors, cross-checked against the SQL results.',
        },
        {
          skill: 'Data Cleaning',
          level: 'Proficient',
          proof:
            'Cleaned 5,210 raw orders into 4,904 validated rows. 14/14 validation rules pass and 99.82% cell accuracy against a known answer key.',
        },
        {
          skill: 'Data Visualization',
          level: 'Working knowledge',
          proof: '10 + 9 analytical charts across the two written case-study reports.',
          linkLabel: 'View Case Studies',
          linkHref: 'https://github.com/marcgabrielnizeyimana',
        },
        {
          skill: 'Data Quality & Validation',
          level: 'Proficient',
          proof:
            'The same pipeline: rules, quarantine of invalid rows and a log of every fix. It also matches my daily QA work.',
        },
        {
          skill: 'Access',
          level: 'Working knowledge',
          proof:
            'Database fundamentals (tables, relations, queries) listed in my resume, carrying the same relational schema thinking into the SQL studies.',
        },
        {
          skill: 'Power BI',
          level: 'Learning',
          proof:
            'Currently studying it to turn my SQL and Excel analyses into interactive dashboards. It is my next planned portfolio project.',
        },
        {
          skill: 'Python',
          level: 'Learning',
          proof:
            'Foundations from the Cisco Intro to Data Science and Data Analytics Essentials courses, currently studying pandas to automate cleaning and analysis.',
        },
      ],
    },
    {
      id: 'other-skills',
      title: 'Other Skills',
      subtitle: 'Data annotation, quality assurance, and technical support, in English and Portuguese',
      intro:
        'Beyond analysis, I work with data in daily operations. Since 2026 I transcribe and annotate healthcare research data in Portuguese and English as a contractor at Data Plus. Before that, over four years of freelance IT support for 30+ clients taught me to troubleshoot, document and communicate clearly with non-technical people.',
      items: [
        'Data Annotation & Transcription (PT/EN)',
        'Quality Assurance',
        'IT Support',
        'Database Management',
        'Digital Documentation',
        'Bilingual Communication',
        'Tools',
      ],
      details: [
        {
          skill: 'Data Annotation & Transcription (PT/EN)',
          level: 'Proficient',
          proof: 'Data Plus, since April 2026 (healthcare research data).',
        },
        {
          skill: 'Quality Assurance',
          level: 'Proficient',
          proof:
            'Reviewing and validating data against guidelines, paired with automated validation rules in the data-cleaning study.',
        },
        {
          skill: 'IT Support',
          level: 'Advanced',
          proof:
            'Freelance since March 2022 supporting 30+ clients — my longest-running technical discipline.',
        },
        {
          skill: 'Database Management',
          level: 'Working knowledge',
          proof: 'Access and SQLite databases, with schemas and constraints in both studies.',
        },
        {
          skill: 'Digital Documentation',
          level: 'Proficient',
          proof: 'READMEs and two written reports (34 and 27 pages).',
        },
        {
          skill: 'Bilingual Communication',
          level: 'Advanced',
          proof: 'Portuguese (native) and English (C1 fluent).',
        },
        {
          skill: 'Tools',
          level: 'Proficient',
          proof: 'ClickUp, Notion, Photoshop, Premiere Pro, Canva.',
        },
      ],
    },
  ] as SkillCategory[],
};
