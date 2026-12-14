import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  backendMobileProjects,
  experienceLedger,
  featuredVisualProjects,
  getPortfolioContent,
  impactMetrics,
  orderedProjects,
  profile,
  projects,
  resumeFiles,
  stackLayers,
} from '../src/content/portfolio.ts';

test('featured projects, bilingual translations, and all 11 curated screenshots are verified on disk', () => {
  assert.deepEqual(
    featuredVisualProjects.map((project) => project.slug),
    ['masterme', 'commerce-copilot', 'youcourse', 'clinical-simulator'],
  );
  assert.deepEqual(
    backendMobileProjects.map((project) => project.slug),
    ['nersec-controller', 'ctgrana'],
  );
  assert.equal(orderedProjects.length, projects.length);
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);

  for (const locale of ['en', 'pt']) {
    const content = getPortfolioContent(locale);
    assert.equal(content.projects.length, projects.length);
    assert.equal(content.stackLayers.length, 4);
    assert.equal(content.impactMetrics.length, 3);
    assert.equal(content.experienceLedger.length, 5);
    assert.ok(content.profile.headline && content.profile.lead);
    assert.ok(content.profile.coreStack.length >= 6);

    let totalScreenshots = 0;
    for (const project of content.projects) {
      assert.match(project.slug, /^[a-z0-9-]+$/);
      assert.ok(project.name && project.summary && project.problem && project.solution);
      assert.ok(project.features.length >= 3);
      assert.ok(project.technical.length > 0);
      assert.ok(project.decisions.length > 0);
      assert.ok(
        project.screenshots.length > 0 || Boolean(project.blueprint),
        `Project ${project.slug} must have screenshots or a blueprint`,
      );

      for (const shot of project.screenshots) {
        totalScreenshots += 1;
        assert.ok(shot.title && shot.caption, `Missing caption metadata for ${shot.src} (${locale})`);
        assert.ok(
          existsSync(join(process.cwd(), 'public', shot.src)),
          `Missing screenshot file: ${shot.src}`,
        );
      }

      if (project.repository) {
        assert.match(project.repository, /^https:\/\/github\.com\//);
      }
    }

    assert.equal(
      totalScreenshots,
      11,
      `Expected all 11 curated screenshots for ${locale}, found ${totalScreenshots}`,
    );

    for (const layer of content.stackLayers) {
      assert.ok(layer.technologies.length >= 4);
      assert.ok(layer.projectSlugs.length >= 2);
      for (const slug of layer.projectSlugs) {
        assert.ok(
          content.projects.some((p) => p.slug === slug),
          `Stack layer ${layer.id} references unknown project slug: ${slug}`,
        );
      }
    }
  }
});

test('contact links, EN & PT resume PDFs, stack layers, and verified experience are accurate', () => {
  assert.match(profile.email, /^[^@]+@[^@]+\.[^@]+$/);
  assert.match(profile.github, /^https:\/\/github\.com\//);
  assert.match(profile.linkedin, /^https:\/\/www\.linkedin\.com\/in\/joao-cortabitart$/);

  for (const [locale, filePath] of Object.entries(resumeFiles)) {
    assert.ok(
      existsSync(join(process.cwd(), 'public', filePath)),
      `Missing ${locale} resume PDF: ${filePath}`,
    );
  }
  assert.equal(existsSync(join(process.cwd(), 'src/app/resume/page.tsx')), false, '/resume route should be removed');
  assert.equal(impactMetrics.length, 3);
  assert.equal(stackLayers.length, 4);
  assert.equal(experienceLedger.length, 5);
  assert.equal(experienceLedger[0].role, 'Full Stack Developer Intern (Focused on AI)');
  assert.equal(experienceLedger[1].role, 'Backend Developer');
  assert.equal(experienceLedger[2].role, 'Full Stack Developer Intern');
});
