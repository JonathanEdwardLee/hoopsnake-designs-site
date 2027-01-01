import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), 'utf8');

const forbiddenPublicPhrases = [
  'Project Launch System',
  'Launch System first',
  'Capability breadth',
  'Selected Work',
  'Qualified Project Review',
  'hero offer',
  'qualified-lead system',
  'premium launch systems',
  'Launch your dream project',
];

describe('HSD-001 brand and portfolio rebuild', () => {
  const indexSource = read('src/pages/index.astro');
  const layoutSource = read('src/layouts/BaseLayout.astro');
  const globalCss = read('src/styles/global.css');
  const formSource = read('src/scripts/form.ts');
  const siteSource = read('src/data/site.ts');
  const heroChunk = indexSource.slice(0, indexSource.indexOf('id="featured"'));

  it('uses editorial serif, grotesk, and mono roles without Rakkas', () => {
    expect(layoutSource).toContain('family=Source+Serif+4');
    expect(globalCss).toContain("--font-display: 'Source Serif 4'");
    expect(globalCss).toContain("--font-body: 'Manrope'");
    expect(globalCss).toContain("--font-mono: 'IBM Plex Mono'");
    expect(globalCss).not.toContain('Rakkas');
    expect(layoutSource).not.toContain('Rakkas');
  });

  it('uses dark obsidian default with Arkansas Razorback Red and light-mode toggle', () => {
    expect(globalCss).toContain('color-scheme: dark');
    expect(globalCss).toContain('color-scheme: light');
    expect(globalCss).toContain('--hsd-bg: #0f1012');
    expect(globalCss).toContain('--hsd-accent: #9d2235');
    expect(layoutSource).toContain('data-theme="dark"');
    expect(layoutSource).toContain('data-theme-toggle');
  });

  it('answers who, where, what, and next action in the hero', () => {
    expect(heroChunk).toContain('Mountain Home, AR');
    expect(heroChunk).toContain('Music electronics, soldering &amp; <em>website repair.</em>');
    expect(heroChunk).toContain('Request an estimate');
    expect(heroChunk).not.toContain('View Portfolio');
    expect(heroChunk).not.toMatch(/\$3,500/);
  });

  it('puts services before portfolio proof', () => {
    const benchSource = read('src/components/PortfolioBench.astro');
    expect(indexSource.indexOf('id="pricing"')).toBeLessThan(indexSource.indexOf('id="portfolio"'));
    expect(benchSource).toContain('id="portfolio-title"');
    expect(benchSource).toContain('id="more-work"');
    expect(layoutSource).toContain('href="#portfolio">Portfolio');
    expect(siteSource).toContain('Free Beta');
    expect(siteSource).toContain('Paper Doll Animation Studio');
    expect(siteSource).toContain('Arduino prototypes');
    expect(indexSource).not.toContain('$3,500');
  });

  it('keeps the approved public project set and truthful relationship labels', () => {
    const benchSource = read('src/components/PortfolioBench.astro');
    for (const title of [
      'Auto Detailing Guide',
      'Can I Borrow This?',
      'OzarksKey',
      'Junkfeathers',
      'Orpheus Deck',
    ]) {
      expect(siteSource).toContain(title);
    }
    expect(indexSource).toContain('<PortfolioBench />');
    expect(benchSource).toContain('orderedItems.map');
    expect(siteSource).toContain('Independent project');
    expect(siteSource).toContain('My art project');
    expect(siteSource).toContain('My Android app');
    expect(siteSource).not.toContain('Independent project by Jonathan');
    expect(siteSource).not.toContain("Jonathan's Art Project");
    expect(siteSource).not.toContain('Android app by Jonathan Edward Lee');
    expect(siteSource).not.toContain('Owned PIM project');
    expect(siteSource).not.toContain('Jonathan / Junkfeathers property');
  });

  it('removes internal launch-system framing from public copy', () => {
    const publicCopy = `${indexSource}\n${layoutSource}\n${siteSource}`;
    for (const phrase of forbiddenPublicPhrases) {
      expect(publicCopy).not.toContain(phrase);
    }
    expect(layoutSource).not.toMatch(/Project Launch System/);
    expect(layoutSource).toContain('Hoopsnake Designs');
  });

  it('keeps the interactive Living Circuit Loom centerpiece with reduced-motion support', () => {
    const circuitSource = read('src/scripts/circuit-loom.ts');
    const centerpieceSource = read('src/components/CircuitCenterpiece.astro');
    expect(indexSource).toContain('CircuitCenterpiece');
    expect(centerpieceSource).toContain('data-circuit-loom');
    expect(circuitSource).toContain('setPointerCapture');
    expect(circuitSource).toContain('prefers-reduced-motion: reduce');
    expect(globalCss).toContain('touch-action: pan-y');
  });

  it('keeps first-person inquiry copy and a human reviewer', () => {
    expect(siteSource).toContain('Send a part number');
    expect(indexSource).toContain("I read every message myself and I'll follow up with next steps.");
    expect(formSource).toContain("I read every inquiry myself and I'll follow up by email with next steps.");
    expect(indexSource).not.toMatch(/Hoopsnake reviews/i);
    expect(indexSource).not.toMatch(/Hoopsnake evaluates/i);
    expect(layoutSource).toContain('Hoopsnake Designs');
  });

  it('preserves streamlined 3-field inquiry form and honeypot contracts', () => {
    expect(indexSource).not.toContain('data-project-fit');
    expect(indexSource).toContain('data-review-form');
    expect(indexSource).toContain('name="name"');
    expect(indexSource).toContain('name="email"');
    expect(indexSource).toContain('name="message"');
    expect(indexSource).toContain('name="website"');
    expect(indexSource).not.toContain('name="decision_path"');
    expect(formSource).toContain('/api/project-review.php');
  });
});
