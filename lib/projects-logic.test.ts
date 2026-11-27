import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_PROJECTS } from './projects-seed';
import {
  buildMailtoHref,
  extractUniqueTechnologies,
  filterProjects,
  getStatusDisplayLabel,
  parseListInput,
  sanitizeExternalUrl,
  validateContactInput,
  validateProjectInput,
} from './projects-logic';

test('filterProjects separates Web Development and Data Analytics divisions cleanly', () => {
  const webProjects = filterProjects(SEED_PROJECTS, { division: 'web' });
  const dataProjects = filterProjects(SEED_PROJECTS, { division: 'data' });

  assert.equal(webProjects.length, 4);
  assert.equal(dataProjects.length, 5);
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

  const churnProjects = filterProjects(SEED_PROJECTS, {
    division: 'data',
    query: 'retention',
  });
  assert.equal(churnProjects.length, 1);
  assert.equal(churnProjects[0].id, 'data-customer-churn-analysis');
});

test('extractUniqueTechnologies deduplicates technologies per division', () => {
  const webTech = extractUniqueTechnologies(SEED_PROJECTS, 'web');
  assert.ok(webTech.includes('HTML'));
  assert.ok(webTech.includes('WordPress'));
  assert.ok(!webTech.includes('Power BI'));
});

test('sanitizeExternalUrl accepts https and local paths, rejects javascript: XSS', () => {
  assert.equal(sanitizeExternalUrl('https://github.com/marcgabrielnizeyimana'), 'https://github.com/marcgabrielnizeyimana');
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
});
