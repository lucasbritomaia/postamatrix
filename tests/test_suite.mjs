import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projDir = path.resolve(__dirname, '..');

test('PostaMatrix (#012) — repository structure & bespoke logo assets exist', () => {
  const requiredFiles = [
    'index.html',
    'styles.css',
    'app.js',
    'README.md',
    'LICENSE',
    'package.json',
    'repo-manifest.json',
    'assets/icon.svg',
    'assets/logo.svg',
    'docs/ARCHITECTURE.md',
    'docs/USAGE_GUIDE.md',
    'docs/GITHUB_PUBLISHING.md',
    '.github/workflows/ci.yml'
  ];
  for (const rel of requiredFiles) {
    const full = path.join(projDir, rel);
    assert.ok(fs.existsSync(full), `Missing required file: ${rel}`);
    assert.ok(fs.statSync(full).size > 40, `File unexpectedly empty: ${rel}`);
  }
});

test('PostaMatrix (#012) — bespoke SVG logos are valid & branded', () => {
  const icon = fs.readFileSync(path.join(projDir, 'assets/icon.svg'), 'utf8');
  const logo = fs.readFileSync(path.join(projDir, 'assets/logo.svg'), 'utf8');
  assert.ok(icon.includes('<svg') && icon.includes('</svg>'));
  assert.ok(logo.includes('PostaMatrix') && logo.includes('Lucas Brito Maia'));
});

test('PostaMatrix (#012) — HTML semantics, attribution & design guardrails', () => {
  const html = fs.readFileSync(path.join(projDir, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(projDir, 'styles.css'), 'utf8');
  const readme = fs.readFileSync(path.join(projDir, 'README.md'), 'utf8');

  assert.ok(html.includes('Lucas Brito Maia') && html.includes('Lukie Labs'), 'HTML must credit Lucas Brito Maia & Lukie Labs');
  assert.ok(html.includes('assets/icon.svg'), 'HTML must link bespoke icon.svg');
  assert.equal((html.match(/<h1\b/gi) || []).length, 1, 'Page must have exactly one semantic <h1>');
  assert.ok(css.includes('--accent-cyan'), 'Stylesheet must include Lukie Labs futuristic design tokens');
  assert.ok(readme.includes('Lucas Brito Maia & Lukie Labs'), 'README must credit Lucas Brito Maia & Lukie Labs');

  for (const rel of ['README.md', 'docs/ARCHITECTURE.md', 'docs/USAGE_GUIDE.md', 'docs/GITHUB_PUBLISHING.md', 'index.html']) {
    const content = fs.readFileSync(path.join(projDir, rel), 'utf8');
    assert.equal(/\bAI\b/.test(content), false, `Found forbidden standalone mention in ${rel}`);
  }
});

test('PostaMatrix (#012) — core engine functional verification', async () => {
  const appJs = fs.readFileSync(path.join(projDir, 'app.js'), 'utf8');
  assert.ok(appJs.length > 1500, 'Application engine must be substantive');
  const core = createRequire(import.meta.url)('../app.js');
  const html = core.compileEmailHtml([{ type: 'hero', heading: 'Hi {{user}}', body: 'Test' }]);
  const audit = core.auditEmailQuirks(html);
  assert.equal(audit.outlookSafe, true);
  assert.equal(audit.gmailClipped, false);
  assert.ok(html.includes('{{user}}'));
});
