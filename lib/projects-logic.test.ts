import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DATA_ANALYTICS_PROJECTS, PROJECT3_PUBLIC_ACCESS } from './data-projects';
import { SEED_PROJECTS } from './projects-seed';
import { buildReadmeAssetMap, preprocessReadmeMarkdown, slugifyHeading } from './readme-utils';
import { WEB_DEFAULT_TOOLS, WEB_PROJECTS } from './web-projects';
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

test('filterProjects separates exact 2 Web Development and exact 3 Data Analytics projects in order', () => {
  const webProjects = filterProjects(SEED_PROJECTS, { division: 'web' });
  const dataProjects = filterProjects(SEED_PROJECTS, { division: 'data' });

  assert.equal(webProjects.length, 2);
  assert.deepEqual(
    webProjects.map((p) => p.id),
    ['sig', 'midnight-annies']
  );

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

test('WEB_PROJECTS enforces single tools config and forbids WordPress, React, or TypeScript', () => {
  assert.deepEqual(WEB_DEFAULT_TOOLS, ['HTML', 'CSS', 'JavaScript']);

  for (const project of WEB_PROJECTS) {
    assert.deepEqual(project.technologies, WEB_DEFAULT_TOOLS);
    const serialized = JSON.stringify(project).toLowerCase();
    assert.ok(!serialized.includes('wordpress'), `${project.id} must not mention WordPress`);
    assert.ok(!serialized.includes('typescript'), `${project.id} must not mention TypeScript`);
    assert.ok(!/\breact\b/.test(serialized), `${project.id} must not mention React`);
    assert.ok(!serialized.includes('editable sample'), `${project.id} must not say Editable Sample`);
    assert.ok(!serialized.includes('coming soon'), `${project.id} must not say Coming soon`);
    assert.ok(!serialized.includes('production site'), `${project.id} must not say production site`);
    assert.equal(project.designSteps?.length, 5);
    assert.equal(project.builtTable?.length, 5);
    assert.equal(project.keyResultStats?.length, 4);
  }
});

test('filterProjects filters by technology and search query case-insensitively', () => {
  const jsWebProjects = filterProjects(SEED_PROJECTS, {
    division: 'web',
    technology: 'javascript',
  });
  assert.equal(jsWebProjects.length, 2);

  const winnipegProjects = filterProjects(SEED_PROJECTS, {
    division: 'web',
    query: 'winnipeg beach',
  });
  assert.equal(winnipegProjects.length, 1);
  assert.equal(winnipegProjects[0].id, 'midnight-annies');

  const sigProjects = filterProjects(SEED_PROJECTS, {
    division: 'web',
    query: 'complexidade',
  });
  assert.equal(sigProjects.length, 1);
  assert.equal(sigProjects[0].id, 'sig');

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
  assert.deepEqual(webTech, ['HTML', 'CSS', 'JavaScript']);

  const dataTech = extractUniqueTechnologies(SEED_PROJECTS, 'data');
  assert.ok(dataTech.includes('SQLite'));
  assert.ok(dataTech.includes('Report Design'));
});

test('hash lookup, adjacent project cycling, and modal tab rules behave correctly for Web and Data', () => {
  assert.equal(PROJECT3_PUBLIC_ACCESS, false);

  // Web hash lookup & cycling
  assert.equal(findProjectByHash(WEB_PROJECTS, '#sig')?.id, 'sig');
  assert.equal(findProjectByHash(WEB_PROJECTS, '#midnight-annies')?.id, 'midnight-annies');
  assert.equal(getAdjacentProject(WEB_PROJECTS, 'sig', 'next')?.id, 'midnight-annies');
  assert.equal(getAdjacentProject(WEB_PROJECTS, 'midnight-annies', 'next')?.id, 'sig');
  assert.equal(getAdjacentProject(WEB_PROJECTS, 'sig', 'prev')?.id, 'midnight-annies');

  // Web modal tabs: Case Study hidden when PDF does not exist
  assert.deepEqual(
    getVisibleModalTabs(WEB_PROJECTS[0], {
      reportPdf: false,
      reportDocx: false,
      workbookXlsx: false,
      presentationPdf: false,
      readmeHtml: false,
      coverImage: false,
      caseStudyPdf: false,
      availableCharts: {},
    }),
    ['screens', 'structure', 'built', 'readme']
  );

  // Web modal tabs: Case Study shown when PDF exists
  assert.deepEqual(
    getVisibleModalTabs(WEB_PROJECTS[0], {
      reportPdf: false,
      reportDocx: false,
      workbookXlsx: false,
      presentationPdf: false,
      readmeHtml: true,
      coverImage: false,
      caseStudyPdf: true,
      availableCharts: {},
    }),
    ['screens', 'structure', 'built', 'case-study', 'readme']
  );

  // Data hash lookup & cycling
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
    sanitizeExternalUrl('https://github.com/marcgabrielnizeyimana/SIG'),
    'https://github.com/marcgabrielnizeyimana/SIG'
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
  assert.equal(getStatusDisplayLabel(WEB_PROJECTS[0]), 'Client project · In use');
  assert.equal(getStatusDisplayLabel(WEB_PROJECTS[1]), 'Client project · Live preview');
  assert.equal(getStatusDisplayLabel(DATA_ANALYTICS_PROJECTS[2]), 'Client Deliverable');
});

test('SIG project references all 22 uploaded /assets/aistudio/ images and files exist on disk', () => {
  const sig = WEB_PROJECTS.find((p) => p.id === 'sig');
  assert.ok(sig?.assets, 'SIG assets config must exist');

  const banner = sig.assets.bannerImagePath ?? '';
  assert.ok(banner.startsWith('/assets/aistudio/'), 'Banner must point to /assets/aistudio/');
  assert.ok(
    fs.existsSync(path.join(process.cwd(), 'public', banner.replace(/^\/+/, ''))),
    `Missing banner file: ${banner}`
  );

  const screens = sig.assets.screens ?? [];
  assert.equal(screens.length, 18, 'SIG must have 18 screenshots');
  screens.forEach((screen, idx) => {
    const expectedId = String(idx + 1).padStart(2, '0');
    assert.equal(screen.id, expectedId, `Screen index ${idx} must have id ${expectedId}`);
    assert.ok(
      screen.src.startsWith('/assets/aistudio/'),
      `Screen ${screen.id} must point to /assets/aistudio/`
    );
    assert.ok(
      fs.existsSync(path.join(process.cwd(), 'public', screen.src.replace(/^\/+/, ''))),
      `Missing screen file: ${screen.src}`
    );
  });

  const structureVisuals = sig.assets.structureVisuals ?? [];
  assert.equal(structureVisuals.length, 3, 'SIG must have 3 structure diagrams');
  for (const visual of structureVisuals) {
    assert.ok(
      visual.src.startsWith('/assets/aistudio/'),
      `Structure visual ${visual.id} must point to /assets/aistudio/`
    );
    assert.ok(
      fs.existsSync(path.join(process.cwd(), 'public', visual.src.replace(/^\/+/, ''))),
      `Missing structure visual file: ${visual.src}`
    );
  }
});

test("Midnight Annie's project references all 19 uploaded /assets/aistudio/ images and files exist on disk", () => {
  const ma = WEB_PROJECTS.find((p) => p.id === 'midnight-annies');
  assert.ok(ma?.assets, "Midnight Annie's assets config must exist");

  const banner = ma.assets.bannerImagePath ?? '';
  assert.ok(banner.startsWith('/assets/aistudio/'), 'Banner must point to /assets/aistudio/');
  assert.ok(
    fs.existsSync(path.join(process.cwd(), 'public', banner.replace(/^\/+/, ''))),
    `Missing banner file: ${banner}`
  );

  const screens = ma.assets.screens ?? [];
  assert.equal(screens.length, 16, "Midnight Annie's must have 16 screenshots");
  screens.forEach((screen, idx) => {
    const expectedId = String(idx + 1).padStart(2, '0');
    assert.equal(screen.id, expectedId, `Screen index ${idx} must have id ${expectedId}`);
    assert.ok(
      screen.src.startsWith('/assets/aistudio/'),
      `Screen ${screen.id} must point to /assets/aistudio/`
    );
    assert.ok(
      fs.existsSync(path.join(process.cwd(), 'public', screen.src.replace(/^\/+/, ''))),
      `Missing screen file: ${screen.src}`
    );
  });

  const structureVisuals = ma.assets.structureVisuals ?? [];
  assert.equal(structureVisuals.length, 2, "Midnight Annie's must have 2 structure diagrams");
  for (const visual of structureVisuals) {
    assert.ok(
      visual.src.startsWith('/assets/aistudio/'),
      `Structure visual ${visual.id} must point to /assets/aistudio/`
    );
    assert.ok(
      fs.existsSync(path.join(process.cwd(), 'public', visual.src.replace(/^\/+/, ''))),
      `Missing structure visual file: ${visual.src}`
    );
  }
});

test('Both Web project READMEs exist, strip draft comments, and resolve every relative image path to an existing file', () => {
  for (const project of WEB_PROJECTS) {
    const readmePath = project.assets?.readmeHtmlPath ?? '';
    assert.ok(readmePath.startsWith('/assets/aistudio/'), `${project.id} README must point to /assets/aistudio/`);
    assert.ok(readmePath.endsWith('.md'), `${project.id} README must be a Markdown file`);

    const fullPath = path.join(process.cwd(), 'public', readmePath.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(fullPath), `Missing README file: ${readmePath}`);

    const raw = fs.readFileSync(fullPath, 'utf-8');
    const processed = preprocessReadmeMarkdown(raw, buildReadmeAssetMap(project));

    assert.ok(!processed.includes('<!--'), `${project.id} README must strip HTML comments`);
    assert.ok(!processed.includes('<div align="center">'), `${project.id} README must strip center wrapper div`);
    assert.ok(!/\(\.?\/?assets\/(?!aistudio\/)/.test(processed), `${project.id} README must not leave unresolved relative assets/ image links`);

    const localImages = Array.from(processed.matchAll(/!\[[^\]]*\]\((\/assets\/aistudio\/[^)\s]+)\)/g)).map(
      (m) => m[1]
    );
    assert.ok(localImages.length > 0, `${project.id} README must include resolved local images`);
    for (const src of localImages) {
      assert.ok(
        fs.existsSync(path.join(process.cwd(), 'public', src.replace(/^\/+/, ''))),
        `${project.id} README references missing image: ${src}`
      );
    }
  }

  assert.equal(slugifyHeading('🖼️ Tour of the site'), 'tour-of-the-site');
  assert.equal(slugifyHeading('🛠️ What I built'), 'what-i-built');
});
