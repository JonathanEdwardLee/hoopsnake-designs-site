import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contactEmail, offerTiers, serviceAreas } from '@/data/site';

const root = resolve(import.meta.dirname, '..');
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), 'utf8');

describe('Storefront upgrade: local SEO, 3-tier offer ladder, and 3-field form', () => {
  const indexSource = read('src/pages/index.astro');
  const layoutSource = read('src/layouts/BaseLayout.astro');
  const formScript = read('src/scripts/form.ts');

  it('limits visits to Mountain Home and keeps remote work available', () => {
    expect(serviceAreas).toEqual(['Mountain Home, AR', 'US Remote']);
    expect(layoutSource).toContain("'@type': 'LocalBusiness'");
    expect(layoutSource).not.toContain('streetAddress');
    expect(layoutSource).toContain('priceList');
    expect(layoutSource).not.toContain('48-hour');
    expect(indexSource).toContain('within Mountain Home by appointment');
  });

  it('offers bench work, prototypes and repairs with separate software access', () => {
    expect(offerTiers.map(t => t.id)).toEqual(['soldering', 'prototype', 'website']);
    expect(offerTiers.map(t => t.price)).toEqual(['By quote', 'By quote', 'From $199']);
    expect(indexSource).toContain('href="/paper-doll-studio/"');
    expect(indexSource).toContain('data-offer-select');
    expect(formScript).toContain('[data-offer-select]');
    expect(read('src/pages/mountain-home-web-design.astro')).toContain('offerTiers.map');
    expect(formScript).toContain("response.ok && result.ok && result.code === 'received'");
    expect(formScript).toContain("track('generate_lead', service)");
  });

  it('includes build-safe About portrait slot and polished layout rules', () => {
    const globalCss = read('src/styles/global.css');
    expect(indexSource).toContain('existsSync');
    expect(indexSource).toContain('/images/brand/jonathan-lee.webp');
    expect(globalCss).toContain('align-content: start;');
    expect(globalCss).toContain('.process-step:first-child { padding-left: 0; }');
    expect(globalCss).toContain('grid-template-columns: repeat(3, minmax(0, 1fr));');
  });

  it('uses a 3-field contact form with honeypot and visible direct email link', () => {
    expect(contactEmail).toBe('projects@hoopsnakedesigns.com');
    expect(indexSource).toContain('name="name"');
    expect(indexSource).toContain('name="email"');
    expect(indexSource).toContain('name="message"');
    expect(indexSource).toContain('What do you need help with?');
    expect(indexSource).toContain('name="website"');
    expect(indexSource).toContain('mailto:${contactEmail}');
    expect(indexSource).not.toContain('name="business_name"');
    expect(indexSource).not.toContain('name="budget_band"');
    expect(indexSource).not.toContain('name="decision_path"');
    expect(indexSource).not.toContain('data-project-fit');
  });
});
