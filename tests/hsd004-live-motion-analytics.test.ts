import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), 'utf8');

describe('HSD-004 live motion and analytics', () => {
  const indexSource = read('src/pages/index.astro');
  const layoutSource = read('src/layouts/BaseLayout.astro');
  const globalCss = read('src/styles/global.css');
  const revealSource = read('src/scripts/scroll-reveal.ts');
  const analyticsSource = read('src/scripts/analytics.ts');
  const heroChunk = indexSource.slice(0, indexSource.indexOf('id="featured"'));
  const navChunk = layoutSource.slice(
    layoutSource.indexOf('aria-label="Primary"'),
    layoutSource.indexOf('</nav>'),
  );

  it('keeps a clean storefront header and focused hero actions', () => {
    expect(navChunk).toContain('href="#portfolio">Portfolio');
    expect(navChunk).toContain('href="#pricing">Services');
    expect(navChunk).toContain('href="#about">About');
    expect(navChunk).toContain('href="#project-review">Start a Project');
    expect(navChunk).not.toContain('What I Build');
    expect(navChunk).not.toContain('Working Together');
    expect(heroChunk).toContain('Request an estimate');
    expect(heroChunk).toContain('Services &amp; pricing');
    expect(heroChunk).not.toContain('View Portfolio');
  });

  it('renders the 4-mode interactive Living Circuit Loom with pointer and reduced-motion support', () => {
    const circuitSource = read('src/scripts/circuit-loom.ts');
    const centerpieceSource = read('src/components/CircuitCenterpiece.astro');
    expect(indexSource).toContain('CircuitCenterpiece');
    expect(centerpieceSource).toContain('data-loom-mode="pcb"');
    expect(centerpieceSource).toContain('data-loom-mode="arduino"');
    expect(centerpieceSource).toContain('data-loom-mode="cad"');
    expect(centerpieceSource).toContain('data-loom-mode="halftone"');
    expect(circuitSource).toContain('setPointerCapture');
    expect(circuitSource).toContain('prefers-reduced-motion: reduce');
    expect(circuitSource).toContain('bezier-easing');
  });

  it('adds reduced-motion-safe scroll reveal with lightweight motion toolkit', () => {
    expect(indexSource).toContain('data-reveal');
    expect(revealSource).toContain('IntersectionObserver');
    expect(revealSource).toContain('js-reveal');
    expect(revealSource).toContain("from 'motion'");
    expect(globalCss).toContain('.js-reveal [data-reveal]');
    expect(indexSource).not.toContain('framer-motion');
    expect(indexSource).not.toContain('gsap');
  });

  it('installs one GA4 tag and no inquiry PII events', () => {
    expect(layoutSource).toContain("gtag/js?id=${gaMeasurementId}");
    expect(layoutSource).toContain("gtag('config', 'G-X45GW26X65')");
    expect(layoutSource.match(/G-X45GW26X65/g)?.length).toBe(2);
    expect(layoutSource).not.toContain('GTM-');
    expect(analyticsSource).toContain("track('cta_start_project')");
    expect(analyticsSource).toContain("track('portfolio_project_click')");
    expect(analyticsSource).not.toContain('FormData');
    expect(analyticsSource).not.toContain('email');
    expect(read('src/scripts/form.ts')).not.toContain('gtag');
  });

  it('references cache-safe approved v005 favicon PNGs', () => {
    expect(layoutSource).toContain('/images/brand/hoopsnake-icon-32-v005.png');
    expect(layoutSource).toContain('/images/brand/hoopsnake-icon-192-v005.png');
    expect(layoutSource).toContain('/images/brand/hoopsnake-apple-touch-180-v005.png');
    expect(layoutSource).toContain('/favicon.ico');
    expect(existsSync(resolve(root, 'public/images/brand/hoopsnake-icon-32-v005.png'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/brand/hoopsnake-icon-192-v005.png'))).toBe(true);
    expect(existsSync(resolve(root, 'public/images/brand/hoopsnake-apple-touch-180-v005.png'))).toBe(true);
    expect(existsSync(resolve(root, 'public/favicon.ico'))).toBe(true);
  });
});
