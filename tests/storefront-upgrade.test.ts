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

  it('includes Mountain Home / Twin Lakes / Bull Shoals / Norfork SEO metadata and LocalBusiness JSON-LD', () => {
    expect(layoutSource).toContain('Mountain Home, AR');
    expect(layoutSource).toContain('Twin Lakes');
    expect(layoutSource).toContain('Bull Shoals');
    expect(layoutSource).toContain('Norfork');
    expect(layoutSource).toContain("'@type': 'LocalBusiness'");
    expect(layoutSource).toContain('application/ld+json');
    expect(serviceAreas).toContain('Mountain Home, AR');
    expect(serviceAreas).toContain('Bull Shoals, AR');
    expect(serviceAreas).toContain('Norfork, AR');
    expect(serviceAreas).toContain('US Remote');
  });

  it('positions Hoopsnake Designs around Paper Doll Animation Studio Beta and select commissions', () => {
    expect(offerTiers).toHaveLength(3);
    expect(offerTiers.map((tier) => tier.price)).toEqual(['Free Beta', 'Custom', 'Select']);
    expect(offerTiers[0]?.name).toContain('Paper Doll Animation Studio');
    expect(offerTiers[0]?.badge).toBe('Flagship Tool');
    expect(offerTiers[1]?.name).toContain('Custom Creative Tool');
    expect(offerTiers[2]?.name).toContain('Independent Creator');
    expect(indexSource).toContain('href="/paper-doll-studio/"');
    expect(indexSource).toContain('data-offer-select');
    expect(formScript).toContain('[data-offer-select]');
    expect(indexSource).not.toContain('$3,500');
    expect(indexSource).not.toContain('$99/mo');
  });

  it('highlights Paper Doll Animation Studio Beta and independent creative software in the hero', () => {
    const heroChunk = indexSource.slice(0, indexSource.indexOf('id="featured"'));
    const creatorTier = offerTiers[2];
    const creatorTierCopy = `${creatorTier?.summary ?? ''} ${(creatorTier?.highlights ?? []).join(' ')}`;

    expect(heroChunk).toContain('Independent Software &amp; Creative Studio');
    expect(heroChunk).toContain('Paper Doll Animation Studio');
    expect(heroChunk).toContain('/paper-doll-studio/');
    expect(heroChunk).not.toContain('Bolt');

    expect(creatorTierCopy).toContain('Mountain Home');
    expect(creatorTierCopy).toContain('Twin Lakes');
    expect(creatorTierCopy).toContain('Musicians');
    expect(creatorTierCopy).toContain('EPKs');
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
