import { Project } from './types';

export const SEED_PROJECTS: Project[] = [
  // ================= WEB DEVELOPMENT DIVISION =================
  {
    id: 'web-sig-operational-management',
    title: 'SIG — Integrated Operational Management',
    division: 'web',
    category: 'Corporate Web Platform',
    status: 'Editable Sample',
    shortDescription:
      'A corporate website concept for a Mozambican company providing operational management, procurement, logistics, property management, and automotive management services.',
    overview:
      'Editable sample project showcasing a multi-service corporate digital presence tailored for an integrated operational management firm in Mozambique. Designed to communicate service breadth clearly across procurement, logistics, property administration, and fleet oversight.',
    objective:
      'Present complex multi-sector B2B operational services through a structured information architecture that guides prospective enterprise clients to relevant service divisions and inquiry channels.',
    methodology: [
      'Mapped core business lines into distinct service pillars: Operational Management, Procurement & Logistics, Property Management, and Automotive Management.',
      'Structured page templates for WordPress CMS maintainability so non-technical staff can update service descriptions.',
      'Designed responsive navigation and mobile-ready service overview cards using clean semantic HTML, CSS, and JavaScript.',
    ],
    keyFeatures: [
      'Service pillar directory covering logistics, procurement, property, and fleet management',
      'Structured WordPress-ready content layout for editable corporate updates',
      'Responsive multi-device navigation and inquiry callout sections',
      'Bilingual-ready layout structure for corporate audiences',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
    screenshots: [],
    visualTheme: 'sig-ops',
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-01-15T10:00:00.000Z',
  },
  {
    id: 'web-sig-care-auto',
    title: 'SIG Care Auto',
    division: 'web',
    category: 'Automotive Service Web App',
    status: 'Editable Sample',
    shortDescription:
      'A professional automotive management service website focused on vehicle management, procurement of spare parts, workshop coordination, and vehicle maintenance follow-up.',
    overview:
      'Editable sample web project built around specialized automotive care and fleet support workflows—helping organizations and vehicle owners understand spare-parts sourcing, scheduled servicing, and workshop coordination.',
    objective:
      'Provide a clear, trustworthy service portal highlighting end-to-end vehicle lifecycle support from parts procurement to preventive maintenance follow-up.',
    methodology: [
      'Defined user flows for fleet coordinators and individual vehicle owners seeking maintenance scheduling or spare-part sourcing.',
      'Built modular service sections highlighting preventive maintenance tracking, workshop coordination, and parts procurement.',
      'Implemented interactive front-end interactions and responsive layout patterns in vanilla HTML, CSS, and JavaScript.',
    ],
    keyFeatures: [
      'Dedicated service workflows for spare-parts procurement and workshop coordination',
      'Maintenance follow-up schedule presentation and service request structure',
      'Clean responsive layout optimized for desktop and mobile browsers',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    screenshots: [],
    visualTheme: 'sig-auto',
    createdAt: '2026-02-01T10:00:00.000Z',
    updatedAt: '2026-02-01T10:00:00.000Z',
  },
  {
    id: 'web-personal-portfolio',
    title: 'Personal Portfolio Website',
    division: 'web',
    category: 'Interactive Dual-Discipline Portfolio',
    status: 'Editable Sample',
    shortDescription:
      'A personal portfolio website designed to showcase web development projects, technical skills, and professional experience.',
    overview:
      'Editable sample entry representing a modern React and TypeScript portfolio architecture with strict type safety, reusable UI modules, and clear separation between technical disciplines.',
    objective:
      'Create a recruiter- and client-ready digital hub that demonstrates frontend engineering craft, responsive layout discipline, and structured project storytelling.',
    methodology: [
      'Architected reusable TypeScript data schemas and modular UI components for project cards, filters, and detail views.',
      'Applied responsive grid systems and accessible keyboard-navigable dialogs.',
      'Built clean visual hierarchy balancing interactive presentation with readable technical documentation.',
    ],
    keyFeatures: [
      'Typed project catalog with division separation and filtering',
      'Interactive project exploration modal with full methodology breakdown',
      'Responsive component library with accessible focus management',
    ],
    technologies: ['React', 'TypeScript', 'CSS'],
    screenshots: [],
    visualTheme: 'portfolio-dev',
    createdAt: '2026-02-15T10:00:00.000Z',
    updatedAt: '2026-02-15T10:00:00.000Z',
  },
  {
    id: 'web-business-website-concept',
    title: 'Business Website Concept',
    division: 'web',
    category: 'Small Business & Lead Generation',
    status: 'Editable Sample',
    shortDescription:
      'A responsive website concept created for a small business, focused on professional presentation, user experience, and lead generation.',
    overview:
      'Editable sample template designed for growing small businesses seeking a credible online presence that converts visitors into qualified inquiries without unnecessary complexity.',
    objective:
      'Establish clear value-proposition communication, fast mobile readability, and friction-free contact pathways for local and regional service businesses.',
    methodology: [
      'Structured above-the-fold messaging around customer needs, core service offerings, and direct contact calls to action.',
      'Implemented mobile-first CSS layout grids and lightweight JavaScript interactions.',
      'Focused on accessible typography, contrast, and semantic HTML landmarks.',
    ],
    keyFeatures: [
      'Clear value-proposition hero and structured service overview',
      'Lead-capture contact section with accessible form controls',
      'Lightweight, fast-loading HTML, CSS, and JavaScript implementation',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    screenshots: [],
    visualTheme: 'business-web',
    createdAt: '2026-03-01T10:00:00.000Z',
    updatedAt: '2026-03-01T10:00:00.000Z',
  },

  // ================= DATA ANALYTICS DIVISION =================
  {
    id: 'data-sales-performance-analysis',
    title: 'Sales Performance Analysis',
    division: 'data',
    category: 'Retail & Revenue Analytics',
    status: 'Portfolio Concept',
    shortDescription:
      'Analyze retail sales data to identify revenue trends, profitable products, regional performance, and business opportunities.',
    overview:
      'Portfolio concept project structured around multi-dimensional retail transaction analysis—examining monthly revenue seasonality, product margin contribution, and regional sales distribution.',
    objective:
      'Design a repeatable analytical workflow that transforms raw sales transaction tables into executive-ready KPIs and actionable regional/product insights.',
    methodology: [
      'Stage and clean transactional sales records, normalizing product categories, dates, and regional identifiers in Excel and SQL.',
      'Write SQL aggregations using joins and window functions to rank top-performing SKUs and track period-over-period revenue changes.',
      'Model star-schema tables in Power BI with interactive regional, category, and date slicers.',
    ],
    keyFeatures: [
      'Planned revenue trend and seasonality decomposition views',
      'Product profitability and category mix breakdown',
      'Regional performance comparison matrix with drill-down filters',
    ],
    technologies: ['Excel', 'SQL', 'Power BI'],
    screenshots: [],
    visualTheme: 'sales-bi',
    createdAt: '2026-03-10T10:00:00.000Z',
    updatedAt: '2026-03-10T10:00:00.000Z',
  },
  {
    id: 'data-healthcare-data-analysis',
    title: 'Healthcare Data Analysis',
    division: 'data',
    category: 'Healthcare Operations & Trends',
    status: 'In Progress',
    shortDescription:
      'Explore healthcare-related public or synthetic datasets to understand patient trends, admissions, and healthcare statistics.',
    overview:
      'Project in progress exploring public/synthetic healthcare operational datasets to examine admission volume patterns, department utilization, and data-quality validation rules.',
    objective:
      'Apply disciplined data cleaning and structured SQL/BI reporting to uncover admission trends and ensure consistency across clinical/administrative records.',
    methodology: [
      'Audit public or synthetic healthcare datasets for missing values, duplicate encounter IDs, and date formatting anomalies.',
      'Query admission cohorts, length-of-stay distributions, and departmental demand using SQL.',
      'Prepare structured Power BI and Excel summary views for clear non-technical communication.',
    ],
    keyFeatures: [
      'Data quality & completeness validation checklist',
      'Admission volume and seasonal trend exploration layout',
      'Departmental utilization and demographic summary framework',
    ],
    technologies: ['Excel', 'SQL', 'Power BI'],
    screenshots: [],
    visualTheme: 'healthcare-bi',
    createdAt: '2026-03-20T10:00:00.000Z',
    updatedAt: '2026-03-20T10:00:00.000Z',
  },
  {
    id: 'data-customer-churn-analysis',
    title: 'Customer Churn Analysis',
    division: 'data',
    category: 'Retention & Behavioral Analytics',
    status: 'Portfolio Concept',
    shortDescription:
      'Analyze customer data to identify patterns associated with customer retention and churn.',
    overview:
      'Portfolio concept investigating subscription and service usage indicators to segment at-risk customer cohorts and quantify retention drivers.',
    objective:
      'Establish a clear analytical pipeline combining SQL cohort extraction, Python exploratory analysis, and Power BI executive reporting to monitor churn risk.',
    methodology: [
      'Extract customer tenure, engagement frequency, and billing attributes via SQL queries.',
      'Perform exploratory data analysis and cohort segmentation in Python to evaluate variables correlated with attrition.',
      'Visualize retention curves and high-risk segment profiles in Power BI.',
    ],
    keyFeatures: [
      'Tenure-based cohort retention tracking framework',
      'Python exploratory segmentation for churn-risk indicators',
      'Interactive Power BI retention and segment comparison layout',
    ],
    technologies: ['SQL', 'Python', 'Power BI'],
    screenshots: [],
    visualTheme: 'churn-bi',
    createdAt: '2026-04-01T10:00:00.000Z',
    updatedAt: '2026-04-01T10:00:00.000Z',
  },
  {
    id: 'data-financial-performance-analysis',
    title: 'Financial Performance Analysis',
    division: 'data',
    category: 'FP&A & Profitability Reporting',
    status: 'In Progress',
    shortDescription:
      'Analyze revenue, expenses, profitability, and financial performance using structured datasets.',
    overview:
      'Project in progress focused on structuring general ledger and operational financial datasets into clear variance, margin, and expense-control dashboards.',
    objective:
      'Standardize financial reporting workflows across Excel, SQL, and Power BI to track net profitability, cost categories, and budget-to-actual variance.',
    methodology: [
      'Reconcile revenue and expense line items using structured Excel lookup/conditional formulas and SQL validation checks.',
      'Compute gross margin, operating expense ratios, and period-over-period variances.',
      'Design a structured Power BI financial overview supporting account-category drill-through.',
    ],
    keyFeatures: [
      'Revenue vs. operating expense variance tracking structure',
      'Margin and profitability trend visualization template',
      'Cross-checked Excel and SQL reconciliation workflow',
    ],
    technologies: ['Excel', 'SQL', 'Power BI'],
    screenshots: [],
    visualTheme: 'finance-bi',
    createdAt: '2026-04-10T10:00:00.000Z',
    updatedAt: '2026-04-10T10:00:00.000Z',
  },
  {
    id: 'data-mozambique-digital-connectivity',
    title: 'Mozambique Digital Connectivity & Economy (2000–2024)',
    division: 'data',
    category: 'Macroeconomic & Telecom Data Analysis',
    status: 'Completed Case Study',
    shortDescription:
      'SQLite and Excel cross-checked analysis of 25 years of World Bank internet, mobile, GDP, and electricity indicators for Mozambique.',
    overview:
      'Completed data analytics case study examining 25 years of World Bank development data for Mozambique (2000–2024), comparing digital infrastructure expansion with macroeconomic growth and auditing dataset quality.',
    objective:
      'Quantify long-term trends in internet adoption, mobile connectivity, electricity access, and GDP growth while validating analytical accuracy across independent tools.',
    methodology: [
      'Built a relational SQLite database and authored 11 SQL queries using CTEs, window functions, joins, and correlation calculations.',
      'Rebuilt the full analytical workbook in Excel (230 formulas and 6 charts) using INDEX/MATCH, AVERAGEIFS, and CORREL.',
      'Cross-checked SQLite and Excel outputs to verify identical results across both environments.',
    ],
    keyFeatures: [
      '11 structured SQL queries (CTEs, window functions, joins, correlation)',
      '230 cross-checked Excel formulas and 6 analytical charts',
      'Systematic data-quality anomaly audit on historical World Bank series',
    ],
    results: [
      'Found internet use growing 12.1% per year from 2010 to 2024, compared against 5.1% annual growth for GDP.',
      'Flagged a data-quality anomaly: internet values for 2013–2016 increase by exactly 0.5 percentage points each year, indicating linear interpolation or estimates in the source series.',
      'Verified 100% numeric agreement between SQLite query outputs and Excel formula calculations.',
    ],
    technologies: ['SQL', 'SQLite', 'Excel', 'World Bank Data'],
    githubUrl: 'https://github.com/marcgabrielnizeyimana',
    screenshots: [],
    visualTheme: 'mozambique-data',
    createdAt: '2026-05-01T10:00:00.000Z',
    updatedAt: '2026-05-01T10:00:00.000Z',
  },
];
