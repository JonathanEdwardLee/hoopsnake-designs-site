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

  it('replaces the $3,500 wall with the 3-tier productized offer ladder', () => {
    expect(offerTiers).toHaveLength(3);
    expect(offerTiers.map((tier) => tier.price)).toEqual(['$199', '$850', '$2,500+']);
    expect(offerTiers[0]?.name).toContain('48-Hour Website / AI-App Polish & Fix');
    expect(offerTiers[1]?.badge).toBe('Most Popular');
    expect(offerTiers[1]?.name).toContain('7-Day Local Business or Creator Launch Site');
    expect(offerTiers[1]?.optionalNote).toContain('$99/mo');
    expect(offerTiers[2]?.name).toContain('Custom Web App, Interactive Tool, or Small-Business Workflow');
    expect(indexSource).toContain('data-offer-select');
    expect(formScript).toContain('[data-offer-select]');
    expect(indexSource).not.toContain('$3,500');
  });

  it('explicitly highlights local small businesses and musicians/bands/creators in both hero and $850 tier', () => {
    const heroChunk = indexSource.slice(0, indexSource.indexOf('id="featured"'));
    const launchTier = offerTiers[1];
    const launchTierCopy = `${launchTier?.summary ?? ''} ${(launchTier?.highlights ?? []).join(' ')}`;

    for (const copy of [heroChunk, launchTierCopy]) {
      expect(copy).toContain('local small businesses');
      expect(copy).toContain('Mountain Home');
      expect(copy).toContain('Twin Lakes');
      expect(copy).toContain('Ozarks');
      expect(copy).toContain('musicians, bands');
      expect(copy).toContain('EPKs');
      expect(copy).toContain('gig calendars');
      expect(copy).toContain('audio/video embeds');
      expect(copy).toContain('merch links');
    }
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
