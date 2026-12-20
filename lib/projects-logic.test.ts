import test from 'node:test';
import assert from 'node:assert/strict';
import { DATA_ANALYTICS_PROJECTS, PROJECT3_PUBLIC_ACCESS } from './data-projects';
import { SEED_PROJECTS } from './projects-seed';
import {
  buildMailtoHref,
  extractUniqueTechnologies,
  filterProjects,
  findProjectByHash,
  getAdjacentProject,
  getStatusDisplayLabel,
  getVisibleModalTabs,
  parseListInput,
  sanitizeExternalUrl,
  validateContactInput,
  validateProjectInput,
} from './projects-logic';

test('filterProjects separates Web Development and the exact 3 Data Analytics projects in order', () => {
  const webProjects = filterProjects(SEED_PROJECTS, { division: 'web' });
  const dataProjects = filterProjects(SEED_PROJECTS, { division: 'data' });

  assert.equal(webProjects.length, 4);
  assert.equal(dataProjects.length, 3);
  assert.deepEqual(
    dataProjects.map((p) => p.id),
    [
      'data-cleaning-case-study',
      'mozambique-digital-economy',
      'integrated-market-study',
    ]
  );
  assert.ok(webProjects.every((p) => p.division === 'web'));
  assert.ok(dataProjects.every((p) => p.division === 'data'));
});

test('filterProjects filters by technology and search query case-insensitively', () => {
  const wordpressProjects = filterProjects(SEED_PROJECTS, {
    division: 'web',
    technology: 'wordpress',
  });
  assert.equal(wordpressProjects.length, 1);
  assert.equal(wordpressProjects[0].id, 'web-sig-operational-management');

  const cleaningProjects = filterProjects(SEED_PROJECTS, {
    division: 'data',
    query: 'answer key',
  });
  assert.equal(cleaningProjects.length, 1);
  assert.equal(cleaningProjects[0].id, 'data-cleaning-case-study');

  const marketStudyProjects = filterProjects(SEED_PROJECTS, {
    division: 'data',
    query: 'graphic design',
  });
  assert.equal(marketStudyProjects.length, 1);
  assert.equal(marketStudyProjects[0].id, 'integrated-market-study');
});

test('extractUniqueTechnologies deduplicates technologies per division', () => {
  const webTech = extractUniqueTechnologies(SEED_PROJECTS, 'web');
  assert.ok(webTech.includes('HTML'));
  assert.ok(webTech.includes('WordPress'));
  assert.ok(!webTech.includes('SQLite'));

  const dataTech = extractUniqueTechnologies(SEED_PROJECTS, 'data');
  assert.ok(dataTech.includes('SQLite'));
  assert.ok(dataTech.includes('Report Design'));
});

test('hash lookup, adjacent project cycling, and Project 3 confidentiality rules behave correctly', () => {
  assert.equal(PROJECT3_PUBLIC_ACCESS, false);

  const byHash = findProjectByHash(DATA_ANALYTICS_PROJECTS, '#mozambique-digital-economy');
  assert.equal(byHash?.id, 'mozambique-digital-economy');

  const next = getAdjacentProject(DATA_ANALYTICS_PROJECTS, 'integrated-market-study', 'next');
  assert.equal(next?.id, 'data-cleaning-case-study');

  const prev = getAdjacentProject(DATA_ANALYTICS_PROJECTS, 'data-cleaning-case-study', 'prev');
  assert.equal(prev?.id, 'integrated-market-study');

  const project1 = DATA_ANALYTICS_PROJECTS[0];
  const project3 = DATA_ANALYTICS_PROJECTS[2];

  assert.deepEqual(
    getVisibleModalTabs(project1, {
      reportPdf: true,
      reportDocx: true,
      workbookXlsx: true,
      presentationPdf: false,
      readmeHtml: false,
      coverImage: false,
      availableCharts: {},
    }),
    ['report', 'charts', 'readme']
  );

  assert.deepEqual(
    getVisibleModalTabs(project1, {
      reportPdf: true,
      reportDocx: true,
      workbookXlsx: true,
      presentationPdf: true,
      readmeHtml: true,
      coverImage: false,
      availableCharts: {},
    }),
    ['report', 'charts', 'presentation', 'readme']
  );

  // Project 3 restricted mode hides all deliverable/chart/presentation/README tabs
  assert.deepEqual(getVisibleModalTabs(project3, undefined, false), []);
  // Project 3 public mode only enables report + charts (never presentation or readme)
  assert.deepEqual(getVisibleModalTabs(project3, undefined, true), ['report', 'charts']);
});

test('sanitizeExternalUrl accepts https and local paths, rejects javascript: XSS', () => {
  assert.equal(
    sanitizeExternalUrl('https://github.com/marcgabrielnizeyimana'),
    'https://github.com/marcgabrielnizeyimana'
  );
  assert.equal(sanitizeExternalUrl('/uploads/demo.png'), '/uploads/demo.png');
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), undefined);
  assert.equal(sanitizeExternalUrl('not-a-url'), undefined);
});

test('validateProjectInput catches missing required fields and invalid URLs', () => {
  const invalid = validateProjectInput({
    title: 'A',
    division: 'web',
    category: '',
    shortDescription: 'Too short',
    technologies: [],
    projectUrl: 'javascript:void(0)',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.title);
  assert.ok(invalid.errors.category);
  assert.ok(invalid.errors.shortDescription);
  assert.ok(invalid.errors.technologies);
  assert.ok(invalid.errors.projectUrl);

  const valid = validateProjectInput({
    title: 'Analytics Tracker',
    division: 'data',
    category: 'BI Dashboard',
    shortDescription: 'Interactive dashboard tracking key metrics.',
    technologies: ['SQL', 'Power BI'],
    githubUrl: 'https://github.com/marcgabrielnizeyimana',
  });
  assert.equal(valid.valid, true);
});

test('validateContactInput enforces valid email and message length', () => {
  const bad = validateContactInput({
    name: 'M',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(bad.valid, false);
  assert.equal(Object.keys(bad.errors).length, 4);

  const good = validateContactInput({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    subject: 'Data Analyst Opportunity',
    message: 'We would love to discuss an open remote Data Analyst role.',
  });
  assert.equal(good.valid, true);
});

test('parseListInput, buildMailtoHref, and getStatusDisplayLabel work as expected', () => {
  assert.deepEqual(parseListInput('HTML, CSS, , JavaScript', ','), ['HTML', 'CSS', 'JavaScript']);
  const mailto = buildMailtoHref(
    {
      name: 'Alex',
      email: 'alex@example.com',
      subject: 'Hello',
      message: 'Let us work together.',
    },
    'marcgabrielnizeyimana@gmail.com'
  );
  assert.ok(mailto.startsWith('mailto:marcgabrielnizeyimana@gmail.com?subject=Hello'));
  assert.equal(getStatusDisplayLabel(SEED_PROJECTS[0]), 'Editable Sample · Coming soon');
  assert.equal(getStatusDisplayLabel(DATA_ANALYTICS_PROJECTS[2]), 'Client Deliverable');
});
