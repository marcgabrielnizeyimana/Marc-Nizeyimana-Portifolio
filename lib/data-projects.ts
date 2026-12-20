import { Project } from './types';

/**
 * Confidentiality switch for Project 3 (Integrated Market Study: Sellers and Consumers).
 * false (default): hides report download, embedded PDF, data charts, and GitHub button;
 *                  shows role description, study facts, design decisions, and client-permission note.
 * true (only after written permission from DeepQ and GAIN Mozambique):
 *                  also shows the embedded PDF viewer, selected pages gallery, and Download PDF button.
 */
export const PROJECT3_PUBLIC_ACCESS = false;

/**
 * Single centralized data object for the 3 Data Analytics projects (ordered strongest first).
 * Edit text or fill [ADD: ...] fields here without touching component markup.
 */
export const DATA_ANALYTICS_PROJECTS: Project[] = [
  {
    id: 'data-cleaning-case-study',
    title: 'From 5,210 Raw Orders to a Trusted Dataset',
    division: 'data',
    category: 'Data Quality & Cleaning',
    cardLabel: 'Data Quality & Cleaning · Completed Case Study',
    status: 'Completed Case Study',
    shortDescription:
      'A reproducible SQL and Excel pipeline that cleans a deliberately messy orders dataset and proves its accuracy against a known answer key.',
    datasetNotice: 'Synthetic data, clearly labelled — created for the study with injected errors and a known answer key.',
    overview:
      'Reproducible SQL and Excel data-cleaning case study built on a synthetic dataset created for the study (synthetic data, clearly labelled), with injected errors and a known answer key. Documented in a 34-page Word report (26 tables, 10 figures) and rebuilt in a 10-sheet Excel workbook (about 10,000 formulas, 0 errors).',
    objective:
      'Dirty data gives wrong business answers. On the raw file, a naive query finds only 51% of March orders and 91.7% of true revenue, because dates, cities, products and payment methods are written many different ways and duplicates inflate counts.',
    methodology: [
      'Profiled the raw table with 12 SQL queries (formats, missing values, distinct spellings, duplicates).',
      'Built a staged SQL pipeline: de-duplicate → standardise text → parse types and dates → apply business rules and recover values (e.g. total = quantity × price × (1 − discount)) → quarantine rows that cannot be trusted.',
      'Replaced inconsistent spellings with lookup mapping tables (cities 77 → 10, products 124 → 20) and used the product catalogue as the source of truth.',
      'Logged every fix (18,575 logged fixes touching 4,958 orders) and kept invalid rows in a quarantine table instead of deleting them silently.',
      'Validated with 14 rules and measured accuracy against the answer key. Rebuilt the before/after numbers in Excel (about 10,000 formulas, 0 errors).',
    ],
    keyFeatures: [
      '5,210 raw rows → 5,000 unique (210 duplicates: 150 exact, 60 near) → 96 quarantined → 4,904 clean orders',
      '99.82% cell accuracy (68,532 of 68,656 cells) with 11 of 14 fields at 100%',
      '14/14 validation rules passed and clean revenue within about 3% of the truth (7,935,856 vs 8,087,879 MZN)',
    ],
    miniPanelLabel: 'Synthetic Study · Answer-Key Verified',
    miniPanelStats: [
      { value: '4,904', label: 'clean orders', accent: true },
      { value: '14/14', label: 'validation rules passed' },
      { value: '99.82%', label: 'cell accuracy', accent: true },
    ],
    keyResultStats: [
      {
        value: '4,904',
        label: 'Clean orders (5,210 raw → 5,000 unique via 210 duplicates: 150 exact, 60 near → 96 quarantined)',
        accent: true,
      },
      {
        value: '99.82%',
        label: 'Cell accuracy (68,532 of 68,656 cells; 11 of 14 fields at 100%)',
        accent: true,
      },
      {
        value: '14/14',
        label: 'Validation rules passed',
      },
      {
        value: '~3%',
        label: 'Clean revenue within ~3% of truth (7,935,856 vs 8,087,879 MZN)',
      },
    ],
    limitationNote:
      'Honest limitation: payment method is 98.80% accurate (59 left as "Unknown") and delivery date 99.02% (48 gaps) — rows were flagged, not guessed.',
    skillsDemonstrated: [
      'SQL (CTEs, window functions, constraints)',
      'data profiling',
      'data quality rules',
      'Excel modelling',
      'documentation',
    ],
    technologies: ['SQL', 'SQLite', 'Excel', 'Data Quality'],
    reportSummary: 'Word report: 34 pages · 26 tables · 10 figures',
    workbookSummary: 'Excel workbook (10 sheets)',
    presentationSummary:
      '8 slides: problem, data, method, key findings, charts, validation, limitations, next steps',
    /* [ADD: https://github.com/marcgabrielnizeyimana/data-cleaning-case-study] */
    githubUrl: undefined,
    assets: {
      folder: 'data-cleaning',
      reportPdfPath: '/assets/data-cleaning/report.pdf',
      reportDocxPath: '/assets/data-cleaning/report.docx',
      workbookXlsxPath: '/assets/data-cleaning/workbook.xlsx',
      presentationPdfPath: '/assets/data-cleaning/presentation.pdf',
      readmeHtmlPath: '/assets/data-cleaning/readme.html',
      charts: [
        {
          id: '01',
          title: 'Pipeline Funnel',
          caption: 'Row progression from 5,210 raw rows to 5,000 unique, 96 quarantined, and 4,904 clean orders.',
          src: '/assets/data-cleaning/charts/01.png',
          alt: 'Data cleaning pipeline funnel showing 5,210 raw rows filtered to 4,904 clean orders',
        },
        {
          id: '02',
          title: 'Missing Values Before / After',
          caption: 'Comparison of missing field values before and after staged SQL recovery.',
          src: '/assets/data-cleaning/charts/02.png',
          alt: 'Chart comparing missing values before and after cleaning pipeline execution',
        },
        {
          id: '03',
          title: 'Distinct Spellings',
          caption: 'Standardisation via lookup mapping tables (cities 77 → 10, products 124 → 20).',
          src: '/assets/data-cleaning/charts/03.png',
          alt: 'Chart showing reduction in distinct spellings for cities (77 to 10) and products (124 to 20)',
        },
        {
          id: '04',
          title: 'Validation Rules',
          caption: 'All 14 data quality validation rules passing after pipeline execution.',
          src: '/assets/data-cleaning/charts/04.png',
          alt: 'Chart showing 14 of 14 validation rules passed',
        },
        {
          id: '05',
          title: 'Impact on Business Numbers',
          caption: 'Naive raw query (51% March orders, 91.7% revenue) vs cleaned dataset (7,935,856 vs 8,087,879 MZN truth).',
          src: '/assets/data-cleaning/charts/05.png',
          alt: 'Chart comparing naive raw query figures against cleaned business metrics and answer key truth',
        },
        {
          id: '06',
          title: 'Accuracy vs Truth',
          caption: '99.82% overall cell accuracy (68,532 of 68,656 cells; 11 of 14 fields at 100%).',
          src: '/assets/data-cleaning/charts/06.png',
          alt: 'Accuracy comparison across fields against known answer key',
        },
      ],
    },
    screenshots: [],
    visualTheme: 'data-cleaning',
    createdAt: '2026-05-15T10:00:00.000Z',
    updatedAt: '2026-05-15T10:00:00.000Z',
  },

  {
    id: 'mozambique-digital-economy',
    title: 'Mozambique Digital Connectivity & Economy (2000–2024)',
    division: 'data',
    category: 'Macroeconomic & Telecom Data Analysis',
    cardLabel: 'Macroeconomic & Telecom Data Analysis · Completed Case Study',
    status: 'Completed Case Study',
    shortDescription:
      'SQLite and Excel cross-checked analysis of 25 years of World Bank internet, mobile, GDP and electricity indicators for Mozambique.',
    overview:
      'Completed data analytics case study examining 25 years of World Bank development data for Mozambique (2000–2024), comparing digital infrastructure expansion with macroeconomic growth and auditing dataset quality.',
    objective:
      'Quantify long-term trends in internet adoption, mobile connectivity, electricity access, and GDP growth while validating analytical accuracy across independent tools.',
    methodology: [
      'Built a relational SQLite database and authored 11 SQL queries using CTEs, window functions, joins, and correlation calculations.',
      'Rebuilt the full analytical workbook in Excel (230 formulas and 6 charts) using INDEX/MATCH, AVERAGEIFS, and CORREL.',
      'Cross-checked SQLite and Excel outputs to verify identical results across both environments.',
      'Cross-checked 12 headline metrics in both tools; results were identical.',
      'Audited data quality and flagged anomalies instead of hiding them (e.g. the mobile subscription series falls from 75.8 per 100 in 2015 to 42.2 in 2017).',
    ],
    keyFeatures: [
      '11 structured SQL queries (CTEs, window functions, joins, correlation)',
      '230 cross-checked Excel formulas and 6 analytical charts',
      'Cross-checked 12 headline metrics in SQLite and Excel with identical results',
    ],
    miniPanelLabel: 'World Bank · 2000–2024',
    miniPanelStats: [
      { value: '+12.1%', label: 'Internet / yr (2010–24)', accent: true },
      { value: '+5.1%', label: 'GDP / yr (2010–24)' },
    ],
    miniPanelFooter: '11 SQLite queries · 230 Excel formulas · 6 charts',
    keyResultStats: [
      {
        value: '0.11 → 20.5',
        label: 'Internet users per 100 people (2000 → 2024), about 7.1 million people',
        accent: true,
      },
      {
        value: '12.1% vs 5.1%',
        label: 'Annual internet growth vs GDP growth',
        accent: true,
      },
      {
        value: '$327 → $657',
        label: 'GDP per capita over the period, with a 37% fall between 2014 and 2016',
      },
      {
        value: '24.3% → 36.9%',
        label: 'Electricity access (2017–2024), while about 21.9 million people still lack power',
      },
      {
        value: '+0.98 → +0.58',
        label: 'Internet gains slowed to +0.98 points in 2023 and +0.58 in 2024',
      },
    ],
    skillsDemonstrated: [
      'SQL analysis',
      'time-series and growth-rate (CAGR) analysis',
      'correlation',
      'Excel formulas',
      'cross-tool validation',
      'data storytelling',
    ],
    technologies: ['SQL', 'SQLite', 'Excel', 'World Bank Data'],
    reportSummary: 'Word report: 27 pages · 20 tables · 9 figures',
    workbookSummary: 'Excel workbook (6 sheets)',
    presentationSummary:
      '8 slides: problem, data, method, key findings, charts, validation, limitations, next steps',
    /* [ADD: https://github.com/marcgabrielnizeyimana/mozambique-digital-economy] */
    githubUrl: undefined,
    assets: {
      folder: 'mozambique',
      reportPdfPath: '/assets/mozambique/report.pdf',
      reportDocxPath: '/assets/mozambique/report.docx',
      workbookXlsxPath: '/assets/mozambique/workbook.xlsx',
      presentationPdfPath: '/assets/mozambique/presentation.pdf',
      readmeHtmlPath: '/assets/mozambique/readme.html',
      charts: [
        {
          id: '01',
          title: 'Internet vs Mobile',
          caption: '25-year trajectory comparing internet adoption and mobile subscriptions per 100 people.',
          src: '/assets/mozambique/charts/01.png',
          alt: 'Line chart comparing internet users and mobile subscriptions in Mozambique (2000-2024)',
        },
        {
          id: '02',
          title: 'GDP per Capita',
          caption: 'GDP per capita progression ($327 → $657) including the 37% fall between 2014 and 2016.',
          src: '/assets/mozambique/charts/02.png',
          alt: 'Chart showing Mozambique GDP per capita from 2000 to 2024',
        },
        {
          id: '03',
          title: 'Yearly Internet Gain',
          caption: 'Annual percentage-point gains slowing to +0.98 in 2023 and +0.58 in 2024.',
          src: '/assets/mozambique/charts/03.png',
          alt: 'Chart of yearly internet adoption percentage-point gains',
        },
        {
          id: '04',
          title: 'Internet vs GDP per Capita',
          caption: 'Relationship between digital connectivity expansion and GDP per capita.',
          src: '/assets/mozambique/charts/04.png',
          alt: 'Scatter or trend comparison of internet adoption versus GDP per capita',
        },
        {
          id: '05',
          title: 'Electricity Access',
          caption: 'Electricity access rising from 24.3% to 36.9% (2017–2024), leaving ~21.9 million without power.',
          src: '/assets/mozambique/charts/05.png',
          alt: 'Chart of electricity access percentage from 2017 to 2024',
        },
        {
          id: '06',
          title: 'CAGR Comparison',
          caption: 'Compound annual growth comparison: internet (12.1% / yr) vs GDP (5.1% / yr).',
          src: '/assets/mozambique/charts/06.png',
          alt: 'CAGR comparison chart showing 12.1% internet growth versus 5.1% GDP growth',
        },
      ],
    },
    screenshots: [],
    visualTheme: 'mozambique-data',
    createdAt: '2026-05-01T10:00:00.000Z',
    updatedAt: '2026-05-01T10:00:00.000Z',
  },

  {
    id: 'integrated-market-study',
    title: 'Integrated Market Study: Sellers and Consumers',
    division: 'data',
    category: 'Market Research Reporting',
    cardLabel: 'Market Research Reporting · Client Deliverable',
    status: 'Client Deliverable',
    isClientDeliverable: true,
    roleBadge: 'My role: Graphic design & layout',
    shortDescription:
      'Report design and layout for a food-systems market study of four Mozambican markets, prepared by DeepQ for Global Alliance for Improved Nutrition (GAIN) Mozambique.',
    overview:
      'Narrative report with a seller survey, a consumer survey and qualitative interviews across four markets (Belenenses, Eduardo Mondlane, Mecufi, Muxara), organised into ten study areas, with an evidence-strength rating per area and a triangulation of survey and qualitative findings. The report headline: infrastructure is largely in place but much buying and selling still happens outside market buildings, so customer flow is the main constraint; existing cold storage should be audited before new refrigeration investment.',
    objective:
      'Designed the report\'s layout and visual system — cover, table of contents, 23 tables, 14 figures, 3 photo placements, technical sheet, acronym list and annexes — so that a dense analytical report stays readable for programme staff and donors.',
    /* [ADD: any analysis, chart or table work you personally did, in one sentence — otherwise leave this out] */
    whyItBelongs:
      'Shows he works with real survey data, understands how findings, evidence strength and limitations are communicated to decision-makers, and delivers to a client standard.',
    designDecisions: [
      'Hierarchy: structured cover, table of contents, technical sheet, acronym list, and annexes so programme staff and donors can navigate ten study areas quickly.',
      'Colour: restrained editorial palette guiding readers between evidence-strength ratings, section dividers, and survey callouts without visual noise.',
      'Tables: consistent grid, alignment, and typographic density across all 23 structured analytical tables.',
      'Figure style: unified styling across 14 figures and 3 photo placements paired clearly with triangulated survey and qualitative commentary.',
    ],
    methodology: [],
    keyFeatures: [
      '4 markets covered: Belenenses, Eduardo Mondlane, Mecufi, Muxara',
      '108 sellers + 96 consumers surveyed alongside qualitative interviews',
      '10 study areas with evidence-strength ratings and triangulated findings',
    ],
    miniPanelLabel: 'About the study',
    miniPanelStats: [
      { value: '4', label: 'markets', accent: true },
      { value: '108 + 96', label: 'sellers + consumers surveyed' },
      { value: '10', label: 'study areas', accent: true },
    ],
    keyResultStats: [
      { value: '4', label: 'markets (Belenenses, Eduardo Mondlane, Mecufi, Muxara)', accent: true },
      { value: '108 + 96', label: 'sellers + consumers surveyed' },
      { value: '10', label: 'study areas with evidence-strength ratings', accent: true },
      { value: '23 & 14', label: '23 tables, 14 figures, and 3 photo placements formatted' },
    ],
    confidentialityNote:
      'Full report available on request, shared with permission of the client.',
    skillsDemonstrated: [
      'report design',
      'data visualisation layout',
      'structuring analytical writing',
      'working with a research team',
      'attention to detail',
    ],
    technologies: ['Report Design', 'Data Visualisation', 'Tables & Figures', 'Client Delivery'],
    assets: {
      folder: 'market-study',
      /* [ADD: cover image approved by DeepQ] */
      coverImagePath: '/assets/market-study/cover.jpg',
      ...(PROJECT3_PUBLIC_ACCESS
        ? {
            reportPdfPath: '/assets/market-study/report.pdf',
          }
        : {}),
    },
    screenshots: [],
    visualTheme: 'market-study',
    createdAt: '2026-04-20T10:00:00.000Z',
    updatedAt: '2026-04-20T10:00:00.000Z',
  },
];
