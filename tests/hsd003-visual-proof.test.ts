import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { featuredPortfolio, moreWork } from '@/data/site';

const root = resolve(import.meta.dirname, '..');
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), 'utf8');

describe('HSD-003 visual proof and approved logo', () => {
  const indexSource = read('src/pages/index.astro');
  const layoutSource = read('src/layouts/BaseLayout.astro');
  const globalCss = read('src/styles/global.css');
  const siteSource = read('src/data/site.ts');
  const markSource = read('src/components/HoopsnakeMark.astro');
  const benchSource = read('src/components/PortfolioBench.astro');

  it('sends Portfolio navigation to the single unified portfolio section', () => {
    expect(layoutSource).toContain('href="#portfolio">Portfolio');
    expect(indexSource).toContain('id="portfolio"');
    expect(benchSource).toContain('id="more-work"');
    expect(benchSource.match(/<p class="section-label">Portfolio<\/p>/g)?.length).toBe(1);
  });

  it('uses the 2-up interactive exhibit bench with lazy-loaded specimen swapping', () => {
    expect(benchSource).toContain('>Portfolio<');
    expect(benchSource).toContain('Try a piece of <em>the work.</em>');
    expect(benchSource).toContain('orpheus-proof');
    expect(benchSource).toContain('data-snorkle-poke');
    expect(benchSource).toContain('data-lazy-src');
    expect(featuredPortfolio[0]?.id).toBe('auto-detailing-guide');
    expect(featuredPortfolio[1]?.id).toBe('can-i-borrow-this');
    expect(featuredPortfolio[2]?.id).toBe('agent-mercantile');
  });

  it('uses current Play Store screenshots, optimized Snorkle Prawn sprites, and the Junkfeathers art-project label', () => {
    expect(existsSync(resolve(root, 'public/images/portfolio/orpheus-play-main.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/orpheus-play-recording.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/orpheus-play-chronos.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/snorkle-idle.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/snorkle-reaction.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/orpheus-deck.webp'))).toBe(false);
    expect(existsSync(resolve(root, 'public/images/portfolio/auto-detailing-guide.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/can-i-borrow-this.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/agent-mercantile.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/ozarkskey.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/psychical-excursion.webp'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/portfolio/snorkleprawn.webp'))).toBe(true);
    expect(siteSource).toContain('My art project');
    expect(benchSource).toContain('/images/portfolio/orpheus-play-main.webp');
    expect(benchSource).not.toContain('/images/portfolio/orpheus-deck.webp');
    expect(moreWork.map((item) => item.id)).toEqual([
      'ozarkskey',
      'psychical-excursion',
      'snorkleprawn',
      'orpheus-deck',
      'junkfeathers',
    ]);
  });

  it('implements the official 2026-12-30 logo pack across dark and light surfaces', () => {
    expect(markSource).toContain('/images/brand/hoopsnake-icon-dark-v005.svg');
    expect(markSource).toContain('/images/brand/hoopsnake-icon-light-v005.svg');
    expect(markSource).toContain('/images/brand/hoopsnake-wordmark-dark-v005.png');
    expect(markSource).toContain('/images/brand/hoopsnake-wordmark-light-v005.png');
    expect(layoutSource).toContain('variant="lockup"');
    expect(indexSource).toContain('CircuitCenterpiece');
    expect(globalCss).toContain('prefers-reduced-motion: reduce');
    expect(existsSync(resolve(root, 'public/images/brand/hoopsnake-icon-dark-v005.svg'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/brand/hoopsnake-wordmark-dark-v005.png'))).toBe(true);
  });
});
